#!/usr/bin/env python3
"""
Linear green-screen color unmixing + 3px edge-band warm despill.

Converts a hand-painted, watercolor, or fabric-textured subject on a uniform
#00FF00 chroma-key background into a tight-cropped transparent RGBA PNG with
clean anti-aliased edges and zero green or white halos.

Dependencies: Python 3 stdlib, numpy, ffmpeg, ffprobe.
Usage:
    python3 scripts/chroma-unmix.py input.png output.png [--despill-strength 0.8]
"""

from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys

import numpy as np


def probe_size(path: str) -> tuple[int, int]:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "json",
            path,
        ]
    )
    streams = json.loads(out).get("streams", [])
    if not streams:
        raise RuntimeError(f"No video/image stream found in {path}")
    return int(streams[0]["width"]), int(streams[0]["height"])


def load_rgb(path: str) -> np.ndarray:
    w, h = probe_size(path)
    raw = subprocess.check_output(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            path,
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-",
        ]
    )
    expected = h * w * 3
    if len(raw) != expected:
        raise RuntimeError(f"Unexpected raw buffer size {len(raw)} != {expected} for {path}")
    return np.frombuffer(raw, dtype=np.uint8).reshape((h, w, 3)).astype(np.float32) / 255.0


def save_rgba_png(rgba: np.ndarray, out_path: str) -> None:
    parent = os.path.dirname(os.path.abspath(out_path))
    if parent:
        os.makedirs(parent, exist_ok=True)
    h, w, _ = rgba.shape
    u8 = np.clip(np.round(rgba * 255.0), 0, 255).astype(np.uint8)
    proc = subprocess.Popen(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgba",
            "-s",
            f"{w}x{h}",
            "-i",
            "-",
            "-compression_level",
            "6",
            out_path,
        ],
        stdin=subprocess.PIPE,
    )
    proc.communicate(u8.tobytes())
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg failed writing {out_path} (code {proc.returncode})")


def dilate_mask(mask: np.ndarray, radius: int = 3) -> np.ndarray:
    out = mask.copy()
    for _ in range(max(0, radius)):
        p = np.pad(out, 1, mode="edge")
        out = (
            p[:-2, :-2]
            | p[:-2, 1:-1]
            | p[:-2, 2:]
            | p[1:-1, :-2]
            | p[1:-1, 1:-1]
            | p[1:-1, 2:]
            | p[2:, :-2]
            | p[2:, 1:-1]
            | p[2:, 2:]
        )
    return out


