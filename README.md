# Promo Style Library

**大品牌产品发布会 & 宣传片风格灵感库 · 可视化选型画廊 · Agent Skill**  
*A curated benchmark style library, interactive visual gallery, and reusable Agent Skill for producing 60fps product launch videos with HyperFrames.*

**[在线可视化画廊 / Live Gallery → https://luffyliu.com/promo-style-library/](https://luffyliu.com/promo-style-library/)**

---

## 核心特性 / Highlights

- **26 套跨行业大品牌风格配方 (`styles/`)**：覆盖科技硬件、SaaS / AI / 开发者工具、消费教育游戏化、时尚生活方式、强节奏潮流广告、奢品与服装高定、游戏行业、艺术与电影叙事八大类。每套配方均包含精准 Hex 色板、字体体系、GPU 无卡顿缓动参数、5 幕分镜结构、英文配乐 Prompt、推荐 BPM 与一键下单口令。
- **零外部依赖可视化画廊 (`index.html`)**：支持分类筛选与关键词搜索；每张卡片内建实时 CSS / SVG 微型动态预览舞台；点击卡片打开详情抽屉即可复制色板、Music Prompt 与 Agent 口令。
- **实拍成片样片 (`demos/`)**：内置 `apple-keynote`、`duolingo-launch`、`cyberpunk-aaa` 与 `ghibli-pastoral` 四条 1080p 60fps HyperFrames 实机渲染成片，直观展现同一套 60fps 节拍锁帧引擎在原生向量 UI、3A 电竞 HUD 与 AI 透明分层混合编排上的质感，可直接在画廊播放验看。
- **按需引入 AI 透明分层素材 (`scripts/chroma-unmix.py`)**：v1.5.0 起正式内置线性绿幕 Color Unmixing 与 3px 边带暖色 Despill 抠图脚本（零多余依赖），在需要真实手绘笔触、微距材质或实物主体时，将绿幕素材无绿边抠成透明 PNG，并与 HTML/CSS/SVG 原生元素及动效自由组合在同一套 HyperFrames 60fps 视差时间轴中。
- **开箱即用的标准 Agent Skill (`SKILL.md`)**：可直接接入 Claude Code、Codex、Antigravity、Cindy 等支持 `SKILL.md` 规范的 AI Agent，内置统一的 60fps 节拍锁帧工作流、AI 透明分层增补规范与工程红线。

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
| 奢品与服装高定 | `bottega-craft` | BV 静奢编织工艺 · Bottega Veneta Craft | 96 | — |
| 奢品与服装高定 | `lululemon-motion` | 轻盈律动运动美学 · Lululemon Motion | 108 | — |
| 奢品与服装高定 | `uniqlo-lifewear` | 极简功能服适人生 · UNIQLO LifeWear | 120 | — |
| 奢品与服装高定 | `jacquemus-sunlit` | 南法阳光先锋时装 · Jacquemus Sunlit | 120 | — |
| 游戏行业 | `hoyoverse-anime` | 米哈游 · 二次元旗舰手游大片 · HoYoverse Anime | 120 | — |
| 游戏行业 | `supercell-arcade` | Supercell · 休闲竞技手游爆发风 · Supercell Arcade | 144 | — |
| 游戏行业 | `cyberpunk-aaa` | PC 3A 科幻 · 战术射击发布会 · Cyberpunk AAA | 132 | Live Demo |
| 游戏行业 | `nintendo-direct` | 任天堂 · 主机游戏直面会 · Nintendo Direct | 108 | — |
| 艺术与电影叙事 | `little-prince-storybook` | 小王子 · 星空绘本童话 · Little Prince Storybook | 72 | — |
| 艺术与电影叙事 | `ghibli-pastoral` | 宫崎骏 / 吉卜力 · 治愈系手绘动画 · Ghibli Pastoral | 84 | Live Demo |
| 艺术与电影叙事 | `hollywood-imax` | 好莱坞 IMAX · 史诗大片预告片 · Hollywood IMAX | 96 | — |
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

## 统一的 HyperFrames 60fps 编排体系：原生向量 + 按需 AI 透明分层 (v1.5.0)

本库始终基于**同一套 HyperFrames 60fps + 节拍锁拍制作流**，不把项目割裂成互斥的“两套模式”——你可以自由地将 **AI 生图素材层** 与 **HTML / CSS / SVG 原生元素及动效** 组合编排在同一个镜头里：

- **原生 HTML / CSS / SVG 始终是核心骨架**：UI 卡片、Bento Grid、立体按压按钮、光学描边、HUD 准星与所有动态排版（如 `apple-keynote`、`duolingo-launch`、`linear-dark`、`stripe-fluid`、`vercel-mono`、`cyberpunk-aaa`）全部用原生 DOM + SVG 绘制，保证字号与边缘绝对锐利。
- **按需引入 AI 生图与透明 PNG 分层**：当画面需要**真实画质、手绘水彩笔触、绘本纸纹、微距织物材质或实物主体**时（如 `ghibli-pastoral`、`little-prince-storybook`、`monument-valley-iso`、`hermes-atelier`、`bottega-craft`、`chanel-monochrome`、`lululemon-motion` 等，或任意风格中的产品实物特写），按需补入 AI 透明分层素材，再叠入原生 HTML/CSS/SVG 元素与标题动画：

1. **生成同源 16:9 远景画布**：按对应配方的色板与构图留白生成干净的 16:9 远景底图（避免把需要独立运动的前景主体画死在底图里）。
2. **生成纯 `#00FF00` 绿幕前景主体**：保持一致的光照方向与笔触，将云朵、道具、织物飘带或实物主体单独生成在均匀 `#00FF00` 绿幕上。
3. **运行 `scripts/chroma-unmix.py` 零绿边抠透明 PNG**：脚本基于 Python 3 + `numpy` + `ffmpeg` 实现线性绿幕 Color Unmixing 与 3px 边带暖色 Despill（无需额外 Python 包），完整保留手绘水彩或织物毛绒抗锯齿边缘，零绿边零白边：
   ```bash
   python3 scripts/chroma-unmix.py input-green.png assets/foreground.png --despill-strength 0.8
   ```
4. **组合编排进同一条 HyperFrames 60fps 节拍时间轴**：将远景底图、透明 PNG 分层与锐利 HTML/CSS/SVG 元素分置不同 `translate3d` 景深平面，对齐 `hyperframes beats` 实测重拍完成 60fps 渲染。

---

## 搭配 HyperFrames 与配乐锁拍工作流 / HyperFrames Workflow

1. **选定风格配方**：在[在线画廊](https://luffyliu.com/promo-style-library/)挑选心仪风格，复制对应的 `style_id` 与口令，或让 Agent 读取 `styles/<style_id>.json`。
2. **生成或导入配乐**：使用配方中的 `music.prompt` 与 `music.bpm`，通过 [Google Flow Music](https://flow.google.com)（进入 Music 模块）生成定制配乐并确认使用权限，或导入已获授权且节拍匹配的音乐。
3. **精准节拍锁帧**：运行 `hyperframes beats <audio-file>` 提取真实节拍点，将 5 幕切换与视觉爆点精准对齐到重拍。
4. **严格执行 60fps 零卡顿红线**：
   - 运动层禁用 `backdrop-filter: blur()`；
   - 禁用布局属性（`width`/`height`/`top`/`left`）与 `box-shadow` 动画；
   - 全程仅用 GPU 合成属性 `transform` + `opacity` 与物理弹簧缓动（`0.55–0.75s`）；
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
├── demos/              # 4x 1080p 60fps live showcase MP4s & poster frames
├── README.md
└── LICENSE             # MIT
```

## License

[MIT](./LICENSE) © 2026 CarGod
