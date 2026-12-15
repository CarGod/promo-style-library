# Promo Style Library

**大品牌产品发布会 & 宣传片风格灵感库 · 可视化选型画廊 · Agent Skill**  
*A curated benchmark style library, interactive visual gallery, and reusable Agent Skill for producing 60fps product launch videos with HyperFrames.*

**[在线可视化画廊 / Live Gallery → https://luffyliu.com/promo-style-library/](https://luffyliu.com/promo-style-library/)**

---

## 核心特性 / Highlights

- **自主导演决策体系 (`v2.1.0 · Autonomous Creative Director`)**：升级 `SKILL.md` 开拍前置大脑——Agent 动笔写代码或找素材前必须先完成 **Step 1（导演顶层设计 + 逐幕媒材与音频决策表，严禁跨片套壳复用同一转场噱头）** 与 **Step 2（画面选型矩阵 + 音频 4 档自主处理决策表）**，自主判断何时用实拍视频、何时用 AI 绿幕分层、何时用原生 HTML/SVG 动效，以及每段原声究竟全静音、`demucs` 剥离 BGM 留纯干声，还是保留现场氛围压低配乐。
- **26 套跨行业大品牌风格配方 (`styles/`)**：覆盖科技硬件、SaaS / AI / 开发者工具、消费教育游戏化、时尚生活方式、强节奏潮流广告、奢品与服装高定、游戏行业、艺术与电影叙事八大类。每套配方均包含精准 Hex 色板、字体体系、GPU 无卡顿缓动参数、5 幕分镜结构、英文配乐 Prompt、推荐 BPM 与一键下单口令。
- **零外部依赖可视化画廊 (`index.html`)**：支持分类筛选与关键词搜索；每张卡片内建实时 CSS / SVG 微型动态预览舞台；点击卡片打开详情抽屉即可复制色板、Music Prompt 与 Agent 口令。
- **实拍成片样片 (`demos/`)**：内置 `v2.0.0` 旗舰代表作 **《云织 · 60 秒电影院级品牌大片》**（融合历史实拍胶片、AI 透明分层、原生 60fps 排版与 Google Flow Music + 物理建模音效），以及 `apple-keynote`、`duolingo-launch`、`ghibli-pastoral` 共四支 1080p 60fps HyperFrames 实机渲染成片，可直接在画廊播放验看。
- **电影级四层混合编排协议 (`v2.0.0 → v2.1.0`)**：从 `SKILL.md` 到工具链完整沉淀电影级多媒材混合制作方法论——真实视频片段层（跨时代胶片/4K 滤镜递进）+ AI 透明分层层（`scripts/chroma-unmix.py`）+ 原生 HTML/CSS/SVG 60fps 排版动效层 + Google Flow Music (`Lyria 3.5`) 与物理建模音效母带层，由共享毫秒级 `cue-sheet` 精准驱动。
- **开箱即用的标准 Agent Skill (`SKILL.md`)**：可直接接入 Claude Code、Codex、Antigravity、Cindy 等支持 `SKILL.md` 规范的 AI Agent，内置自主导演前置决策、60fps 节拍锁帧工作流、四层多媒材混合编排规范与工程红线。

---

## 收录风格一览 / 26 Benchmark Styles

| 行业分类 / Category | `style_id` | 风格名称 / Style | BPM | 样片 / Demo |
| --- | --- | --- | --- | --- |
| 科技硬件 / 旗舰发布 | `apple-keynote` | 曜石钛金发布会 · Apple Keynote | 116 | Live Demo |
| 科技硬件 / 旗舰发布 | `nothing-tech` | 点阵透明工业极客 · Nothing Industrial | 128 | — |
| SaaS / AI / 开发者工具 | `linear-dark` | 暗黑光束微交互 · Linear Dark Beam | 120 | — |
| SaaS / AI / 开发者工具 | `stripe-fluid` | 流体渐变精密数据 · Stripe Fluid Precision | 122 | — |
| SaaS / AI / 开发者工具 | `vercel-mono` | 黑白极简光速发布 · Vercel Mono Velocity | 130 | — |
| 消费 / 教育 / 游戏化 | `duolingo-launch` | 多邻国 3D 触感连击 · Duolingo Tactile Launch | 124 | Live Demo |
| 消费 / 教育 / 游戏化 | `notion-editorial` | 温润纸感杂志插画 · Notion Editorial | 106 | — |
| 消费 / 教育 / 游戏化 | `figma-playful` | 协作画布矢量游乐场 · Figma Playful Canvas | 120 | — |
| 时尚 / 美学 / 生活方式 | `muji-tactile` | 留白织物呼吸美学 · MUJI Tactile Quiet | 88 | — |
| 时尚 / 美学 / 生活方式 | `aesop-minimal` | 克制出版物植物志 · Aesop Literary Minimal | 84 | — |
| 时尚 / 美学 / 生活方式 | `airbnb-warm` | 温暖卡片生活故事 · Airbnb Warm Stories | 112 | — |
| 潮流 / 强节奏广告 | `nike-kinetic` | 高反差大字强鼓点 · Nike Kinetic Impact | 136 | — |
| 奢品与服装高定 | `hermes-atelier` | 爱马仕手工工坊奢华 · Hermès Atelier | 72 | — |
| 奢品与服装高定 | `chanel-monochrome` | 香奈儿黑白高定 · Chanel Monochrome | 84 | — |
| 奢品与服装高定 | `bottega-craft` | BV 静奢编织工艺 · Bottega Veneta Craft | 96 | Featured Cinema Demo |
| 奢品与服装高定 | `lululemon-motion` | 轻盈律动运动美学 · Lululemon Motion | 108 | — |
| 奢品与服装高定 | `uniqlo-lifewear` | 极简功能服适人生 · UNIQLO LifeWear | 120 | — |
| 奢品与服装高定 | `jacquemus-sunlit` | 南法阳光先锋时装 · Jacquemus Sunlit | 120 | — |
| 游戏行业 | `hoyoverse-anime` | 米哈游 · 二次元旗舰手游大片 · HoYoverse Anime | 120 | — |
| 游戏行业 | `supercell-arcade` | Supercell · 休闲竞技手游爆发风 · Supercell Arcade | 144 | — |
| 游戏行业 | `cyberpunk-aaa` | PC 3A 科幻 · 战术射击发布会 · Cyberpunk AAA | 132 | — |
| 游戏行业 | `nintendo-direct` | 任天堂 · 主机游戏直面会 · Nintendo Direct | 108 | — |
| 艺术与电影叙事 | `little-prince-storybook` | 小王子 · 星空绘本童话 · Little Prince Storybook | 72 | — |
| 艺术与电影叙事 | `ghibli-pastoral` | 宫崎骏 / 吉卜力 · 治愈系手绘动画 · Ghibli Pastoral | 84 | Live Demo |
| 艺术与电影叙事 | `hollywood-imax` | 好莱坞 IMAX · 史诗大片预告片 · Hollywood IMAX | 96 | Featured Cinema Demo |
| 艺术与电影叙事 | `monument-valley-iso` | 纪念碑谷 · 等距几何建筑美学 · Monument Valley Isometric | 108 | — |

### 艺术与电影叙事 / Cinema & Art

用 `little-prince-storybook` 把一封信讲成星空童话，用 `ghibli-pastoral` 跟随一阵风穿过夏日草坡。大场面揭幕可选 `hollywood-imax` 的 2.39:1 电影遮幅，展示空间关系可选 `monument-valley-iso` 的等距阶梯。名称用于描述审美参考，四个预览均为原创矢量场景。

### 游戏行业 / Gaming · 手游 / PC / 主机

角色与世界观首曝用 `hoyoverse-anime`，手游连击与赛季奖励用 `supercell-arcade`。PC 科幻预告可选 `cyberpunk-aaa`，主机玩法串讲可选 `nintendo-direct`。画廊使用原创示意动效，制作成片时请替换为获授权的角色和实机素材，并核对平台、玩家人数与发行日期。

### 奢品与服装高定 / Luxury & Fashion

拍手工皮具可选 Hermès 的丝带与针脚特写，拍针织或提花可选 BV 的斜向编织。黑白秀场适合 Chanel，弹力面料适合 Lululemon。介绍多色基本款用 UNIQLO 的功能网格，度假配饰用 Jacquemus 的建筑错视。品牌名称仅作风格参考，预览为原创 CSS / SVG 动效。

---

## 安装与首次出片 / Setup

### 1. 准备视频制作环境

安装 [Node.js 22.19 或更高版本](https://nodejs.org/)、Git 和包含 `ffprobe` 的 [FFmpeg](https://ffmpeg.org/download.html)。先在制作视频的工作目录检查已有工具。

```bash
node --version
npm --version
npx --version
git --version
ffmpeg -version
ffprobe -version
hyperframes --version
```

[HyperFrames](https://github.com/heygen-com/hyperframes) 的 **Core Skills** 负责指导 Agent 编排画面，**CLI** 负责检查、预览和渲染。缺少哪项就安装哪项。第一条命令中选中 **Core Skills**、实际使用的 Agent 和安装范围。项目级安装请在视频项目中执行。

```bash
npx skills add heygen-com/hyperframes
npm install -g hyperframes
```

不想全局安装 CLI 时，可把下文的 `hyperframes` 命令统一换成 `npx hyperframes`。重新加载 Agent 后，确认能找到 `hyperframes` 和 `hyperframes-cli` 两个 Skill，再检查环境。

```bash
hyperframes --version
hyperframes skills check
hyperframes doctor
```

先解决缺失的核心 Skill、浏览器或 FFmpeg 等渲染依赖。仅浏览画廊无需安装这些工具。

### 2. 安装风格库

使用支持 `~/.agents/skills` 的 Agent 时，克隆一次即可。

```bash
git clone https://github.com/CarGod/promo-style-library.git ~/.agents/skills/promo-style-library
```

也可以在项目根目录将已有的独立克隆软链到 `.agents/skills/promo-style-library`。确保 Agent 能读取整个目录，包括 `scripts/` 和 `styles/`。

### 3. 每次调用前检查更新

Agent 按 [SKILL.md 的 Step 0](./SKILL.md) 在选风格前运行一次检查。全局安装后也可手动运行。旧版安装尚未包含检查脚本，首次升级请在干净的官方克隆中运行一次 `git pull --ff-only origin main`，再重新加载 Skill。

```bash
node ~/.agents/skills/promo-style-library/scripts/check-update.mjs
```

- 官方 Git 克隆会抓取远端 `main`，比较提交。仅在当前分支为 `main`、工作区干净且能快进时自动执行 `git pull --ff-only`，然后重新读取 Skill 和风格目录。
- 复制安装或使用其他来源时，检查器比较本地与[远端 version.json](https://raw.githubusercontent.com/CarGod/promo-style-library/main/version.json) 的版本号和风格数。任一增加都会提示重新克隆。想保留本地修改或分支时，也可在空闲目录执行以下命令，核对后将 Agent 的 Skill 路径切换到新副本。

```bash
git clone https://github.com/CarGod/promo-style-library.git promo-style-library-latest
```

网络不可用时会提示无法确认版本，仍可使用本地配方。检查只在调用 Skill 时执行，无常驻进程。维护者发布时请同步更新 `version.json` 的版本、风格总数、日期和更新说明，以及总目录、浏览器数据和页面引用的版本号。

### 4. 制作并验证第一条视频

在风格库之外创建示例项目。已有 HyperFrames 项目可直接进入项目目录。下面假设已安装 Core Skills。

```bash
hyperframes init my-video --skip-skills
cd my-video
```

向 Agent 提供产品素材和有权使用的配乐，例如：

> 请使用 `promo-style-library` 的 `apple-keynote` 配方和 HyperFrames，为「FlowNote」制作 20 秒 1080p 60fps 宣传片。突出离线秒开、双向图谱、一键出版。用我提供的音乐锁拍，完成五幕并导出 MP4。

Agent 完成画面编排与音轨接入后，在项目目录执行以下命令。检查失败时先修正问题，再渲染。

```bash
hyperframes check
hyperframes render --fps 60 --format mp4 --output promo.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt -of json promo.mp4
```

确认视频为 1920×1080、60 fps、H.264，并有音轨。最后抽看五幕，试听转场与收尾。

---

## v2.1.0 自主导演决策体系 / Autonomous Creative Director

`v2.1.0` 在 `v2.0.0` 四层混合编排底座之上，为 `SKILL.md` 植入了**开拍前导演顶层设计与自主决策大脑**——让拿到 Skill 的任何 AI Agent 不再机械套用单一模板，而是先完成完整剧情、转场与媒材规划：

1. **Step 1 — Mandatory Director's Blueprint（开拍前必先做导演顶层设计）**：
   - **禁止跨片套壳复用同一转场噱头**：根据题材本质定制专属转场（软件/AI 工具适合机械键盘逐字删字，歌手/人物纪录片适合原声 J-Cut + `4:3 → 16:9` 画幅扩张，舞者/运动适合动作 Match Cut + 节拍起拍）；
   - **开拍前先输出「逐幕媒材与音频决策表」**：写代码或下载素材前，先定清每一幕的 `时间`、`情绪目标`、`画面来源`、`画面预处理`、`音频处理方式`、`专属转场机制`。
2. **Step 2 — 自主媒材与音频决策矩阵（When to Use What）**：
   - **画面选型决策**：在**找真实视频**（`yt-dlp`/本地实拍，裁水印台标、统一 60fps 无声源、按需跨时代调色或保留 `4:3` 真实画幅）、**AI 生图 + `scripts/chroma-unmix.py` 透明分层**（水彩绘本、微距奢品织物、无实拍替代的高定前景）、**原生 HTML/CSS/SVG 60fps 动效**（App UI、3D 翻卡、Bento Grid、数据图表、动态画幅幕布与零幻觉中英字幕）之间按场景选型并自由叠层混搭。
   - **音频 4 档自主处理**：① **全静音**（纯视觉/机械蒙太奇交由统一配乐 + Foley）；② **只留纯净人声干声**（`demucs htdemucs_ft` 剥离原片冲突 BGM，叠统一配乐 + `0.85–1.3s` 余弦 S 曲线 Ducking）；③ **保留原声 + 现场氛围**（演唱会呐喊/关键喜剧包袱声穿透，配乐压低 `-14~-15 dB`）；④ **统一原声与母带**（Google Flow Music 纯器乐原声 + `-15 LUFS` 双通线性 `loudnorm`）。

---

## v2.0.0 电影级四层混合编排体系 / Cinematic 4-Layer Hybrid Architecture

`v2.0.0` 在 HyperFrames 60fps 引擎之上沉淀了在**《云织 · 60 秒电影院级大片》**中验证跑通的四层多媒材混合制作协议。真实视频、AI 透明素材、原生向量 UI 与电影音画母带不再割裂，而是由同一份毫秒级 **cue-sheet** 同步驱动：

1. **真实视频片段层（Archival / Live `<video>` Montage）**：按需引入实拍/纪录片无水印视频片段，使用 `ffmpeg` 预裁切并重编码为 1080p 60fps 无声 H.264 源以实现零冲突精准寻帧；支持**跨时代画质递进滤镜**（16mm 泛黄老默片 → 高对比银盐胶片 → 现代 4K 超清）。
2. **AI 生图透明分层层（`scripts/chroma-unmix.py`）**：按需生成手绘插画、微距织物材质与纯 `#00FF00` 绿幕前景主体，运行零多余依赖的线性绿幕 Color Unmixing + 3px 边带暖色 Despill 脚本抠出零绿边透明 PNG，分置独立 `translate3d` 景深平面。
   ```bash
   python3 scripts/chroma-unmix.py input-green.png assets/foreground.png --despill-strength 0.8
   ```
3. **原生 HTML / CSS / SVG 60fps 精密排版与动效层**：UI 卡片、Bento Grid、产品工作台、光学描边与所有中英文标题正文全部采用原生 DOM + SVG 绘制；严格执行 **0 运动层 `backdrop-filter`**、纯 GPU `transform + opacity`、以及**离线完整中英字体**（无外部字体运行时闪烁与缺字）。
4. **电影级音画母带与物理音效层**：使用 **Google Flow Music (`Lyria 3.5`)** 打造递进式情绪原声（克制叙事 → 静音留白气口 → 重拍管弦/电子大爆发），叠加**物理建模定制音效**（如机械键盘 Backspace 逐字删字声 + Sub-Bass 低频冲击），按共享 `cue-sheet` 毫秒级锁帧混音。

---

## 搭配 HyperFrames 与配乐锁拍工作流 / HyperFrames Workflow

1. **选定风格配方**：在[在线画廊](https://luffyliu.com/promo-style-library/)挑选心仪风格，复制对应的 `style_id` 与口令，或让 Agent 读取 `styles/<style_id>.json`。
2. **生成或导入配乐 + 物理音效**：使用配方中的 `music.prompt` 与 `music.bpm`，通过 [Google Flow Music](https://flow.google.com)（`Lyria 3.5`）生成递进式配乐并确认使用权限；长片可同步准备物理建模音效分轨。
3. **共享 Cue-Sheet 与节拍锁帧**：运行 `hyperframes beats <audio-file>` 提取真实节拍点，建立共享毫秒级 cue-sheet 统一驱动转场、打字/删字事件、静音气口与视觉爆点。
4. **严格执行 60fps 零卡顿红线**：
   - 运动层禁用 `backdrop-filter: blur()`；
   - 禁用布局属性（`width`/`height`/`top`/`left`）与 `box-shadow` 动画；
   - 全程仅用 GPU 合成属性 `transform` + `opacity` 与离线完整中英字体；
   - 渲染后抽帧进行多帧视觉自检，确认无裁切、无遮挡后再交付。

---

## 目录结构 / Repository Layout

```text
promo-style-library/
├── version.json        # Version, style count, date and changelog
├── scripts/
│   ├── check-update.mjs # Per-invocation update check
│   └── chroma-unmix.py  # Linear green-screen unmixing + 3px warm despill CLI
├── index.html          # Zero-dependency interactive visual style gallery
├── SKILL.md            # Standard Agent Skill definition & hybrid/60fps workflow
├── styles/
│   ├── styles.json     # Master catalog of all 26 style recipes
│   ├── styles-data.js  # Browser bundle mirror for offline / GitHub Pages
│   └── <style_id>.json # Individual structured style recipe files
├── demos/              # Flagship v2.0.0 60s cinema film + 3x 1080p 60fps showcase MP4s & posters
├── README.md
└── LICENSE             # MIT
```

## License

[MIT](./LICENSE) © 2026 CarGod