def chroma_unmix(
    rgb: np.ndarray,
    despill_strength: float = 0.8,
    edge_radius: int = 3,
    crop_pad: int = 16,
    crop: bool = True,
) -> tuple[np.ndarray, np.ndarray, dict[str, int]]:
    h, w, _ = rgb.shape
    patch = max(2, min(12, h // 8, w // 8))
    corners = np.concatenate(
        [
            rgb[:patch, :patch].reshape(-1, 3),
            rgb[:patch, -patch:].reshape(-1, 3),
            rgb[-patch:, :patch].reshape(-1, 3),
            rgb[-patch:, -patch:].reshape(-1, 3),
        ],
        axis=0,
    )
    bg = np.median(corners, axis=0)

    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    ref_g = np.maximum(0.95 * r + 0.05 * b, b)
    bg_excess = float(bg[1] - (0.95 * bg[0] + 0.05 * bg[2]))
    if bg_excess < 0.25:
        raise RuntimeError(
            f"Corner background {bg.round(3).tolist()} does not look like uniform #00FF00 green screen"
        )
    bg_excess = max(bg_excess, 0.5)

    t_raw = np.maximum(g - ref_g, 0.0) / bg_excess
    lo, hi = 0.04, 0.78
    alpha = 1.0 - np.clip((t_raw - lo) / (hi - lo), 0.0, 1.0)
    alpha = np.where(alpha < 0.06, 0.0, alpha)
    alpha = np.where(alpha > 0.97, 1.0, alpha)

    # Linear foreground color unmixing: F = (C - (1 - a) * BG) / a
    a_safe = np.maximum(alpha, 0.12)[..., None]
    fg = (rgb - (1.0 - alpha[..., None]) * bg[None, None, :]) / a_safe
    fg = np.clip(fg, 0.0, 1.0)

    strength = float(np.clip(despill_strength, 0.0, 1.0))
    fg_r, fg_g, fg_b = fg[..., 0], fg[..., 1], fg[..., 2]

    if strength > 0.0:
        neutral_cap = np.maximum(fg_r, fg_b)
        neutral_g = np.minimum(fg_g, neutral_cap)

        lum = np.clip(0.5 * (fg_r + fg_b), 0.0, 1.0)
        warm_cap = (0.76 + 0.19 * lum) * fg_r + (0.24 - 0.19 * lum) * fg_b
        warm_cap = np.maximum(warm_cap, fg_b)
        warm_g = np.minimum(fg_g, warm_cap)

        bg_mask = alpha < 0.95
        edge_band = dilate_mask(bg_mask, radius=edge_radius) & (alpha > 0.0)

        # Ramp spill suppression to full neutral clamp by strength >= 0.5,
        # and blend edge band toward warm_cap as strength approaches 1.0.
        clamp_mix = min(strength / 0.5, 1.0)
        fg_g_body = fg_g * (1.0 - clamp_mix) + neutral_g * clamp_mix
        edge_target = neutral_g * (1.0 - strength) + warm_g * strength
        fg_g_edge = fg_g * (1.0 - clamp_mix) + edge_target * clamp_mix
        fg_g_new = np.where(edge_band, fg_g_edge, fg_g_body)
    else:
        fg_g_new = fg_g

    fg_clean = np.stack([fg_r, fg_g_new, fg_b], axis=-1)
    fg_clean = np.where(alpha[..., None] > 0.0, np.clip(fg_clean, 0.0, 1.0), 0.0)
    rgba = np.concatenate([fg_clean, alpha[..., None]], axis=-1)

    stats = {
        "src_w": w,
        "src_h": h,
        "opaque_px": int((alpha > 0.5).sum()),
        "semi_px": int(((alpha > 0.02) & (alpha <= 0.5)).sum()),
    }

    if crop:
        ys, xs = np.where(alpha > 0.02)
        if ys.size > 0 and xs.size > 0:
            y0 = max(int(ys.min()) - crop_pad, 0)
            y1 = min(int(ys.max()) + crop_pad + 1, h)
            x0 = max(int(xs.min()) - crop_pad, 0)
            x1 = min(int(xs.max()) + crop_pad + 1, w)
            rgba = rgba[y0:y1, x0:x1]

    stats["out_w"] = int(rgba.shape[1])
    stats["out_h"] = int(rgba.shape[0])
    return rgba, bg, stats


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Unmix #00FF00 green-screen images into halo-free transparent RGBA PNGs."
    )
    parser.add_argument("input", help="Input image path (PNG, JPG, WebP)")
    parser.add_argument("output", help="Output transparent RGBA PNG path")
    parser.add_argument(
        "--despill-strength",
        type=float,
        default=0.8,
        help="3px edge-band warm despill strength in [0.0, 1.0] (default: 0.8)",
    )
    parser.add_argument(
        "--edge-radius",
        type=int,
        default=3,
        help="Edge-band dilation radius in pixels (default: 3)",
    )
    parser.add_argument(
        "--pad",
        type=int,
        default=16,
        help="Padding pixels around tight crop bounding box (default: 16)",
    )
    parser.add_argument(
        "--no-crop",
        action="store_true",
        help="Keep original canvas dimensions instead of tight cropping",
    )
    return parser.parse_args(argv)


def main(argv: list[str]) -> int:
    args = parse_args(argv)
    if not os.path.isfile(args.input):
        print(f"Error: input file not found: {args.input}", file=sys.stderr)
        return 1
    if not (0.0 <= args.despill_strength <= 1.0):
        print("Error: --despill-strength must be between 0.0 and 1.0", file=sys.stderr)
        return 1

    rgb = load_rgb(args.input)
    rgba, bg, stats = chroma_unmix(
        rgb,
        despill_strength=args.despill_strength,
        edge_radius=args.edge_radius,
        crop_pad=args.pad,
        crop=not args.no_crop,
    )
    save_rgba_png(rgba, args.output)
    print(
        f"Unmixed {stats['src_w']}x{stats['src_h']} -> {stats['out_w']}x{stats['out_h']} "
        f"(bg={bg.round(3).tolist()}, despill={args.despill_strength:.2f}, "
        f"opaque={stats['opaque_px']}, semi={stats['semi_px']}) -> {args.output}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
