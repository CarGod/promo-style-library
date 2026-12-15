# Promo Style Library

**大品牌产品发布会 & 宣传片风格灵感库 · 可视化选型画廊 · Agent Skill**  
*A curated benchmark style library, interactive visual gallery, and reusable Agent Skill for producing 60fps product launch videos with HyperFrames.*

**[在线可视化画廊 / Live Gallery → https://luffyliu.com/promo-style-library/](https://luffyliu.com/promo-style-library/)**

---

## 核心特性 / Highlights

- **18 套跨行业大品牌风格配方 (`styles/`)**：覆盖科技硬件、SaaS / AI / 开发者工具、消费教育游戏化、时尚生活方式、强节奏潮流广告、奢品与服装高定六大类。每套配方均包含精准 Hex 色板、字体体系、GPU 无卡顿缓动参数、5 幕分镜结构、英文配乐 Prompt、推荐 BPM 与一键下单口令。
- **零外部依赖可视化画廊 (`index.html`)**：支持分类筛选与关键词搜索；每张卡片内建实时 CSS / SVG 微型动态预览舞台；点击卡片打开详情抽屉即可复制色板、Music Prompt 与 Agent 口令。
- **实拍成片样片 (`demos/`)**：内置 `apple-keynote` 与 `duolingo-launch` 两条 1080p 60fps HyperFrames 实机渲染成片，可直接在画廊播放验看动效与节奏质感。
- **开箱即用的标准 Agent Skill (`SKILL.md`)**：可直接接入 Claude Code、Codex、Antigravity、Cindy 等支持 `SKILL.md` 规范的 AI Agent，内置配乐锁拍工作流与 60fps 工程红线。

---

## 收录风格一览 / 18 Benchmark Styles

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

### 奢品与服装高定 / Luxury & Fashion

拍手工皮具可选 Hermès 的丝带与针脚特写，拍针织或提花可选 BV 的斜向编织。黑白秀场适合 Chanel，弹力面料适合 Lululemon。介绍多色基本款用 UNIQLO 的功能网格，度假配饰用 Jacquemus 的建筑错视。品牌名称仅作风格参考，预览为原创 CSS / SVG 动效。

---

## 安装 Agent Skill / Install the Agent Skill

将本仓库克隆到你的 Agent Skills 目录（或直接软链）：

```bash
# Generic (Claude Code / Codex / Antigravity / Cindy)
git clone https://github.com/CarGod/promo-style-library.git ~/.agents/skills/promo-style-library
```

或在任意项目中仅引用仓库目录：

```bash
git clone https://github.com/CarGod/promo-style-library.git
ln -s "$(pwd)/promo-style-library" .agents/skills/promo-style-library
```

安装后，直接向你的 Agent 发送任意风格口令即可启动制作，例如：

> 请使用 `promo-style-library` 的 `apple-keynote` 风格，为我的产品「FlowNote」制作一条 20 秒 1080p 60fps 宣传片，核心卖点是离线秒开、双向图谱、一键出版。

---

## 搭配 HyperFrames 与配乐锁拍工作流 / HyperFrames Workflow

1. **选定风格配方**：在[在线画廊](https://luffyliu.com/promo-style-library/)挑选心仪风格，复制对应的 `style_id` 与口令，或让 Agent 读取 `styles/<style_id>.json`。
2. **生成或导入配乐**：使用配方中的 `music.prompt` 与 `music.bpm`，通过 [Google Flow Music](https://flow.google.com)（进入 Music 模块）生成无版权定制配乐，或使用任意匹配 BPM 的无版权音乐。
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
├── index.html          # Zero-dependency interactive visual style gallery
├── SKILL.md            # Standard Agent Skill definition & 60fps workflow
├── styles/
│   ├── styles.json     # Master catalog of all 18 style recipes
│   ├── styles-data.js  # Browser bundle mirror for offline / GitHub Pages
│   └── <style_id>.json # Individual structured style recipe files
├── demos/              # 1080p 60fps live showcase MP4s & poster frames
├── README.md
└── LICENSE             # MIT
```

## License

[MIT](./LICENSE) © 2026 CarGod
