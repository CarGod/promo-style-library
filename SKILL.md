---
name: promo-style-library
description: Use when creating, storyboarding, or rendering flagship product launch videos, brand cinema films, or keynote trailers with HyperFrames (v2.0.0). Provides 26 benchmark cross-industry brand style recipes, a 4-layer cinematic hybrid architecture (archival/live <video> montage with era-progression grading, AI transparent PNG layering via scripts/chroma-unmix.py, 60fps GPU-safe HTML/CSS/SVG typography & UI, and Google Flow Music Lyria 3.5 + physical Foley SFX synced to a shared cue-sheet), plus strict 60fps rendering redlines.
---

# Promo Style Library — Agent Skill

## Step 0 — Pre-Flight Update Check（每次使用前必做）

With Node.js 22.19+ available, run this once **on every invocation**, before choosing a style or reading a cached recipe. Resolve the directory containing this `SKILL.md` first, following symlinks. Run the command there, or pass the absolute path to the script from the video project. Keep the video project separate from the Skill checkout.

```bash
node scripts/check-update.mjs
```

- In an official Git clone, fetch `origin/main` and compare its fetched commit with `HEAD`. The checker automatically updates a clean `main` that is behind upstream with `git pull --ff-only`. After an update, **reload this SKILL.md, version.json and styles/styles.json** in the same invocation and continue below without repeating Step 0.
- For a copied installation, compare local `version.json` with [upstream version.json](https://raw.githubusercontent.com/CarGod/promo-style-library/main/version.json). If the version or style count increased, show the fresh-clone command printed by the checker and explain how to select that copy. Preserve edits, forks, non-main branches and local commits. Never reset, stash or force a checkout.
- If the check is blocked, offline or fails, disclose that freshness is unknown. Use the available local catalog. If a requested style is missing, offer the fresh clone in the README. Never substitute a different style silently.

### HyperFrames prerequisites for production

Use Node.js 22.19+ with npm/npx. For video work, check the **video project** and the agent's available skills for the [official HyperFrames Core Skills](https://github.com/heygen-com/hyperframes), including `hyperframes` and `hyperframes-cli`. Check the CLI separately.

```bash
node --version
npm --version
ffmpeg -version
ffprobe -version
hyperframes --version
hyperframes skills check
hyperframes doctor
```

If missing, follow the README setup with the user's installation permissions. Run only the needed commands from the video workspace. Select **Core Skills** for the intended agent and installation scope.

```bash
npx skills add heygen-com/hyperframes
npm install -g hyperframes
```

Alternatively use `npx hyperframes` in place of `hyperframes` throughout. Recheck the installation, read the installed `hyperframes` Skill before authoring, and resolve required FFmpeg, FFprobe or browser issues reported by the checks before rendering. Recipe browsing alone does not require a renderer.

Produce studio-grade, 60fps product launch videos and promo reels modeled after 26 cross-industry benchmark brand styles. Every recipe lives as structured JSON in `styles/<style_id>.json` alongside a master index at `styles/styles.json`.

## Available Style IDs

| `style_id` | Style Name | Category | Mode | BPM | Best For |
| --- | --- | --- | --- | --- | --- |
| `apple-keynote` | 曜石钛金发布会 / Apple Keynote | Hardware & Flagship | Dark | 116 | Flagship launches, Bento Grid overviews, pro tools |
| `nothing-tech` | 点阵透明工业极客 / Nothing Industrial | Hardware & Flagship | Dark | 128 | Consumer hardware, geek utilities, schematic aesthetics |
| `linear-dark` | 暗黑光束微交互 / Linear Dark Beam | SaaS, AI & DevTools | Dark | 120 | SaaS, AI dashboards, developer workflows (`⌘K`) |
| `stripe-fluid` | 流体渐变精密数据 / Stripe Fluid Precision | SaaS, AI & DevTools | Light | 122 | Fintech, APIs, B2B data & analytics platforms |
| `vercel-mono` | 黑白极简光速发布 / Vercel Mono Velocity | SaaS, AI & DevTools | Dark | 130 | Frameworks, CLIs, open-source releases, benchmarks |
| `duolingo-launch` | 多邻国 3D 触感连击 / Duolingo Tactile Launch | Consumer & Gamified | Light | 124 | EdTech, habit apps, tactile 3D buttons, social ads |
| `notion-editorial` | 温润纸感杂志插画 / Notion Editorial | Consumer & Gamified | Light | 106 | Notes, knowledge workspaces, creator tools |
| `figma-playful` | 协作画布矢量游乐场 / Figma Playful Canvas | Consumer & Gamified | Light | 120 | Design tools, multiplayer canvas, creative platforms |
| `muji-tactile` | 留白织物呼吸美学 / MUJI Tactile Quiet | Fashion & Lifestyle | Light | 88 | Home, apparel, mindfulness, tactile calm brands |
| `aesop-minimal` | 克制出版物植物志 / Aesop Literary Minimal | Fashion & Lifestyle | Light | 84 | Skincare, luxury editorial, architecture, craft |
| `airbnb-warm` | 温暖卡片生活故事 / Airbnb Warm Stories | Fashion & Lifestyle | Light | 112 | Travel, community, warm human storytelling apps |
| `nike-kinetic` | 高反差大字强鼓点 / Nike Kinetic Impact | Streetwear & Kinetic | Dark | 136 | Streetwear, sports, teasers, high-impact short hooks |
| `hermes-atelier` | 爱马仕手工工坊奢华 / Hermès Atelier | Luxury & Fashion | Light | 72 | Leather goods, silk scarves, artisan gift sets |
| `chanel-monochrome` | 香奈儿黑白高定 / Chanel Monochrome | Luxury & Fashion | Dark | 84 | Couture, fine jewelry, fragrance films |
| `bottega-craft` | BV 静奢编织工艺 / Bottega Veneta Craft | Luxury & Fashion | Dark | 96 | Knitwear, jacquard, woven leather, craft studies |
| `lululemon-motion` | 轻盈律动运动美学 / Lululemon Motion | Luxury & Fashion | Light | 108 | Yoga, running, stretch fabrics |
| `uniqlo-lifewear` | 极简功能服适人生 / UNIQLO LifeWear | Luxury & Fashion | Light | 120 | Everyday apparel, functional layers, colorways |
| `jacquemus-sunlit` | 南法阳光先锋时装 / Jacquemus Sunlit | Luxury & Fashion | Light | 120 | Resort wear, accessories, playful campaigns |
| `hoyoverse-anime` | 米哈游 · 二次元旗舰手游大片 / HoYoverse Anime | Gaming | Dark | 120 | Anime RPGs, character reveals, world exploration |
| `supercell-arcade` | Supercell · 休闲竞技手游爆发风 / Supercell Arcade | Gaming | Light | 144 | Mobile competitions, party games, score challenges |
| `cyberpunk-aaa` | PC 3A 科幻 · 战术射击发布会 / Cyberpunk AAA | Gaming | Dark | 132 | PC sci-fi reveals, tactical game showcases, expansions |
| `nintendo-direct` | 任天堂 · 主机游戏直面会 / Nintendo Direct | Gaming | Light | 108 | Console showcases, co-op games, gameplay roundups |
| `little-prince-storybook` | 小王子 · 星空绘本童话 / Little Prince Storybook | Cinema & Art | Dark | 72 | Picture books, keepsakes, poetic brand stories |
| `ghibli-pastoral` | 宫崎骏 / 吉卜力 · 治愈系手绘动画 / Ghibli Pastoral | Cinema & Art | Light | 84 | Pastoral animation, travel, everyday rituals |
| `hollywood-imax` | 好莱坞 IMAX · 史诗大片预告片 / Hollywood IMAX | Cinema & Art | Dark | 96 | Epic trailers, landscape films, flagship reveals |
| `monument-valley-iso` | 纪念碑谷 · 等距几何建筑美学 / Monument Valley Isometric | Cinema & Art | Light | 108 | Isometric architecture, spatial puzzles, modular design |

For Cinema & Art, choose `little-prince-storybook` for an intimate visual fable, `ghibli-pastoral` for a hand-drawn landscape, `hollywood-imax` for a 2.39:1 letterboxed reveal or `monument-valley-iso` for isometric architecture. Compose original scenes and use original or licensed music. Keep type inside the visible picture area.

For Gaming (mobile, PC and console), use `hoyoverse-anime` for character and world reveals, `supercell-arcade` for scoring, `cyberpunk-aaa` for sci-fi and `nintendo-direct` for gameplay roundups. Use original or licensed assets. Label concept footage clearly and confirm platform, player count and release details before publishing.

For Luxury & Fashion, choose the material or action first. Use `bottega-craft` for woven structure, `hermes-atelier` for hand finishing, and `lululemon-motion` for fabric in motion. Use the supplied product identity for the end card.

## v2.0.0 Cinematic 4-Layer Hybrid Production Architecture

Every style in this library shares **one unified 60fps HyperFrames production backbone** upgraded in `v2.0.0` to a **4-layer cinematic mixed-media protocol** (proven in our 60-second flagship brand cinema film). Do **not** isolate real footage, AI imagery, vector UI, and sound design into separate workflows — compose all needed layers in a single HyperFrames timeline locked to one shared millisecond **cue-sheet**:

1. **Layer 1 — Archival & Live `<video>` Montage (`ffmpeg` 60fps Silent Clips + Era-Progression Grading)**
   - Introduce licensed or authentic live-action / documentary footage (watermarks removed/avoided) when historical scale, human craft, or real-world environment enriches the narrative.
   - Pre-normalize every clip with `ffmpeg` to silent `1080p` `60fps` H.264 (`-an -r 60 -c:v libx264 -pix_fmt yuv420p -g 30`) so `<video>` seeks frame-accurately inside HyperFrames without audio collisions.
   - **Mandatory Overlap Rule (Zero Blank/Black Flash Frames)**: Never butt-cut adjacent `<video>` clips with zero overlap or leave empty timeline gaps between consecutive shots. Place consecutive clips on separate `data-track-index` tracks with **`0.25s–0.40s` real overlap** (extend outgoing tail / incoming head within file duration while preserving exact lip-sync), keep the outgoing clip at `opacity: 1` underneath, and crossfade the incoming clip `opacity: 0 -> 1` (`sine.inOut`) on top so composite alpha never dips to black. When using an intentional blackout veil between chapters, reach `opacity: 1` strictly *before* the outgoing clip ends and lift strictly *after* the incoming clip starts.
   - Support **cross-era visual grading progression** across acts (e.g., **16mm warm yellowed silent-film grain** → **high-contrast silver-halide monochrome** → **crisp modern 4K digital color**). Pre-bake heavy color/grain LUTs or static vignette masks where possible to stay within 60fps frame budgets.
2. **Layer 2 — On-Demand AI Transparent Layering (`scripts/chroma-unmix.py`)**
   - Whenever a scene needs hand-painted watercolor brushstrokes, storybook textures, macro woven fabric/leather grain, or floating physical hero objects (`ghibli-pastoral`, `little-prince-storybook`, `monument-valley-iso`, `hermes-atelier`, `bottega-craft`, `chanel-monochrome`, `lululemon-motion`, `hoyoverse-anime`, or a hero product shot inside any style), generate a clean 16:9 far-background plate + foreground props on pure `#00FF00` green screen.
   - Unmix halo-free transparent RGBA PNGs with the bundled linear color-unmixing + 3px edge-band warm despill CLI (requires only Python 3, `numpy`, and `ffmpeg`/`ffprobe`):
     ```bash
     python3 scripts/chroma-unmix.py foreground-green.png assets/foreground.png --despill-strength 0.8
     ```
   - Composite over dark navy and sky-blue test cards to confirm zero green spill and zero white halo before animating on independent `translate3d` parallax planes.
3. **Layer 3 — Native HTML / CSS / SVG 60fps Precision Typography & UI**
   - Keep UI cards, Bento grids, product workbenches, optical hairline borders, HUD reticles, and all bilingual display/body typography in crisp native DOM + SVG (`apple-keynote`, `duolingo-launch`, `linear-dark`, `stripe-fluid`, `vercel-mono`, `cyberpunk-aaa`, `nothing-tech`, `figma-playful`, `nike-kinetic`, `supercell-arcade`, `nintendo-direct`, etc.).
   - Enforce **0 animated `backdrop-filter`**, pure GPU `transform + opacity`, and **offline complete Chinese + English fonts** (local WOFF2/TTF/OTF `@font-face` or verified system fonts — never rely on runtime external CDNs during headless capture so glyphs never fallback or flicker).
4. **Layer 4 — Cinematic Score Mastering & Physical Foley SFX (Shared Cue-Sheet Sync)**
   - **Progressive Score**: Compose or source a dynamic multi-movement soundtrack in **Google Flow Music (`Lyria 3.5`)** that mirrors dramatic pacing — **restrained narrative opening** → **deliberate silent breath / pause** before the turning point → **heavy beat orchestral / electronic climax**.
   - **Physical-Modeled Custom SFX**: Layer tactile, millisecond-accurate Foley accents alongside the score (e.g., mechanical keyboard `Backspace` per-character deletion ticks, fabric/shuttle clicks, optical chimes, and **Sub-Bass** low-frequency impacts at title reveals).
   - **Shared Cue-Sheet Master**: Define one JSON/JS timestamp cue-sheet (`t_ms`) driving both HyperFrames DOM/video entrances and `ffmpeg` audio-stem mixing (`adelay` / `amix` / ducking) so visual hits, cut frames, music drops, and physical SFX lock to the exact millisecond.
   - **Silky Audio Ducking & Seamless Score Mastering Redline**:
     - **Mandatory AI Vocal Isolation on Archival / Multi-Source Footage**: Whenever mixing spoken dialogue from archival, TV, or variety-show footage with a unified brand/documentary score, **first run AI vocal separation** (e.g., `demucs -n htdemucs_ft --two-stems=vocals` or `audio-separator`) to extract clean `vocals.wav` and completely strip out each clip's baked-in TV/variety BGM so two competing soundtracks never clash harmonically; re-normalize isolated vocal stems to a cohesive active speech level before mixing. Preserve authentic live crowd/stadium ambience on deliberate concert or live-atmosphere climax moments where crowd roar carries the emotion.
     - Use **`0.7s–1.0s` smooth cosine/sine S-curves in the dB domain** for all ducking attack/release ramps (never abrupt `0.25s` linear volume cliffs that create audible "steps").
     - When the gap between two adjacent spoken/voice segments is **`< 1.5s`**, hold the BGM steadily at the low ducked level instead of pumping up and slamming back down (and for short `1.5s–2.0s` chapter breaths, apply at most a gentle `+3–4 dB` swell).
     - Whenever BGM requires looping or splicing, join segments with a **`1.5s–2.0s` equal-power crossfade** (`acrossfade=d=1.8:c1=qsin:c2=qsin`) so zero seam is audible.
     - Master with **two-pass linear EBU R128 `loudnorm`** to **`-15 LUFS`** (`True Peak <= -1.2 dBTP`), using transparent pre-limiting if needed so Pass 2 stays in `linear` mode without dynamic-AGC pumping.

## End-to-End Production Workflow

### Step 1 — Load the Style Recipe & Brief
1. If the user named a `style_id`, read `styles/<style_id>.json` relative to this skill's directory.
2. If the user has not chosen a style yet, recommend 2–3 matching styles from `styles/styles.json` based on product category and mood (or point them to the live gallery at `https://luffyliu.com/promo-style-library/`).
3. Lock the product brief before coding:
   - Product name & 1-line positioning
   - 3–4 crisp core selling points (short punchy copy — never paragraphs)
   - Key visual highlights (UI cards, numbers, comparisons, or assets)
   - Final CTA / URL / slogan
   - Target format (default `1920x1080`, `60fps`, `18–22s`; adapt cleanly to `1080x1920` for vertical feeds if requested)

### Step 2 — Soundtrack, Physical Foley & Cue-Sheet Sync
Music and sound design drive emotional arc. Never leave a promo video silent or cut scenes on arbitrary round numbers when an audio track is present:

1. **Generate or source the progressive score**:
   - Read `music.prompt`, `music.genre`, and `music.bpm` from `styles/<style_id>.json`.
   - Generate a custom instrumental track in **Google Flow Music (`Lyria 3.5`)** (`https://flow.google.com` → **Music**) by pasting `music.prompt` (use ~20–30s for standard product promos, or multi-act 60s builds with a restrained opening, deliberate silent breath, and full orchestral/electronic climax for flagship brand films), **or** import a licensed instrumental track matching target BPM and energy.
   - Trim cleanly with a short fade-out at the end frame (e.g., 0.8s fade-out matching the closing act).
2. **Lock beats & build the shared millisecond cue-sheet**:
   - Run `hyperframes beats <audio-file>` to detect beat markers and downbeats.
   - Record key scene cuts, kinetic typing/deletion events, silent breath windows, and title reveals into one shared cue-sheet (`t_ms`), aligning every transition to detected downbeats/bars rather than guessing timestamps.
   - For longer multi-media films (`45–60s`), layer **physical-modeled custom SFX** (e.g., mechanical keyboard `Backspace` clicks, woven shuttle taps, Sub-Bass impacts) onto the audio master aligned to the exact same cue-sheet milliseconds.
   - Keep Act proportions aligned with the recipe's `storyboard` (typically 5 acts across ~19–20s, or extended 60s cinema narrative arcs).

### Step 3 — HyperFrames 60fps Silky-Smooth Engineering Redlines

Strictly enforce these rendering rules on every frame so HyperFrames outputs crisp, butter-smooth `60fps` video without stutter or compositor stalls:

1. **ZERO `backdrop-filter: blur()` on animated layers**:
   - Real-time backdrop blur during headless capture causes severe frame-time spikes and visual shimmer.
   - Instead, simulate glass/depth with layered solid or alpha-blended surfaces + static `1px` gradient hairline borders.
2. **ZERO layout or shadow animations**:
   - Never animate `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width`, `box-shadow`, or CSS `filter: blur()`.
   - Keep any elevation shadow static and lightweight, or bake visual depth into solid borders/surface contrast.
3. **Pure GPU compositing only (`transform` + `opacity`)**:
   - Drive all motion via `transform` (`translate3d`, `scale`, `rotate`) and `opacity` (plus lightweight SVG `stroke-dashoffset` for line draws).
   - For text reveals or progress bars, use `overflow: hidden` wrappers + `translateY` / `scaleX` (`transform-origin: left`).
   - For tiled grids/dot patterns, use a single static CSS `background-image` — never spawn hundreds of DOM dots.
4. **Disciplined physical timing & easing**:
   - Use the recipe's `motion.easing_primary` and `motion.duration_range` (default `0.55s – 0.75s` for flagship/editorial physics springs; `0.18s – 0.36s` only for high-tempo kinetic hard-cut styles like `nike-kinetic` / `nothing-tech`).
   - Stagger sibling cards cleanly (`50ms – 110ms`). Never use linear easing for UI entrances.
5. **Visual restraint & safe margins**:
   - Strictly obey the recipe's `palette` Hex tokens and `typography` hierarchy.
   - Maintain generous breathing room (at least `8%` outer safe margin on 16:9).
   - One clear visual focus per act — never cram paragraphs, tiny micro-badges, or noisy decorative labels onto the stage.

### Step 4 — Render & Mandatory Multi-Frame Visual Self-Inspection

Never deliver a video blindly after rendering. Always inspect rendered frames with your own eyes:

1. In the authored project, run `hyperframes check`, fix any issues, then run `hyperframes render --fps 60 --format mp4 --output promo.mp4` using an unused output name. Render to `1920x1080`, `60fps`, `H.264` (`yuv420p` pixel format for universal browser/mobile playback) with muxed audio.
2. Extract 5–6 representative frames covering every act (for a ~20s video, e.g., `1.5s`, `5.0s`, `9.0s`, `14.0s`, `17.5s`, `19.0s`) via `ffmpeg`:
   ```bash
   ffmpeg -n -ss 1.5 -i promo.mp4 -vframes 1 check-act1.jpg
   ffmpeg -n -ss 5.0 -i promo.mp4 -vframes 1 check-act2.jpg
   ffmpeg -n -ss 9.0 -i promo.mp4 -vframes 1 check-act3.jpg
   ffmpeg -n -ss 14.0 -i promo.mp4 -vframes 1 check-act4.jpg
   ffmpeg -n -ss 17.5 -i promo.mp4 -vframes 1 check-act5.jpg
   ```
3. Visually open and inspect every extracted frame, checking:
   - Zero text clipping, zero overlapping elements, zero broken fonts/fallback boxes
   - Faithful color contrast and clean safe margins
   - Bento grids / cards / buttons visually balanced and aligned
   - Final Act 5 end-card cleanly centered and legible
   - **Cut-point dense verification**: For multi-clip `<video>` montages, sample every `0.15s` (or full 60fps brightness profile) across critical shot transitions to verify **0 unexpected black/blank frames**.
4. Fix any visual defect, re-render, and re-inspect before delivery.

### Step 5 — Delivery Checklist
- Confirm `ffprobe` reports `1920x1080`, `60fps`, `h264 (yuv420p)`, and valid audio stream matching video duration.
- Clean up any temporary frame captures or stray local preview servers using exact PIDs.
- Summarize the chosen `style_id`, BPM/beat-lock alignment, 5-act structure, and delivered MP4 path concisely for the user.
