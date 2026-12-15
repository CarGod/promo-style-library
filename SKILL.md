---
name: promo-style-library
description: Use when creating, storyboarding, or rendering flagship product launch videos, brand cinema films, or keynote trailers with HyperFrames (v2.1.0 Autonomous Creative Director). Enforces a pre-production Director's Blueprint (banning recycled cross-film transition gimmicks and requiring a per-act Media & Audio Decision Table), an Autonomous Media & Audio Decision Matrix (archival/live <video> vs. AI green-screen chroma-unmix vs. native HTML/CSS/SVG + 4-tier audio isolation/mixing), 26 benchmark cross-industry brand style recipes, a 4-layer 60fps hybrid architecture, and strict rendering redlines.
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

Produce studio-grade, 60fps product launch videos and brand cinema films modeled after 26 cross-industry benchmark brand styles. Every recipe lives as structured JSON in `styles/<style_id>.json` alongside a master index at `styles/styles.json`.

**v2.1.0 Core Principle — Think Like a Creative Director First**: Never jump straight into code or mechanically apply a canned template. Before sourcing assets or writing a single line of HTML/CSS/JS, execute **Step 1 (Director's Blueprint)** and **Step 2 (Media & Audio Decision Matrix)** in order.

## Step 1 — Mandatory Director's Blueprint（开拍前必先做导演顶层设计）

Before writing code, searching for footage, or generating images, act as an autonomous film director: design the complete narrative arc, emotional escalation, bespoke transitions, and shot-by-shot media plan tailored specifically to the subject.

1. **Zero Recycled Gimmicks Across Unrelated Films（禁止跨片套壳复用同一转场噱头）**:
   - **Strictly forbidden**: never lift a signature transition or narrative device from a previous video and paste it onto an unrelated subject. Every film must earn its transitions from its own medium, craft, and story logic:
     - **Software / AI writing / DevTools** → e.g. mechanical keyboard `Backspace` per-character deletion, terminal command wipe, or live UI state morph (`软件适合键盘删字`).
     - **Singer / Musician / Vocal Documentary** → e.g. raw vocal **J-Cut** (voice enters `0.6–1.2s` before visual cut) + **`4:3 → 16:9` aspect-ratio frame expansion** at the stage breakthrough (`歌手适合原声 J-Cut + 4:3→16:9 画幅扩张`).
     - **Dancer / Athlete / Physical Craft** → e.g. kinetic body-motion **Match Cut** + beat-locked on-beat impact (`舞者适合动作 Match Cut + 节拍起拍`).
     - **Physical Luxury / Hardware** → e.g. macro material texture wipe, silhouette veil reveal, or physical camera pull-back into the full system.
2. **Mandatory Pre-Production Deliverable — 极简「逐幕媒材与音频决策表」**:
   - Output this concise **Act-by-Act Media & Audio Decision Table** to lock every creative and technical decision **before** coding or downloading assets:

| 幕次 & 时间 (`Time`) | 情绪目标 (`Emotional Beat`) | 画面来源 (`Visual Source`) | 画面预处理 (`Visual Prep`) | 音频处理方式 (`Audio Mode`) | 专属转场机制 (`Bespoke Transition`) |
| --- | --- | --- | --- | --- | --- |
| Act 1 (`00:00–00:08`) | e.g. 悬念引入 / 克制序幕 | 真实历史视频 (`<video>`) | 裁切台标水印 + 60fps 无声化 + 16mm 胶片调色 | ① 全静音 (`Strip All`) + 统一器乐前奏 | 原生打字 / 隐喻定格切入 |
| Act 2 (`00:08–00:20`) | e.g. 人物觉醒 / 冲突张力 | 真实访谈视频 + 原生字幕 | 保留原片 `4:3` 画幅 + 裁边去噪 | ② 纯净人声干声 (`demucs htdemucs_ft`) + S 曲线 Ducking | 原声 J-Cut 提前入画 |
| Act 3 (`00:20–00:36`) | e.g. 巅峰爆发 / 沉浸高潮 | 演唱会现场 `<video>` + SVG 幕布 | 去水印 + 现代 4K 鲜艳调色 | ③ 保留原声 + 现场氛围（配乐压低 `-14~-15 dB`） | `4:3 → 16:9` 动态画幅扩张 |
| Act 4 (`00:36–00:50`) | e.g. 产品解法 / 工艺验证 | AI 透明 PNG (`chroma-unmix`) + 原生 UI | `#00FF00` 抠图去绿边 + 独立视差层 | ④ 统一原声 + 物理建模 Foley SFX | 动作 Match Cut / 节拍重击切 |
| Act 5 (`00:50–00:60`) | e.g. 品牌落版 / 情绪余韵 | 原生 HTML/CSS/SVG 终版卡片 | 离线中英字体 + 8% 安全边距 | ④ 交响/电子高潮尾奏 + `0.8s` 收尾淡出 | 呼吸停顿后重拍定格 CTA |

*(Adapt act count, durations, and rows freely to fit 15s–22s product launches or 45s–90s brand films—the example above is structural only.)*

## Step 2 — Autonomous Media & Audio Decision Matrix（自主媒材与音频决策矩阵 · When to Use What）

Use the two decision matrices below to justify every row in your Step 1 table.

### A. 画面选型决策表（Visual Source Matrix）

| 画面类型 | 何时选用（When to Use） | 必须执行的预处理与工程规范（Required Prep & Rules） |
| --- | --- | --- |
| **1. 找真实视频**<br>(`yt-dlp` / 授权或本地实拍 `<video>`) | • 历史演进、时代变迁、人物纪录片<br>• 真实演唱会、舞台现场、街头人文<br>• 真实工艺动作、需要真实人体动态与情绪张力的镜头 | • **去水印/台标**：用 `ffmpeg` `crop` 或构图安全区裁除任何台标/角标/平台水印；<br>• **统一 60fps 无声源**：转码为 `1080p 60fps` 无声 H.264（`-an -r 60 -c:v libx264 -pix_fmt yuv420p -g 30`），确保 HyperFrames 逐帧寻帧零冲突；<br>• **按需调色或保留真实画幅**：支持跨时代调色递进（`16mm` 泛黄默片 → 银盐黑白 → 现代 `4K` 色彩），或刻意保留原片 `4:3` 真实画幅配合幕布扩展；<br>• **零黑帧重叠**：相邻 `<video>` 切点必须跨 `data-track-index` 重叠 `0.25s–0.40s`。 |
| **2. AI 生图 + `scripts/chroma-unmix.py` 透明分层** | • 手绘水彩/绘本风（`ghibli-pastoral`、`little-prince-storybook`）<br>• 微距奢品织物、皮具针脚、独立实物产品特写<br>• 找不到无水印高清实拍的高定场景或悬浮前景道具 | • 生成干净 `16:9` 远景底板 + 纯 `#00FF00` 绿幕前景道具；<br>• 运行 `python3 scripts/chroma-unmix.py foreground-green.png assets/foreground.png --despill-strength 0.8` 抠出零绿边、零白晕 RGBA 透明 PNG；<br>• 在深蓝/天蓝测试卡自检无溢色后，置于独立 `translate3d` 景深平面。 |
| **3. 原生 HTML / CSS / SVG 60fps 动效** | • App / SaaS / 产品 UI 交互演示、3D 翻卡（3D Flip）<br>• Bento Grid 卖点矩阵、实时数据图表与指标飙升<br>• 动态画幅幕布（`4:3 ↔ 16:9`）、精准光学标注线<br>• **所有中英文字幕、大字标题与 CTA（零幻觉字体）** | • 严禁把小字或复杂中文直接生图（防 AI 乱码）；<br>• 严格执行纯 GPU `transform + opacity`、**0 运动层 `backdrop-filter`**、**离线完整中英字体**（本地 WOFF2/TTF/OTF 或系统已验字体）。 |
| **4. 自由叠层组合**<br>*(Hybrid Multi-Layer)* | • 任何需要兼顾「真实情绪质感」与「精密品牌信息表达」的场景 | • **非互斥**：以上三类画面共享同一条 HyperFrames 60fps 时间轴与毫秒级 `cue-sheet`，按导演需要自由混搭叠层（如底层 `4:3` 胶片 `<video>` + 中层 `chroma-unmix` 透明道具 + 顶层 SVG 动态幕布与原生 60fps 字幕）。 |

### B. 音频 4 档自主处理决策表（4-Tier Audio Processing Matrix）

Every video clip or narrative segment must be assigned one explicit audio tier before mixing:

| 档位 | 处理策略 | 适用场景（When to Use） | 混音与母带红线（Mandatory Audio Spec） |
| --- | --- | --- | --- |
| **① 全静音** | `Strip All Audio`（彻底去除原声） | 纯视觉空镜、历史机械蒙太奇、微距静物/工业特写、无有效语言或现场情绪的原片 | `-an` 彻底剥离原片音轨，全权交由**统一器乐配乐 + 物理建模 Foley SFX** 驱动情绪。 |
| **② 只留纯净人声干声** | `demucs htdemucs_ft` 剥离原 BGM | 访谈、综艺节目、新闻/纪录片、街头原声等**自带嘈杂环境音或冲突原 BGM** 的片段 | **强制 AI 声轨分离**（`demucs -n htdemucs_ft --two-stems=vocals`）提取纯净 `vocals.wav` 彻底消灭两首 BGM 和声打架；干声响度归一化后叠入统一配乐，并执行 **`0.85s–1.3s` 余弦 S 曲线 Ducking**（句间空隙 `< 1.5s` 时稳态保持低位不抽搐）。 |
| **③ 保留原声 + 现场氛围** | `Keep Raw Voice + Crowd/SFX` | 万人演唱会高潮呐喊/大合唱、关键喜剧或环境音包袱声（去背景即失真/失魂的镜头） | 保留原声人声与现场环境声，将本片统一配乐平滑压低 **`-14 ~ -15 dB`**，让现场欢呼、呼吸或环境包袱自然穿透。 |
| **④ 统一原声与母带** | `Google Flow Music` + `-15 LUFS` 双通线性 | 全片配乐主轴与最终成片音频母带（所有项目必选底座） | 用 **Google Flow Music (`Lyria 3.5`)** 制作**一首**随分镜情绪递进的**纯器乐原声（严禁带歌词与人声/字幕打架）**；片段拼接用 `1.5s–2.0s` 等功率交叉淡变（`acrossfade=d=1.8:c1=qsin:c2=qsin`）；最终执行**双通线性 EBU R128 `loudnorm`** 锁定 **`-15 LUFS`**（`True Peak <= -1.2 dBTP`）。 |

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

## v2.1.0 Cinematic 4-Layer Hybrid Execution Protocol

Every style in this library shares **one unified 60fps HyperFrames production backbone** powered by a **4-layer cinematic mixed-media protocol** (proven in our 60-second flagship brand cinema film) and governed by **Step 1–2's autonomous director decisions**. Compose all selected layers in a single HyperFrames timeline locked to one shared millisecond **cue-sheet**:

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
     - Use **`0.85s–1.3s` smooth cosine/sine S-curves in the dB domain** for all ducking attack/release ramps (never abrupt `0.25s` linear volume cliffs that create audible "steps").
     - When the gap between two adjacent spoken/voice segments is **`< 1.5s`**, hold the BGM steadily at the low ducked level instead of pumping up and slamming back down (and for short `1.5s–2.0s` chapter breaths, apply at most a gentle `+3–4 dB` swell).
     - Whenever BGM requires looping or splicing, join segments with a **`1.5s–2.0s` equal-power crossfade** (`acrossfade=d=1.8:c1=qsin:c2=qsin`) so zero seam is audible.
     - Master with **two-pass linear EBU R128 `loudnorm`** to **`-15 LUFS`** (`True Peak <= -1.2 dBTP`), using transparent pre-limiting if needed so Pass 2 stays in `linear` mode without dynamic-AGC pumping.

## End-to-End Execution Workflow

### Step 3 — Load Style Recipe & Lock Brief
1. If the user named a `style_id`, read `styles/<style_id>.json` relative to this skill's directory.
2. If the user has not chosen a style yet, recommend 2–3 matching styles from `styles/styles.json` based on product category and mood (or point them to the live gallery at `https://luffyliu.com/promo-style-library/`).
3. Lock the product/story brief alongside your **Step 1 Director's Blueprint** before sourcing media or coding:
   - Product / subject name & 1-line positioning
   - 3–4 crisp core selling points or narrative beats (short punchy copy — never paragraphs)
   - Key visual highlights mapped to your **Step 2 Decision Matrix** (real `<video>`, `chroma-unmix.py` PNGs, or native HTML/SVG)
   - Final CTA / URL / slogan
   - Target format (default `1920x1080`, `60fps`, `18–22s` for product launches or `45–60s` for cinema brand films; adapt cleanly to `1080x1920` for vertical feeds if requested)

### Step 4 — Prepare Media Plates, Audio Stems & Cue-Sheet Sync
Music and sound design drive emotional arc. Never leave a promo video silent or cut scenes on arbitrary round numbers when an audio track is present:

1. **Generate or source the progressive instrumental score**:
   - Read `music.prompt`, `music.genre`, and `music.bpm` from `styles/<style_id>.json`.
   - Generate a custom **instrumental-only** track in **Google Flow Music (`Lyria 3.5`)** (`https://flow.google.com` → **Music**) by pasting `music.prompt` (never use vocal/lyric BGM that clashes with spoken dialogue or subtitles; build restrained opening → deliberate silent breath → full orchestral/electronic climax for multi-act films), **or** import a licensed instrumental track matching target BPM and energy.
   - Trim cleanly with a short fade-out at the end frame (e.g., `0.8s` fade-out matching the closing act).
2. **Pre-process `<video>`, AI PNGs & Audio Stems per Step 1–2 Decisions**:
   - For `<video>` clips: crop watermarks/station logos, apply era grading or keep authentic `4:3` framing, normalize to silent `1080p 60fps` H.264, and reserve `0.25s–0.40s` overlap tails/heads.
   - For audio clips: strip audio (`①`), run `demucs -n htdemucs_ft --two-stems=vocals` for pure vocal stems (`②`), or preserve live crowd + duck score `-14~-15 dB` (`③`).
   - For AI foreground props: run `python3 scripts/chroma-unmix.py` and verify zero green spill.
3. **Lock beats & build the shared millisecond cue-sheet**:
   - Run `hyperframes beats <audio-file>` to detect beat markers and downbeats.
   - Record key scene cuts, J-Cut vocal leads, aspect-ratio expansions, kinetic typing/deletion events, silent breath windows, and title reveals into one shared cue-sheet (`t_ms`), aligning every transition to detected downbeats/bars rather than guessing timestamps.
   - Layer **physical-modeled custom SFX** (e.g., mechanical keyboard `Backspace` clicks, woven shuttle taps, Sub-Bass impacts) onto the audio master aligned to the exact same cue-sheet milliseconds, then finalize with two-pass linear EBU R128 `loudnorm` at `-15 LUFS`.

### Step 5 — HyperFrames 60fps Silky-Smooth Engineering Redlines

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

### Step 6 — Render & Mandatory Multi-Frame Visual Self-Inspection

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

### Step 7 — Delivery Checklist
- Confirm `ffprobe` reports `1920x1080`, `60fps`, `h264 (yuv420p)`, and valid audio stream matching video duration.
- Verify audio loudness meets `-15 LUFS` (`True Peak <= -1.2 dBTP`) with zero BGM harmonic clashes or abrupt ducking steps.
- Clean up any temporary frame captures or stray local preview servers using exact PIDs.
- Summarize the Step 1 Director's Blueprint decisions, chosen `style_id`, BPM/beat-lock alignment, per-act media/audio strategy, and delivered MP4 path concisely for the user.
