// Auto-generated from styles/styles.json — keep in sync.
window.PROMO_STYLE_LIBRARY = {
  "version": "2.0.0",
  "updated_at": "2026-12-15",
  "categories": [
    {
      "id": "all",
      "name_zh": "全部风格",
      "name_en": "All Styles"
    },
    {
      "id": "hardware",
      "name_zh": "科技硬件 / 旗舰发布",
      "name_en": "Hardware & Flagship"
    },
    {
      "id": "saas",
      "name_zh": "SaaS / AI / 开发者工具",
      "name_en": "SaaS, AI & DevTools"
    },
    {
      "id": "consumer",
      "name_zh": "消费 / 教育 / 游戏化",
      "name_en": "Consumer & Gamified"
    },
    {
      "id": "lifestyle",
      "name_zh": "时尚 / 美学 / 生活方式",
      "name_en": "Fashion & Lifestyle"
    },
    {
      "id": "kinetic",
      "name_zh": "潮流 / 强节奏广告",
      "name_en": "Streetwear & Kinetic"
    },
    {
      "id": "luxury-fashion",
      "name_zh": "奢品与服装高定",
      "name_en": "Luxury & Fashion"
    },
    {
      "id": "gaming",
      "name_zh": "游戏行业",
      "name_en": "Gaming"
    },
    {
      "id": "cinema-art",
      "name_zh": "艺术与电影叙事",
      "name_en": "Cinema & Art"
    }
  ],
  "styles": [
    {
      "id": "apple-keynote",
      "name_zh": "曜石钛金发布会",
      "name_en": "Apple Keynote",
      "category": "hardware",
      "category_zh": "科技硬件 / 旗舰发布",
      "tagline": "曜石黑深空舞台、钛金属光学扫光与 Bento Grid 旗舰参数总览",
      "tone": "权威、克制、精密工业光泽、电影级暗调高对比",
      "mode": "dark",
      "palette": [
        {
          "role": "主舞台背景",
          "name": "Obsidian Black",
          "hex": "#000000"
        },
        {
          "role": "次级卡片面",
          "name": "Graphite Surface",
          "hex": "#111317"
        },
        {
          "role": "钛金属高光",
          "name": "Titanium Silver",
          "hex": "#D2D7DF"
        },
        {
          "role": "主文字",
          "name": "Pure Porcelain",
          "hex": "#F5F5F7"
        },
        {
          "role": "点睛强调色",
          "name": "Keynote Blue",
          "hex": "#2997FF"
        },
        {
          "role": "细腻描边",
          "name": "Hairline Rim",
          "hex": "#2C2F36"
        }
      ],
      "typography": {
        "display": "SF Pro Display / PingFang SC Semibold (-0.03em 字距，金属微渐变文字)",
        "body": "SF Pro Text / PingFang SC Regular (高可读次级灰 #86868B)",
        "mono": "SF Mono / ui-monospace (参数指标与帧率角标)",
        "hierarchy": "大标题 64–96px 居中压场，副标题 20–24px，卡片标题 24–32px，严禁多余装饰符号"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.55s – 0.78s",
        "stagger": "70ms – 110ms 阶梯入场",
        "signature_moves": [
          "大字从微缩放 (scale 0.94 → 1) + 轻上浮 (translateY 24px → 0) 稳健定格",
          "单道柔和线性扫光沿 Bento 卡片边缘掠过（仅用 transform translateX 驱动伪元素）",
          "五格 Bento Grid 参数矩阵按主次权重依次错峰浮现"
        ],
        "anti_jank_rules": [
          "零 backdrop-filter: blur() 运动层：卡片质感用纯色深灰 + 静态 1px 渐变边框模拟",
          "仅动画 transform 与 opacity，绝不动画 width/height/box-shadow/filter",
          "环境光晕使用预渲染静态径向渐变图层，仅做低幅 opacity 呼吸"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "悬念破暗",
          "time": "0.0s – 3.5s",
          "goal": "纯黑舞台中央浮现品牌微光轮廓与核心主张金句，建立旗舰压场感"
        },
        {
          "act": "Act 2",
          "title": "核心痛点一击",
          "time": "3.5s – 7.0s",
          "goal": "单镜头大数字或对比卡片，直白展示效率跃升或结构革新"
        },
        {
          "act": "Act 3",
          "title": "特写交互演示",
          "time": "7.0s – 11.5s",
          "goal": "左右分栏特写，左侧克制标题 + 右侧高频交互微演示（磁吸对齐/瞬时响应）"
        },
        {
          "act": "Act 4",
          "title": "Bento Grid 全景",
          "time": "11.5s – 16.5s",
          "goal": "5–6 格黄金比例 Bento 矩阵逐格点亮，高密度收束核心卖点"
        },
        {
          "act": "Act 5",
          "title": "极简落版收口",
          "time": "16.5s – 19.5s",
          "goal": "产品主标志 + 一句话标语 + 网址/CTA 在极黑中干净定格，随尾音渐隐"
        }
      ],
      "music": {
        "genre": "Minimalist Cinematic Tech Electronic / Modern Keynote Underscore",
        "bpm": 116,
        "energy": "低频脉冲开场 → 中段清脆合成器琶音推进 → Bento 段落饱满铺底 → 干净尾音收束",
        "prompt": "Minimalist futuristic tech keynote music, sleek sub-bass pulse, crisp metallic percussion ticks, warm analog synth arpeggio building into an inspiring wide cinematic drop, clean modern Silicon Valley product launch vibe, 116 BPM, instrumental only, no vocals, crisp mix"
      },
      "use_cases": [
        "旗舰软硬件发布与大版本升级视频",
        "AI 效率工具、设计工具与专业创作套件",
        "官网 Hero 宣传片与 Product Hunt 首发视频"
      ],
      "demo": {
        "title": "LayQ 视觉排版工具 · 苹果发布会风实拍样片",
        "subtitle": "1080p 60fps · HyperFrames 节拍锁帧",
        "video": "demos/layq-apple-keynote-promo.mp4",
        "poster": "demos/layq-apple-keynote-poster.jpg",
        "duration": "19.5s"
      },
      "order_prompt": "请使用 promo-style-library 的 `apple-keynote` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/apple-keynote.json` 的曜石钛金色板、5 幕 Bento Grid 分镜与 116 BPM 节奏制作，全程严格遵守 HyperFrames 60fps 零卡顿红线，并产出配乐与多帧肉眼验收。"
    },
    {
      "id": "nothing-tech",
      "name_zh": "点阵透明工业极客",
      "name_en": "Nothing Industrial",
      "category": "hardware",
      "category_zh": "科技硬件 / 旗舰发布",
      "tagline": "点阵像素字体、机械编号线条、高对比红点警示与透明硬件拆解感",
      "tone": "先锋、反常规、精密电子仪器、瑞士工业制图与赛博克制并存",
      "mode": "dark",
      "palette": [
        {
          "role": "深碳画布",
          "name": "Carbon Matte",
          "hex": "#0B0C0E"
        },
        {
          "role": "纸感浅灰面",
          "name": "Drafting Paper",
          "hex": "#ECECE8"
        },
        {
          "role": "信号红点",
          "name": "Glyph Red",
          "hex": "#D71921"
        },
        {
          "role": "冷白主字",
          "name": "Matrix White",
          "hex": "#F4F4F0"
        },
        {
          "role": "结构标尺灰",
          "name": "Schematic Gray",
          "hex": "#5E6268"
        },
        {
          "role": "透明层描边",
          "name": "Acrylic Wire",
          "hex": "#2A2C30"
        }
      ],
      "typography": {
        "display": "点阵像素 / 机械等宽体（如 DotGothic / monospace 配合 SVG 点阵大字）",
        "body": "Helvetica Neue / PingFang SC Regular (克制平实，避免圆润可爱字体)",
        "mono": "JetBrains Mono / SF Mono (强制全大写技术参数与坐标刻度)",
        "hierarchy": "点阵标题配极细 1px 辅助标尺线，右下角常驻红色录制指示灯圆点"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.16, 1, 0.3, 1)",
        "easing_exit": "cubic-bezier(0.7, 0, 0.84, 0)",
        "duration_range": "0.35s – 0.58s",
        "stagger": "45ms – 80ms 机械节拍切入",
        "signature_moves": [
          "点阵脉冲灯效按节拍闪烁，模拟 Glyph LED 阵列信号",
          "SVG 工程结构线通过 stroke-dashoffset 精准描边展开",
          "黑白强反色切屏（仅瞬间切换容器背景与 opacity），干脆利落"
        ],
        "anti_jank_rules": [
          "透明机械感通过清晰线条、网格纹理与固定半透明背景实现，禁用实时模糊",
          "SVG 路径节点控制在轻量级，避免复杂滤镜 feGaussianBlur",
          "数字跳变采用离散步进切换，不触发任何布局回流"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "脉冲信号唤醒",
          "time": "0.0s – 3.0s",
          "goal": "红点闪烁与点阵灯带逐行点亮，抛出极简设备代号与发布宣言"
        },
        {
          "act": "Act 2",
          "title": "透明结构透视",
          "time": "3.0s – 7.0s",
          "goal": "工业制图线框展开核心模块，用高精度参数标尺强化硬核质感"
        },
        {
          "act": "Act 3",
          "title": "黑白反色快切",
          "time": "7.0s – 11.5s",
          "goal": "3 个核心功能在黑底/纸白之间随鼓点干脆切换，视觉记忆极强"
        },
        {
          "act": "Act 4",
          "title": "性能规格矩阵",
          "time": "11.5s – 16.0s",
          "goal": "等宽表格与点阵波形图同步推进，突出延迟、续航或算力数据"
        },
        {
          "act": "Act 5",
          "title": "仪表面板定格",
          "time": "16.0s – 19.0s",
          "goal": "点阵 Logo + 信号红点收尾，画面像一台精密仪器进入待机态"
        }
      ],
      "music": {
        "genre": "Minimal Glitch Techno / Crisp Modular Synth",
        "bpm": 128,
        "energy": "干脆的模拟合成器嘀嗒节奏、紧实低频 kick、干净无拖泥带水的电子律动",
        "prompt": "Minimalist industrial tech commercial beat, crisp modular synth clicks, tight punchy sub kick, subtle glitch micro-percussion, clean London electronic design aesthetic, futuristic yet restrained, 128 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "消费电子、音频硬件、智能穿戴与极客外设",
        "极客向极简 App、本地效率工具与硬件生态产品",
        "强调透明原理、开源架构与工程透明度的技术发布"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `nothing-tech` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请遵循 `styles/nothing-tech.json` 的点阵像素、信号红点、黑白反色快切与 128 BPM 机械脉冲节奏，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "linear-dark",
      "name_zh": "暗黑光束微交互",
      "name_en": "Linear Dark Beam",
      "category": "saas",
      "category_zh": "SaaS / AI / 开发者工具",
      "tagline": "深邃石墨暗底、微弱紫蓝顶部光束、1px 精细界面卡片与极速键盘流",
      "tone": "克制、精密、工匠软件质感、面向高端研发与产品团队的冷峻优雅",
      "mode": "dark",
      "palette": [
        {
          "role": "主暗背景",
          "name": "Void Charcoal",
          "hex": "#08090A"
        },
        {
          "role": "面板底色",
          "name": "Elevated Slate",
          "hex": "#12141A"
        },
        {
          "role": "极光紫主色",
          "name": "Linear Indigo",
          "hex": "#5E6AD2"
        },
        {
          "role": "光束高光",
          "name": "Ice Lavender",
          "hex": "#A5B4FC"
        },
        {
          "role": "主文字",
          "name": "Crisp Silver",
          "hex": "#F7F8F8"
        },
        {
          "role": "次级线条",
          "name": "Subtle Hairline",
          "hex": "#23262F"
        }
      ],
      "typography": {
        "display": "Inter / PingFang SC Medium (-0.025em 紧凑字距，冷静理性)",
        "body": "Inter / PingFang SC Regular (#8A8F98 冷静中性灰)",
        "mono": "JetBrains Mono / SF Mono (快捷键 `⌘K`、Issue ID 与状态标签)",
        "hierarchy": "文字尺寸克制不浮夸，依靠明度层级与 1px 高光描边建立精致空间"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.2, 0.8, 0.2, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.45s – 0.68s",
        "stagger": "55ms – 85ms 丝滑列表级联",
        "signature_moves": [
          "命令面板 `⌘K` 瞬时呼出与快捷键高亮选中动画",
          "细窄顶部光束沿卡片顶边线性滑过，强化精密软件工艺感",
          "多张深度透视界面层以轻度 translateY + scale 错层推进"
        ],
        "anti_jank_rules": [
          "顶边高光用静态 1px 渐变 div + transform 位移模拟，禁止动态 box-shadow 扩散",
          "禁用大面积实时 CSS blur 动画，背景微光用静态径向渐变固定渲染",
          "界面列表滚动仅移动内层 wrapper 的 translateY"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "静谧光束切入",
          "time": "0.0s – 3.5s",
          "goal": "一道细腻靛蓝光束在暗黑舞台亮起，推出产品名称与核心定位"
        },
        {
          "act": "Act 2",
          "title": "键盘流命令演示",
          "time": "3.5s – 7.5s",
          "goal": "聚焦 `⌘K` 命令面板与毫秒级状态流转，直观体现速度与顺手"
        },
        {
          "act": "Act 3",
          "title": "工作流无缝串联",
          "time": "7.5s – 12.0s",
          "goal": "从需求、看板到自动触发的连贯界面切片，展示端到端闭环"
        },
        {
          "act": "Act 4",
          "title": "高密度能力卡片",
          "time": "12.0s – 16.5s",
          "goal": "3 张精细暗黑面板横向错峰呈现，强调性能、协同与 AI 加持"
        },
        {
          "act": "Act 5",
          "title": "冷峻标志落版",
          "time": "16.5s – 19.5s",
          "goal": "微光徽标与简洁行动号召居中定格，干净留白"
        }
      ],
      "music": {
        "genre": "Atmospheric Future Garage / Clean Ambient Tech",
        "bpm": 120,
        "energy": "沉静克制的深海低频铺底、清脆高频节拍点缀、充满现代软件秩序感",
        "prompt": "Sleek dark SaaS launch music, atmospheric deep synth pads, crisp minimal percussive plucks, clean steady 120 BPM groove, sophisticated modern software craft aesthetic, subtle uplifting chord progression, instrumental only, no vocals"
      },
      "use_cases": [
        "SaaS 协作工具、研发效能平台与项目管理软件",
        "AI Agent 控制台、开发者 IDE 插件与自动化工作流",
        "面向工程师与设计师的高审美工具发布"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `linear-dark` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/linear-dark.json` 的暗黑靛蓝光束、1px 精细界面卡片、`⌘K` 微交互与 120 BPM 节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "stripe-fluid",
      "name_zh": "流体渐变精密数据",
      "name_en": "Stripe Fluid Precision",
      "category": "saas",
      "category_zh": "SaaS / AI / 开发者工具",
      "tagline": "洁白工程底板、斜切极光流体带、实时增长曲线与金融级数据信任感",
      "tone": "现代、可信、全球化基础设施、将复杂金融/数据逻辑化繁为简的优雅",
      "mode": "light",
      "palette": [
        {
          "role": "洁净底板",
          "name": "Pure Canvas",
          "hex": "#FFFFFF"
        },
        {
          "role": "微冷浅灰区",
          "name": "Frost Surface",
          "hex": "#F6F9FC"
        },
        {
          "role": "品牌靛紫",
          "name": "Stripe Blurple",
          "hex": "#635BFF"
        },
        {
          "role": "青蓝流光",
          "name": "Cyan Pulse",
          "hex": "#00D4FF"
        },
        {
          "role": "珊瑚暖光",
          "name": "Coral Beam",
          "hex": "#FF6B6B"
        },
        {
          "role": "深蓝墨水字",
          "name": "Ink Navy",
          "hex": "#0A2540"
        }
      ],
      "typography": {
        "display": "Sohne / SF Pro Display / PingFang SC Bold (-0.03em 强对比深海军蓝)",
        "body": "Inter / PingFang SC Regular (#425466 专业柔和灰蓝)",
        "mono": "JetBrains Mono / SF Mono (API 代码片段、汇率与毫秒延迟数据)",
        "hierarchy": "白底深海军蓝大字极具权威感，斜切彩色流体丝带负责视觉破局与导视"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.55s – 0.75s",
        "stagger": "65ms – 95ms 卡片与曲线联动",
        "signature_moves": [
          "斜切多色流体丝带以缓慢平移和旋转呈现轻盈流动（纯 transform 预合成层）",
          "SVG 收入/吞吐折线图沿时间轴平滑描边攀升，配合实时跳动指标卡",
          "洁净白卡与深蓝 API 代码终端交替叠加，兼具商业与技术说服力"
        ],
        "anti_jank_rules": [
          "流体背景使用预合成静态多点径向渐变大图做温和 translate3d 漂移，严禁每帧重算 CSS filter blur",
          "卡片立体感采用固定轻阴影，动画过程仅变 transform 与 opacity",
          "图表动画一律使用 SVG stroke-dashoffset 或 scaleY（transform-origin: bottom）"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "斜切极光开幕",
          "time": "0.0s – 3.5s",
          "goal": "白底上划过斜切紫青珊瑚流体带，深海军蓝大标题宣告核心价值"
        },
        {
          "act": "Act 2",
          "title": "一行接入演示",
          "time": "3.5s – 7.5s",
          "goal": "深蓝精简代码卡与右侧实时状态成功回执联动，体现极低接入成本"
        },
        {
          "act": "Act 3",
          "title": "数据曲线攀升",
          "time": "7.5s – 12.0s",
          "goal": "多币种/高并发实时指标卡与平滑上扬折线图同步铺展"
        },
        {
          "act": "Act 4",
          "title": "模块生态拼图",
          "time": "12.0s – 16.5s",
          "goal": "支付、风控、结算或 AI 管线模块如乐高般清晰互联"
        },
        {
          "act": "Act 5",
          "title": "明朗落版收尾",
          "time": "16.5s – 19.5s",
          "goal": "洁净白底 + 品牌标志 + 开始构建 CTA 清晰定格"
        }
      ],
      "music": {
        "genre": "Uplifting Modern Tech House / Clean Marimba Synth",
        "bpm": 122,
        "energy": "轻快清亮、富有推进感与国际化商业信任氛围，旋律精致不油腻",
        "prompt": "Bright modern fintech product launch music, crisp warm marimba synth plucks, clean tight electronic drums, uplifting airy chord progression, confident global innovation vibe, 122 BPM, instrumental only, no vocals, polished studio mix"
      },
      "use_cases": [
        "金融科技、支付结算、企业级 SaaS 与数据分析平台",
        "API 基础设施、云服务与 B2B 增长工具",
        "需要同时打动决策者与开发者的产品宣传片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `stripe-fluid` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/stripe-fluid.json` 的白底深蓝字、斜切流体渐变、实时曲线与 API 卡片联动及 122 BPM 节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "vercel-mono",
      "name_zh": "黑白极简光速发布",
      "name_en": "Vercel Mono Velocity",
      "category": "saas",
      "category_zh": "SaaS / AI / 开发者工具",
      "tagline": "纯黑白极致反差、精密 1px 虚线坐标网格、棱镜微光与瞬时部署速度感",
      "tone": "极速、纯粹、硬核工程美学、零废话直击性能核心",
      "mode": "dark",
      "palette": [
        {
          "role": "纯黑画布",
          "name": "Pitch Black",
          "hex": "#000000"
        },
        {
          "role": "极白高反差",
          "name": "Pure White",
          "hex": "#FFFFFF"
        },
        {
          "role": "网格骨架线",
          "name": "Grid Wire",
          "hex": "#1F1F1F"
        },
        {
          "role": "辅助灰字",
          "name": "Muted Gray",
          "hex": "#888888"
        },
        {
          "role": "终端绿状态",
          "name": "Deploy Green",
          "hex": "#50E3C2"
        },
        {
          "role": "棱镜点缀蓝",
          "name": "Edge Blue",
          "hex": "#0070F3"
        }
      ],
      "typography": {
        "display": "Geist / Inter / PingFang SC Bold (-0.04em 极紧凑粗黑大字)",
        "body": "Geist / Inter Regular (#A1A1A1)",
        "mono": "Geist Mono / JetBrains Mono (CLI 命令、部署耗时 `28ms` 与全球节点代号)",
        "hierarchy": "95% 纯黑白灰架构，仅在“成功部署 / 边缘节点点亮”瞬间放出极少量蓝青光点"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.16, 1, 0.3, 1)",
        "easing_exit": "cubic-bezier(0.7, 0, 0.84, 0)",
        "duration_range": "0.35s – 0.55s",
        "stagger": "40ms – 65ms 凌厉切入",
        "signature_moves": [
          "正交 1px 网格交点逐个点亮，象征全球边缘节点瞬时同步",
          "CLI 命令行极速打字 + 绿色 Ready 状态瞬时回弹",
          "三角几何棱镜随重拍锐利缩放切场"
        ],
        "anti_jank_rules": [
          "网格线使用单层静态 CSS background-image 线性渐变，零多余 DOM 节点",
          "速度感来自紧凑缓动曲线与精准节拍切镜，严禁使用运动模糊滤镜",
          "黑白反转切换只变更 class/opacity，保持 60fps 零掉帧"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "棱镜与网格落位",
          "time": "0.0s – 3.0s",
          "goal": "纯黑网格之上浮现锐利几何符号与极简动词宣言（Build. Ship. Scale.）"
        },
        {
          "act": "Act 2",
          "title": "终端毫秒级构建",
          "time": "3.0s – 7.0s",
          "goal": "极简黑白终端秒速跑通命令，绿色 `Deployed in 42ms` 强反馈弹出"
        },
        {
          "act": "Act 3",
          "title": "性能基准碾压",
          "time": "7.0s – 11.5s",
          "goal": "极简纯白进度条/数字大对比，用冷酷数据说明快多少倍"
        },
        {
          "act": "Act 4",
          "title": "架构节点全景",
          "time": "11.5s – 16.0s",
          "goal": "网格交点连线点亮，展示多端/多地区一键分发生态"
        },
        {
          "act": "Act 5",
          "title": "黑白极简收束",
          "time": "16.0s – 19.0s",
          "goal": "纯白大字品牌名 + CLI 安装一行命令干脆收尾"
        }
      ],
      "music": {
        "genre": "Fast Minimal Synthwave / Precision Electronic",
        "bpm": 130,
        "energy": "利落、干脆、高速脉冲，强调极客爽感与毫秒级响应",
        "prompt": "Fast sleek minimalist developer launch track, crisp staccato synth bass, tight punchy 130 BPM electronic drums, clean futuristic hi-hats, sharp energetic momentum, monochrome modern tech aesthetic, instrumental only, no vocals"
      },
      "use_cases": [
        "前端框架、CLI 工具、开源库与 AI 编程助手",
        "云部署平台、边缘计算与高性能引擎发布",
        "黑客松展示、GitHub README 宣传视频与技术更新日志"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `vercel-mono` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/vercel-mono.json` 的纯黑白网格、棱镜微光、终端快切与 130 BPM 光速节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "duolingo-launch",
      "name_zh": "多邻国 3D 触感连击",
      "name_en": "Duolingo Tactile Launch",
      "category": "consumer",
      "category_zh": "消费 / 教育 / 游戏化",
      "tagline": "纯白明亮舞台、厚底 3D 按压实体按钮、高饱和多巴胺色卡与弹性连击反馈",
      "tone": "欢快、有弹跳感、让人忍不住想点击、强正反馈与亲和力爆棚",
      "mode": "light",
      "palette": [
        {
          "role": "清爽主背景",
          "name": "Cloud White",
          "hex": "#FFFFFF"
        },
        {
          "role": "活力主绿",
          "name": "Feather Green",
          "hex": "#58CC02"
        },
        {
          "role": "按钮厚底绿",
          "name": "Press Green",
          "hex": "#46A302"
        },
        {
          "role": "天空蓝",
          "name": "Macaw Blue",
          "hex": "#1CB0F6"
        },
        {
          "role": "成就金黄",
          "name": "Bee Gold",
          "hex": "#FFC800"
        },
        {
          "role": "连击珊瑚红",
          "name": "Cardinal Red",
          "hex": "#FF4B4B"
        }
      ],
      "typography": {
        "display": "Nunito / DIN Rounded / PingFang SC Heavy (圆润饱满、友善大字)",
        "body": "Nunito / PingFang SC Medium (#4B4B4B 柔和炭灰)",
        "mono": "圆角等宽数字（`+10 XP`、`7 天连胜` 徽章计数）",
        "hierarchy": "所有卡片和按钮统一大圆角 (16–24px) + 底部 4–6px 实体色块厚度，呈现真实玩具触感"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.42s – 0.65s",
        "stagger": "55ms – 90ms 弹跳连击",
        "signature_moves": [
          "卡片翻转与 3D 实体按钮“按下回弹”微交互（translateY 4px 压缩底边）",
          "`+10 XP` 金色胶囊与彩色纸屑粒子从卡片边缘弹射绽放",
          "五张高饱和彩色闪卡如扇形展开，居中主卡高亮放大"
        ],
        "anti_jank_rules": [
          "3D 按钮厚底用静态 border-bottom 或固定偏移阴影实现，按压只变 transform translateY",
          "彩色纸屑粒子控制在 10–16 个轻量 SVG/div，纯 transform + opacity 抛物线运动",
          "严禁使用模糊阴影扩散动画，确保大面积亮色画面 60fps 丝滑无抖动"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "弹跳开场亮相",
          "time": "0.0s – 3.5s",
          "goal": "明亮纯白舞台中品牌图标与彩色几何粒子弹跳入场，瞬间抓人眼球"
        },
        {
          "act": "Act 2",
          "title": "核心玩法交互",
          "time": "3.5s – 7.5s",
          "goal": "展示真实卡片翻转或答题按压瞬间，按钮下压并触发绿色对勾反馈"
        },
        {
          "act": "Act 3",
          "title": "成就激励爆发",
          "time": "7.5s – 11.5s",
          "goal": "`+10 XP`、进度条瞬间涨满、连胜火焰跳动，传递爽快正反馈"
        },
        {
          "act": "Act 4",
          "title": "多彩扇形卡阵",
          "time": "11.5s – 16.5s",
          "goal": "蓝黄绿红紫五色实体卡片呈扇形齐展，强化丰富内容与趣味体验"
        },
        {
          "act": "Act 5",
          "title": "轻快行动收口",
          "time": "16.5s – 19.5s",
          "goal": "品牌名 + 绿色 3D 立体“立即开始”按钮在欢快尾音中定格"
        }
      ],
      "music": {
        "genre": "Upbeat Pop Pluck / Playful Gamified Indie Electronic",
        "bpm": 124,
        "energy": "轻快跳跃、阳光清脆、自带游戏通关般的愉悦律动与清晰重拍",
        "prompt": "Joyful upbeat gamified app launch music, bouncy bright marimba and ukulele plucks, crisp clapping pop percussion, playful cheerful synth melody, feel-good sunny energy like a beloved learning app commercial, 124 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "背单词/语言学习、K12 教育与习惯养成 App",
        "游戏化消费产品、C 端生活工具与趣味社交应用",
        "小红书、抖音、App Store 预览视频等高点击率投放场景"
      ],
      "demo": {
        "title": "翻翻词卡 · 多邻国活力风实拍样片",
        "subtitle": "1080p 60fps · 3D 触感按钮与扇形闪卡",
        "video": "demos/fanfan-duo-launch-promo.mp4",
        "poster": "demos/fanfan-duo-launch-poster.jpg",
        "duration": "19.5s"
      },
      "order_prompt": "请使用 promo-style-library 的 `duolingo-launch` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/duolingo-launch.json` 的纯白多巴胺色板、3D 实体触感按钮、弹性回弹曲线与 124 BPM 节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线，并产出配乐与多帧验收。"
    },
    {
      "id": "notion-editorial",
      "name_zh": "温润纸感杂志插画",
      "name_en": "Notion Editorial",
      "category": "consumer",
      "category_zh": "消费 / 教育 / 游戏化",
      "tagline": "米白纸张底色、细腻黑白手绘线稿、暖色荧光笔高亮与书页排版呼吸感",
      "tone": "亲切、睿智、人文书卷气、像翻开一本设计考究的独立思想杂志",
      "mode": "light",
      "palette": [
        {
          "role": "温润纸底",
          "name": "Warm Ivory",
          "hex": "#FFFEFC"
        },
        {
          "role": "燕麦浅底",
          "name": "Oat Paper",
          "hex": "#F7F6F3"
        },
        {
          "role": "石墨墨水",
          "name": "Editorial Ink",
          "hex": "#191919"
        },
        {
          "role": "荧光笔暖黄",
          "name": "Marker Yellow",
          "hex": "#FDECC8"
        },
        {
          "role": "书签赤陶红",
          "name": "Terracotta Mark",
          "hex": "#E16259"
        },
        {
          "role": "柔和细线",
          "name": "Paper Rule",
          "hex": "#E3E2DE"
        }
      ],
      "typography": {
        "display": "Georgia / Songti SC / Noto Serif SC Bold (经典人文衬线大标题)",
        "body": "Inter / PingFang SC Regular (1.6 舒适行高，克制阅读节奏)",
        "mono": "SF Mono / ui-monospace (斜杠命令 `/ai` 与块级标签)",
        "hierarchy": "衬线大标题搭配极简线条插画与荧光笔底色块，拒绝重阴影与浮夸渐变"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.25, 1, 0.5, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.52s – 0.72s",
        "stagger": "75ms – 110ms 纸页段落渐次展开",
        "signature_moves": [
          "暖黄荧光笔色块沿文字底部以 scaleX(0 → 1) 自然划出高亮",
          "黑白极简 SVG 线稿插画轻盈描边出现，像落笔成画",
          "文档块如活页纸卡片顺滑拖拽重组，体现模块化自由感"
        ],
        "anti_jank_rules": [
          "荧光笔划过动画用伪元素 scaleX + transform-origin: left，零重排",
          "文档阴影保持扁平 1px 暖灰描边，不堆叠多层模糊阴影",
          "所有文本块切换采用 opacity + 轻微 translateY (12px)"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "空白页落笔",
          "time": "0.0s – 3.5s",
          "goal": "温润米白页面闪动光标，衬线标题落定并用暖黄荧光笔划出关键词"
        },
        {
          "act": "Act 2",
          "title": "斜杠唤起魔法",
          "time": "3.5s – 7.5s",
          "goal": "输入 `/` 唤起模块化组件列表，展示文字、表格与知识块的自由组合"
        },
        {
          "act": "Act 3",
          "title": "协作批注流转",
          "time": "7.5s – 12.0s",
          "goal": "多个极简手绘头像与批注卡片轻快对接，让复杂工作井然有序"
        },
        {
          "act": "Act 4",
          "title": "场景模板画廊",
          "time": "12.0s – 16.5s",
          "goal": "笔记、Wiki、日程与项目看板 4 张温润书页卡片错峰并列"
        },
        {
          "act": "Act 5",
          "title": "人文印章落版",
          "time": "16.5s – 19.5s",
          "goal": "黑白线稿徽标 + 温暖标语在米白纸面上干净定格"
        }
      ],
      "music": {
        "genre": "Warm Indie Acoustic Lo-Fi / Crisp Piano & Brush Drums",
        "bpm": 106,
        "energy": "轻松聪慧、带有一点手工艺温度和咖啡馆灵感的轻节奏",
        "prompt": "Warm editorial indie instrumental, crisp upright felt piano chords, soft acoustic guitar plucks, gentle snappy brush drums, smart cozy creative workspace vibe, bright and inspiring, 106 BPM, no vocals"
      },
      "use_cases": [
        "知识管理、笔记写作、个人效率与 AI 思考工具",
        "创作者经济、播客/内容平台与独立开发产品",
        "强调人文温度与清晰秩序感的工作空间软件"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `notion-editorial` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/notion-editorial.json` 的温润米白纸感、衬线排版、荧光笔划亮与 106 BPM 轻快节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "figma-playful",
      "name_zh": "协作画布矢量游乐场",
      "name_en": "Figma Playful Canvas",
      "category": "consumer",
      "category_zh": "消费 / 教育 / 游戏化",
      "tagline": "点阵画板背景、多色多人协作光标、矢量选中锚点框与明快色块碰撞",
      "tone": "创意迸发、先锋有趣、充满实时共创的鲜活设计能量",
      "mode": "light",
      "palette": [
        {
          "role": "画布浅底",
          "name": "Canvas Grid",
          "hex": "#F5F5F5"
        },
        {
          "role": "矢量蓝选中框",
          "name": "Selection Blue",
          "hex": "#0D99FF"
        },
        {
          "role": "电光紫",
          "name": "Vector Violet",
          "hex": "#9747FF"
        },
        {
          "role": "鲜橙活力",
          "name": "Studio Orange",
          "hex": "#FF7262"
        },
        {
          "role": "荧光草绿",
          "name": "Mint Lime",
          "hex": "#0ACF83"
        },
        {
          "role": "深黑油墨",
          "name": "Canvas Ink",
          "hex": "#1E1E1E"
        }
      ],
      "typography": {
        "display": "Plus Jakarta Sans / Inter / PingFang SC Heavy (几何现代、强张力)",
        "body": "Inter / PingFang SC Medium (紧凑利落)",
        "mono": "SF Mono (画布尺寸标签 `1920 × 1080` 与间距标注 `24px`)",
        "hierarchy": "大标题直接放在蓝色矢量选中框与 4 个白色锚点之中，天然带有设计师暗号"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1.25, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.45s – 0.65s",
        "stagger": "50ms – 80ms 多光标并发协作",
        "signature_moves": [
          "3 个不同颜色的实名协作光标沿平滑贝塞尔路径游走并框选元素",
          "蓝色选中框带 4 个角锚点瞬时吸附包裹标题与组件卡片",
          "红紫绿蓝高饱和贴纸与矢量形状弹性缩放落入画布"
        ],
        "anti_jank_rules": [
          "点阵画布背景用单层静态 CSS radial-gradient 平铺，绝不生成海量点状 DOM",
          "多人光标仅做 translate3d 轨迹位移，保持 60fps 丝滑无锯齿",
          "框选缩放动画使用 transform scale，禁止动画 width/height 导致抖动"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "画布框选入场",
          "time": "0.0s – 3.5s",
          "goal": "协作光标拖出蓝色选中框，产品主标题在锚点吸附声中跳出"
        },
        {
          "act": "Act 2",
          "title": "多光标实时共创",
          "time": "3.5s – 7.5s",
          "goal": "三色光标同时调整组件配色、字号与布局，展示实时协同爽感"
        },
        {
          "act": "Act 3",
          "title": "组件变体切换",
          "time": "7.5s – 11.5s",
          "goal": "一个核心组件连续切换多套主题与状态，展现极强延展性"
        },
        {
          "act": "Act 4",
          "title": "创意贴纸大集结",
          "time": "11.5s – 16.0s",
          "goal": "多色功能模块卡片在无限画布上错落拼合，高能量收束卖点"
        },
        {
          "act": "Act 5",
          "title": "锚点定格收尾",
          "time": "16.0s – 19.0s",
          "goal": "光标齐聚点击“发布”按钮，品牌 Logo 与链接欢快定格"
        }
      ],
      "music": {
        "genre": "Funky Nu-Disco Synth / Playful Creative Electronic",
        "bpm": 120,
        "energy": "律动时髦、跳脱灵动、充满年轻设计工作室的创意火花",
        "prompt": "Playful funky modern design studio commercial track, bouncy nu-disco bassline, crisp synth chords, snappy handclaps, vibrant creative collaboration energy, stylish and upbeat, 120 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "设计工具、白板协同、创意生成与 AI 多模态工作台",
        "社区共创产品、年轻化 SaaS 与创意活动宣传",
        "强调“多人实时协作”与“灵感自由组装”的产品"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `figma-playful` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/figma-playful.json` 的点阵画布、多人协作光标、蓝色锚点选中框与 120 BPM 创意律动制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "muji-tactile",
      "name_zh": "留白织物呼吸美学",
      "name_en": "MUJI Tactile Quiet",
      "category": "lifestyle",
      "category_zh": "时尚 / 美学 / 生活方式",
      "tagline": "亚麻原色大留白、极细克制排版、自然织物肌理感与缓慢深呼吸转场",
      "tone": "松弛、诚实、去装饰化、回归器物与日常本身的安静力量",
      "mode": "light",
      "palette": [
        {
          "role": "原色棉麻底",
          "name": "Raw Linen",
          "hex": "#F4F1EA"
        },
        {
          "role": "暖白纸卡",
          "name": "Unbleached Paper",
          "hex": "#FAF8F4"
        },
        {
          "role": "赭红印记",
          "name": "MUJI Crimson",
          "hex": "#7F0019"
        },
        {
          "role": "炭墨正文",
          "name": "Sumi Charcoal",
          "hex": "#2B2927"
        },
        {
          "role": "陶土浅棕",
          "name": "Warm Clay",
          "hex": "#A69B8D"
        },
        {
          "role": "极细分割线",
          "name": "Thread Line",
          "hex": "#DDD7CC"
        }
      ],
      "typography": {
        "display": "Hiragino Kaku Gothic / PingFang SC Light – Regular (克制舒展，字距 +0.06em)",
        "body": "PingFang SC Light / Noto Sans SC Light (宽松行高 1.8，大面积留白)",
        "mono": "极简细体数字（克重、材质比例、温度刻度）",
        "hierarchy": "留白占比超过 60%，单屏最多 1 句短句 + 1 处材质或产品视觉焦点"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.25, 0.8, 0.25, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 0.6, 1)",
        "duration_range": "0.70s – 0.95s",
        "stagger": "120ms – 160ms 从容呼吸节奏",
        "signature_moves": [
          "极缓的 1.04 → 1.00 画面微推拉，模拟自然光影下的静物摄影",
          "文字以柔和透明度 + 极微位移 (8px) 悄然浮现，毫无侵略性",
          "细如棉线的 1px 分割线缓缓舒展，划出留白画幅"
        ],
        "anti_jank_rules": [
          "纸纹/织物微粒感用极轻量静态 SVG 噪声或固定渐变层，严禁逐帧滤镜计算",
          "所有缓动采用无过冲的柔和曲线，绝不出现弹性抖动",
          "大面积纯色切换只使用干净 cross-fade opacity"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "留白初见",
          "time": "0.0s – 4.0s",
          "goal": "原色棉麻底上仅一行舒展短句与极小红点印记，迅速让观众安静下来"
        },
        {
          "act": "Act 2",
          "title": "材质与细节特写",
          "time": "4.0s – 8.5s",
          "goal": "聚焦一个日常切面或极简产品细节，配以真实诚恳的三字特征"
        },
        {
          "act": "Act 3",
          "title": "秩序与克制",
          "time": "8.5s – 12.5s",
          "goal": "三列极细线框呈现核心体验，没有多余修饰，只有恰到好处"
        },
        {
          "act": "Act 4",
          "title": "融入生活场景",
          "time": "12.5s – 16.5s",
          "goal": "温和卡片节奏展示晨间、工作、休憩中的自然陪伴感"
        },
        {
          "act": "Act 5",
          "title": "印记静默收尾",
          "time": "16.5s – 20.0s",
          "goal": "赭红极简印记 + 品牌名在大留白中安静停留"
        }
      ],
      "music": {
        "genre": "Japanese Minimalist Acoustic / Soft Piano & Marimba",
        "bpm": 88,
        "energy": "清澈、克制、充满空气感与自然木质温润音色",
        "prompt": "Minimalist Japanese lifestyle commercial music, gentle acoustic felt piano, delicate wooden marimba notes, warm airy room ambience, peaceful unhurried rhythm, pure natural simplicity, 88 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "家居生活、极简服饰、织物服装设计与工业美学品牌",
        "冥想助眠、极简日历、阅读与慢生活数字产品",
        "追求去油腻、高级松弛感与自然质感的产品发布"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `muji-tactile` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/muji-tactile.json` 的原色棉麻留白、赭红极简印记、舒缓呼吸缓动与 88 BPM 节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "aesop-minimal",
      "name_zh": "克制出版物植物志",
      "name_en": "Aesop Literary Minimal",
      "category": "lifestyle",
      "category_zh": "时尚 / 美学 / 生活方式",
      "tagline": "暖砂羊皮纸色调、古典衬线典籍排版、琥珀棕墨感与美术馆策展叙事",
      "tone": "沉静、智性、雕塑般的建筑比例、散发高级沙龙与独立出版物气质",
      "mode": "light",
      "palette": [
        {
          "role": "暖砂底纸",
          "name": "Alabaster Sand",
          "hex": "#FFFEF2"
        },
        {
          "role": "石膏次级面",
          "name": "Warm Limestone",
          "hex": "#EFECE1"
        },
        {
          "role": "深焙炭黑",
          "name": "Espresso Ink",
          "hex": "#252525"
        },
        {
          "role": "琥珀药瓶棕",
          "name": "Amber Apothecary",
          "hex": "#7D5A3C"
        },
        {
          "role": "鼠尾草橄榄",
          "name": "Botanical Olive",
          "hex": "#5C6350"
        },
        {
          "role": "古典书线",
          "name": "Folio Rule",
          "hex": "#C8C1B2"
        }
      ],
      "typography": {
        "display": "Baskerville / Georgia / Songti SC Regular (古典衬线，优雅克制，绝不加粗过度)",
        "body": "Helvetica Neue / PingFang SC Regular (与衬线标题形成经典欧陆出版物混排)",
        "mono": "极小字号罗马体索引编号（如 Vol. IV · No. 02，仅作书页眉脚点缀）",
        "hierarchy": "严格遵守黄金分割与非对称建筑分栏，左栏大留白书名，右栏精炼注脚"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.68s – 0.90s",
        "stagger": "110ms – 150ms 策展展板式入场",
        "signature_moves": [
          "遮罩揭示（clip-path 或外层 overflow:hidden 内移）让衬线大字如铅字印出",
          "建筑比例竖线与横线精准交错展开，界定杂志版心",
          "琥珀色与石膏色大色块缓慢切换，营造美术馆移步换景的沉浸感"
        ],
        "anti_jank_rules": [
          "文字揭示采用 overflow:hidden 容器内的 translateY(100% → 0)，零重排且 60fps 丝滑",
          "严禁使用霓虹发光、弹窗跳动或廉价粒子，保持出版物纯净质感",
          "配色严格克制在 4 色以内，依靠排版比例与明暗层次制胜"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "扉页序言",
          "time": "0.0s – 4.0s",
          "goal": "暖砂纸面上浮现古典衬线标题与克制副标，宛如一本精装画册开启"
        },
        {
          "act": "Act 2",
          "title": "配方与成分哲学",
          "time": "4.0s – 8.5s",
          "goal": "非对称左右建筑分栏，呈现核心工艺、原料或底层理念"
        },
        {
          "act": "Act 3",
          "title": "琥珀暗场转折",
          "time": "8.5s – 13.0s",
          "goal": "切入深焙炭黑与琥珀暖棕画面，强化产品标志性视觉符号与厚重感"
        },
        {
          "act": "Act 4",
          "title": "三联策展陈列",
          "time": "13.0s – 17.0s",
          "goal": "三格纤细线框如画廊展签般呈现关键特性与体验细节"
        },
        {
          "act": "Act 5",
          "title": "典雅书签落版",
          "time": "17.0s – 20.0s",
          "goal": "回到暖砂底纸，品牌名与城市/年份/网址以极佳字距从容落幕"
        }
      ],
      "music": {
        "genre": "Modern Chamber Minimalism / Cello & Warm Ambient Piano",
        "bpm": 84,
        "energy": "深沉、温润、知性优雅，带有一丝欧陆艺术电影配乐气质",
        "prompt": "Refined luxury literary brand film music, warm resonant cello notes, minimalist grand piano harmonies, subtle vinyl room warmth, architectural calm and intellectual elegance, slow 84 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "香氛护肤、高定时尚、精品咖啡茶饮与精品酒店",
        "独立出版物、建筑室内设计、策展与高客单美学品牌",
        "追求知性高级感与独特品牌调性的形象片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `aesop-minimal` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/aesop-minimal.json` 的暖砂纸底、古典衬线、琥珀炭黑转场与 84 BPM 室内乐节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "airbnb-warm",
      "name_zh": "温暖卡片生活故事",
      "name_en": "Airbnb Warm Stories",
      "category": "lifestyle",
      "category_zh": "时尚 / 美学 / 生活方式",
      "tagline": "洁净暖白画布、圆润轻浮卡片、活力珊瑚粉红点睛与真挚人情味叙事",
      "tone": "温暖、开放、包容、富有生活向往感与即刻出发的轻盈愉悦",
      "mode": "light",
      "palette": [
        {
          "role": "晴朗白底",
          "name": "Daylight White",
          "hex": "#FFFFFF"
        },
        {
          "role": "暖雾背景",
          "name": "Warm Mist",
          "hex": "#F7F7F7"
        },
        {
          "role": "品牌珊瑚红",
          "name": "Rausch Coral",
          "hex": "#FF385C"
        },
        {
          "role": "深炭主字",
          "name": "Hof Charcoal",
          "hex": "#222222"
        },
        {
          "role": "柔和灰字",
          "name": "Foggy Gray",
          "hex": "#717171"
        },
        {
          "role": "暖阳杏色",
          "name": "Sunlit Peach",
          "hex": "#FFF0F2"
        }
      ],
      "typography": {
        "display": "Circular / Plus Jakarta Sans / PingFang SC Semibold (圆润现代、温和有力)",
        "body": "Inter / PingFang SC Regular (#717171 柔和易读)",
        "mono": "简洁清晰评分与标签字体（`★ 4.98`、地点与时间胶囊）",
        "hierarchy": "圆角大卡片 (20–24px) 搭配真实感评分徽章与温暖标题，强调“人”与“体验”"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.55s – 0.72s",
        "stagger": "70ms – 100ms 故事卡片依次铺开",
        "signature_moves": [
          "多张圆角故事卡片轻度倾角扇入，随后平滑扶正聚焦主卡",
          "珊瑚红心形收藏按钮或定位图钉轻巧弹跳点亮",
          "胶囊搜索条平滑展开，串联目的地、时间与体验标签"
        ],
        "anti_jank_rules": [
          "卡片轻投影采用固定静态 box-shadow，禁止悬停/运动过程中重绘模糊半径",
          "多卡层叠排布仅使用 transform (translate3d + rotate + scale)",
          "温暖色块装饰用轻量圆角层与低饱和渐层，保持画面清透无卡顿"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "温暖提问开场",
          "time": "0.0s – 3.5s",
          "goal": "温暖白底浮现一句走心生活提问，配以珊瑚红点睛胶囊"
        },
        {
          "act": "Act 2",
          "title": "发现美好瞬间",
          "time": "3.5s – 7.5s",
          "goal": "简洁搜索/筛选胶囊展开，瞬时呈现精准匹配的高颜值体验卡"
        },
        {
          "act": "Act 3",
          "title": "信任与口碑细节",
          "time": "7.5s – 12.0s",
          "goal": "放大主卡片展示高分评价、暖心细节标签与一键收藏微动画"
        },
        {
          "act": "Act 4",
          "title": "生活群像卡墙",
          "time": "12.0s – 16.5s",
          "goal": "4–6 张不同生活场景的圆角卡片柔和错峰呈现，传递丰富归属感"
        },
        {
          "act": "Act 5",
          "title": "即刻出发落版",
          "time": "16.5s – 19.5s",
          "goal": "珊瑚红品牌徽标 + 温暖行动号召在阳光氛围中清晰定格"
        }
      ],
      "music": {
        "genre": "Warm Indie Pop / Acoustic Guitar & Bright Synth",
        "bpm": 112,
        "energy": "晴朗轻快、带有人情味与旅途自由感，旋律舒展有记忆点",
        "prompt": "Warm sunlit indie pop lifestyle commercial music, bright acoustic strumming guitar, soft snappy percussion, joyful uplifting warm synth melody, welcoming human travel storytelling feel, 112 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "文旅出行、本地生活、社交社区与预约平台",
        "C 端情感化消费 App、会员服务与城市探索产品",
        "需要打破冷冰冰科技感、强调人情味与向往感的产品宣传"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `airbnb-warm` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/airbnb-warm.json` 的晴朗白底、珊瑚红点睛、圆润故事卡片与 112 BPM 温暖节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "nike-kinetic",
      "name_zh": "高反差大字强鼓点",
      "name_en": "Nike Kinetic Impact",
      "category": "kinetic",
      "category_zh": "潮流 / 强节奏广告",
      "tagline": "满屏挤压粗体大字、黑白荧光绿极强反差、逐拍卡点硬切与肾上腺素冲击",
      "tone": "凌厉、热血、毫不妥协、1 秒抓住注意力的超级碗级视觉冲击力",
      "mode": "dark",
      "palette": [
        {
          "role": "极黑重锤底",
          "name": "Stadium Black",
          "hex": "#0A0A0A"
        },
        {
          "role": "刺眼纯白",
          "name": "Flash White",
          "hex": "#FFFFFF"
        },
        {
          "role": "荧光脉冲黄绿",
          "name": "Volt Neon",
          "hex": "#CEFF00"
        },
        {
          "role": "警示炽橙",
          "name": "Hyper Crimson",
          "hex": "#FF3B00"
        },
        {
          "role": "水泥深灰",
          "name": "Concrete Gray",
          "hex": "#1F1F1F"
        },
        {
          "role": "钢灰副字",
          "name": "Steel Ash",
          "hex": "#7A7A7A"
        }
      ],
      "typography": {
        "display": "Impact / Anton / Condensed Heavy / PingFang SC Heavy (极粗紧缩大字，撑满 85% 画面宽度)",
        "body": "Inter Bold / PingFang SC Semibold (全大写短词，单屏不超过 6 个字)",
        "mono": "极粗斜体倒计时数字与配速/性能爆发数值",
        "hierarchy": "文字本身就是画面主角：超大实心字与空心描边字叠层对冲，配合强烈斜切速度线"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.12, 0.98, 0.24, 1)",
        "easing_exit": "cubic-bezier(0.85, 0, 1, 1)",
        "duration_range": "0.18s – 0.36s",
        "stagger": "严格锁定鼓点半拍/整拍切镜（0.22s / 0.44s）",
        "signature_moves": [
          "全屏大字随强鼓点硬切反转（黑底白字 ↔ 荧光绿底黑字）",
          "多行斜体文字高速反向跑马灯错位滑过，制造极强速度张力",
          "核心数字从 scale(1.35) 狠狠砸入 scale(1.00) 并瞬间定格"
        ],
        "anti_jank_rules": [
          "强节奏卡点切屏全部采用硬切或极短 transform 冲击，严禁加 CSS blur 拖影",
          "跑马灯滚动严格用 GPU translate3d，宽度预计算避免 reflow",
          "每一拍只放 1 个视觉爆点，避免多元素同时乱飞导致眼花与掉帧"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "重鼓点单词连击",
          "time": "0.0s – 3.5s",
          "goal": "连续 4 个强动词随底鼓全屏闪切，黑白与荧光绿反差瞬间点燃情绪"
        },
        {
          "act": "Act 2",
          "title": "速度跑马灯爆发",
          "time": "3.5s – 7.5s",
          "goal": "斜切粗体标语反向飞掠，中间砸出产品核心性能突破大数字"
        },
        {
          "act": "Act 3",
          "title": "三大卖点卡点三连",
          "time": "7.5s – 12.0s",
          "goal": "每 1.5 秒一个硬切特写屏，大字 + 高反差图形直击三个最强差异点"
        },
        {
          "act": "Act 4",
          "title": "高潮连切收拢",
          "time": "12.0s – 16.0s",
          "goal": "0.4 秒高频节拍切换关键画面与标语，将紧张感和爽感推到顶点"
        },
        {
          "act": "Act 5",
          "title": "一声重锤落版",
          "time": "16.0s – 19.0s",
          "goal": "骤然归于纯黑，荧光绿品牌标志与极短口号在最后一记重鼓中狠狠定格"
        }
      ],
      "music": {
        "genre": "High-Energy Percussive Hip-Hop / Trap Stomp Sport Commercial",
        "bpm": 136,
        "energy": "重底鼓、军鼓连打、干净利落的强律动节拍与高潮停顿，天生适合卡点大字",
        "prompt": "High impact athletic brand commercial beat, heavy punchy stomping kicks, crisp snare rolls, sharp energetic bass drops, relentless kinetic forward drive, dramatic stop-and-hit finale, 136 BPM, instrumental only, no vocals"
      },
      "use_cases": [
        "运动潮流、潮玩服饰、电竞外设与能量消费品",
        "强情绪发布预告、短视频前 3 秒强钩子投放与活动预热",
        "追求极强记忆点与卡点爽感的年轻化品牌宣传片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `nike-kinetic` 风格，为我的产品【产品名称】制作一条 20 秒 1080p 60fps 宣传片。核心卖点是：【卖点1】、【卖点2】、【卖点3】，落版标语为【一句话 Slogan】。请按 `styles/nike-kinetic.json` 的极黑荧光绿高反差、满屏粗体动效大字与 136 BPM 强鼓点卡点节奏制作，严格遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "hermes-atelier",
      "name_zh": "爱马仕手工工坊奢华",
      "name_en": "Hermès Atelier",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "橙色丝带穿过象牙白画幅，镜头沿鞍革针脚缓慢起伏",
      "tone": "温暖、细致，保留手工收线时的停顿",
      "mode": "light",
      "palette": [
        {
          "role": "丝带橙",
          "name": "Atelier Orange",
          "hex": "#F37021"
        },
        {
          "role": "暖象牙丝绸白",
          "name": "Silk Ivory",
          "hex": "#FAF6F0"
        },
        {
          "role": "深鞍革棕",
          "name": "Saddle Brown",
          "hex": "#2C1E16"
        },
        {
          "role": "丝带背光",
          "name": "Burnt Orange",
          "hex": "#A43D10"
        },
        {
          "role": "缝线金",
          "name": "Flax Thread",
          "hex": "#E7BD86"
        },
        {
          "role": "高光",
          "name": "Apricot",
          "hex": "#FFAA60"
        }
      ],
      "typography": {
        "display": "Baskerville / Georgia / Songti SC Regular",
        "body": "Optima / PingFang SC Light",
        "mono": "Menlo Regular 标注工序编号",
        "hierarchy": "衬线标题居中，细小工序名置于下沿，丝带绕开字面"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.33, 0, 0.2, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.72s – 0.90s",
        "stagger": "120ms – 150ms",
        "signature_moves": [
          "丝带正反面交叠形成回环",
          "每两小节将皮纹从 100% 缓推至 103%",
          "针脚末端与落版基线相接"
        ],
        "anti_jank_rules": [
          "丝带预绘为带明暗渐变的路径，整组平移",
          "皮纹使用足够分辨率的静态贴图，禁用动态噪点",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "开盒",
          "time": "0.00s – 3.33s",
          "goal": "从橙色盒角沿丝带滑入，在象牙白衬纸上显出系列名"
        },
        {
          "act": "Act 2",
          "title": "选皮",
          "time": "3.33s – 6.67s",
          "goal": "斜光擦过两张皮样，停在选中皮革的毛孔上"
        },
        {
          "act": "Act 3",
          "title": "双针",
          "time": "6.67s – 13.33s",
          "goal": "微距跟随两根蜡线交错，第二小节随收紧动作露出完整缝线"
        },
        {
          "act": "Act 4",
          "title": "成形",
          "time": "13.33s – 16.67s",
          "goal": "沿缝线匹配切至成品提手，缓慢拉远交代轮廓"
        },
        {
          "act": "Act 5",
          "title": "封缄",
          "time": "16.67s – 20.00s",
          "goal": "丝带从边缘卷回，中央留下鞍棕色衬线签名与预约入口"
        }
      ],
      "music": {
        "genre": "Chamber Folk / Harp & Viola",
        "bpm": 72,
        "energy": "从独奏到弦乐齐入，最后只留一声拨弦",
        "prompt": "20-second instrumental in 4/4 at 72 BPM, 6 bars. Open with a dry harp harmonic. Add a brushed leather pulse in bar 2, warm arco viola in bars 3–4, then a gentle lift and a single plucked resolution in bar 6. No vocals."
      },
      "use_cases": [
        "手工皮具与马具",
        "丝巾、礼盒与节庆包装",
        "工坊纪实与定制服务"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `hermes-atelier` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/hermes-atelier.json` 的五幕分镜表现橙色丝带穿过象牙白画幅，镜头沿鞍革针脚缓慢起伏。用 Google Flow Music 生成 72 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "chanel-monochrome",
      "name_zh": "香奈儿黑白高定",
      "name_en": "Chanel Monochrome",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "黑白剪影与大字距标题交替显影，一根香槟金线勾出裁片",
      "tone": "冷静、精确，带有黑白胶片的柔和明暗过渡",
      "mode": "dark",
      "palette": [
        {
          "role": "高定纯黑",
          "name": "Couture Black",
          "hex": "#0B0B0B"
        },
        {
          "role": "象牙白",
          "name": "Ivory White",
          "hex": "#FFFFFF"
        },
        {
          "role": "香槟金",
          "name": "Champagne Gold",
          "hex": "#C9A96E"
        },
        {
          "role": "银盐灰",
          "name": "Silver Gelatin",
          "hex": "#BBBAB8"
        },
        {
          "role": "暗部炭灰",
          "name": "Charcoal",
          "hex": "#242424"
        },
        {
          "role": "珍珠灰",
          "name": "Pearl",
          "hex": "#ECEBE8"
        }
      ],
      "typography": {
        "display": "Helvetica Neue / Arial Medium 大写，字距 0.28em",
        "body": "PingFang SC / Helvetica Neue Light",
        "mono": "Menlo Light 标注镜号",
        "hierarchy": "白色标题沿金框中轴排布，季节与场次缩至标题的四分之一"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.42, 0, 0.58, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.65s – 0.85s",
        "stagger": "100ms – 140ms",
        "signature_moves": [
          "黑白画幅交叉溶解",
          "金线从中心向两端伸展",
          "珍珠高光与字标依次显影"
        ],
        "anti_jank_rules": [
          "银盐颗粒预烘焙为静态纹理",
          "金线固定为 1px，仅沿长度方向缩放",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "暗房",
          "time": "0.00s – 2.86s",
          "goal": "从黑场渐显一粒珍珠与系列首字"
        },
        {
          "act": "Act 2",
          "title": "裁片",
          "time": "2.86s – 8.57s",
          "goal": "侧光扫过黑色粗花呢，白色翻领从暗部浮现"
        },
        {
          "act": "Act 3",
          "title": "镜像",
          "time": "8.57s – 14.29s",
          "goal": "模特转身时以肩线为轴换至白底黑剪影，再停一拍"
        },
        {
          "act": "Act 4",
          "title": "镶边",
          "time": "14.29s – 17.14s",
          "goal": "沿衣领切到金属纽扣，极细金线延展为画框"
        },
        {
          "act": "Act 5",
          "title": "谢幕",
          "time": "17.14s – 20.00s",
          "goal": "熄去轮廓光，让白色大字距标题停留在黑场"
        }
      ],
      "music": {
        "genre": "Noir Jazz / Felt Piano",
        "bpm": 84,
        "energy": "克制的低音与短促琴键形成明暗反差",
        "prompt": "20-second instrumental in 4/4 at 84 BPM, 7 bars. Start with isolated felt piano. Bow a low double bass through bars 2–3. Introduce brushed snare and a descending piano figure in bars 4–5. A muted cymbal glint leads to a final minor ninth chord. No vocals."
      },
      "use_cases": [
        "黑白高定秀场",
        "珠宝、珍珠与腕表",
        "香水瓶身与美妆形象片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `chanel-monochrome` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/chanel-monochrome.json` 的五幕分镜表现黑白剪影与大字距标题交替显影，一根香槟金线勾出裁片。用 Google Flow Music 生成 84 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "bottega-craft",
      "name_zh": "BV 静奢编织工艺",
      "name_en": "Bottega Veneta Craft",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "翠绿皮条斜向交织，镜头从单个压纹退到完整的 Intrecciato 纹样",
      "tone": "安静、厚实，靠编织密度与侧光传达触感",
      "mode": "dark",
      "palette": [
        {
          "role": "标志翠绿",
          "name": "Parakeet Green",
          "hex": "#006B3C"
        },
        {
          "role": "深缝",
          "name": "Pine Shadow",
          "hex": "#00331F"
        },
        {
          "role": "皮面高光",
          "name": "Leaf Glaze",
          "hex": "#229061"
        },
        {
          "role": "织带暗面",
          "name": "Forest",
          "hex": "#004F30"
        },
        {
          "role": "标签底",
          "name": "Unbleached Linen",
          "hex": "#F3EEDF"
        },
        {
          "role": "墨绿字",
          "name": "Green Ink",
          "hex": "#112D23"
        }
      ],
      "typography": {
        "display": "Optima / Helvetica Neue Regular",
        "body": "PingFang SC / Arial Regular",
        "mono": "Menlo 标注经纬密度与样号",
        "hierarchy": "左下角只排一行小号品名，主画面留给经纬交点"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.25, 0.1, 0.25, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.60s – 0.75s",
        "stagger": "90ms – 110ms",
        "signature_moves": [
          "两束皮条沿正负 45 度合拢",
          "高光缓慢横过交点",
          "从微距纹样匹配切到整件轮廓"
        ],
        "anti_jank_rules": [
          "以一个可平铺的 SVG 单元表现上下穿插",
          "整片织物统一移动，避免逐格生成动画层",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "单元",
          "time": "0.00s – 2.50s",
          "goal": "一条翠绿皮带横穿暗场，边缘露出细小切面"
        },
        {
          "act": "Act 2",
          "title": "交错",
          "time": "2.50s – 7.50s",
          "goal": "第二组斜带插入，停在一上一下两个交点"
        },
        {
          "act": "Act 3",
          "title": "重复",
          "time": "7.50s – 12.50s",
          "goal": "后拉至满幅编织面，斜光显出压边与厚度"
        },
        {
          "act": "Act 4",
          "title": "转角",
          "time": "12.50s – 17.50s",
          "goal": "沿纹样绕过包角或针织肩线，展示图案如何连续转折"
        },
        {
          "act": "Act 5",
          "title": "样签",
          "time": "17.50s – 20.00s",
          "goal": "纹样退至一侧，亚麻白样签落下品名与工艺编号"
        }
      ],
      "music": {
        "genre": "Organic Minimal / Marimba",
        "bpm": 96,
        "energy": "两组木质短音交错，重拍柔和",
        "prompt": "20-second instrumental in 4/4 at 96 BPM, 8 bars. Interlock muted marimba and thumb piano on alternating eighth notes. Bring in a soft wood knock at bar 2, a rounded bass ostinato at bar 4 and quiet string harmonics at bar 6. Strip back to one dry tap in bar 8. No vocals."
      },
      "use_cases": [
        "针织、提花与织物打样",
        "编织包袋与皮具工艺",
        "手工艺品、家居织物与材质展"
      ],
      "demo": {
        "featured": true,
        "featured_duplicate": true,
        "badge": "v2.0.0 旗舰电影大片",
        "title": "云织 CloudWeave 3033 · 60 秒电影院级品牌大片",
        "subtitle": "1080p 60fps · 四层多媒材混合（胶片历史蒙太奇 + AI 透明分层 + 原生排版 + Lyria 3.5 & 物理音效）",
        "video": "demos/yunzhi-60s-cinema-film.mp4",
        "poster": "demos/yunzhi-60s-cinema-poster.jpg",
        "duration": "60.0s",
        "button_label": "查看 BV 静奢编织 配方"
      },
      "order_prompt": "请使用 promo-style-library 的 `bottega-craft` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/bottega-craft.json` 的五幕分镜表现翠绿皮条斜向交织，镜头从单个压纹退到完整的 Intrecciato 纹样。用 Google Flow Music 生成 96 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "lululemon-motion",
      "name_zh": "轻盈律动运动美学",
      "name_en": "Lululemon Motion",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "柔雾燕麦白映出面料曲线，红色细线跟随呼吸伸展回弹",
      "tone": "轻盈、贴身，节奏从舒展过渡到连续步频",
      "mode": "light",
      "palette": [
        {
          "role": "柔雾燕麦白",
          "name": "Oat Mist",
          "hex": "#F6F2EB"
        },
        {
          "role": "活力红",
          "name": "Active Red",
          "hex": "#D31334"
        },
        {
          "role": "肌肤暖粉",
          "name": "Blush",
          "hex": "#EEC8BD"
        },
        {
          "role": "面料暗面",
          "name": "Clay Rose",
          "hex": "#B77770"
        },
        {
          "role": "文字炭灰",
          "name": "Graphite",
          "hex": "#312D2C"
        },
        {
          "role": "柔光",
          "name": "Shell",
          "hex": "#FFFCF8"
        }
      ],
      "typography": {
        "display": "Avenir Next / Arial Medium",
        "body": "PingFang SC / Helvetica Neue Regular",
        "mono": "Menlo Light 标记动作拍数",
        "hierarchy": "圆润小写标题偏左，动词沿动作方向留出一半画幅"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1.18, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.55s – 0.72s",
        "stagger": "65ms – 90ms",
        "signature_moves": [
          "流线沿脊背延伸",
          "面料轻拉至 104% 后回弹",
          "落脚时跟拍镜头缓慢降速"
        ],
        "anti_jank_rules": [
          "仅弹性缩放面料层，人物保持原比例",
          "曲线合并为静态矢量组，不逐帧计算控制点",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "吸气",
          "time": "0.00s – 4.44s",
          "goal": "从燕麦白织物的起伏切到肩胛抬起，浮现一个动词"
        },
        {
          "act": "Act 2",
          "title": "延伸",
          "time": "4.44s – 8.89s",
          "goal": "侧拍手臂舒展，红线贴合袖口并向画外延长"
        },
        {
          "act": "Act 3",
          "title": "转体",
          "time": "8.89s – 13.33s",
          "goal": "腰侧接缝成为转场轴，近景交代布料贴肤与伸缩"
        },
        {
          "act": "Act 4",
          "title": "迈步",
          "time": "13.33s – 17.78s",
          "goal": "连续两个落脚重拍匹配室内瑜伽垫与户外跑道"
        },
        {
          "act": "Act 5",
          "title": "呼气",
          "time": "17.78s – 20.00s",
          "goal": "曲线收回成短下划线，产品名与试穿入口安静落下"
        }
      ],
      "music": {
        "genre": "Airy Electronica / Soft Breaks",
        "bpm": 108,
        "energy": "由长气息过渡到轻快步频，收尾留白",
        "prompt": "20-second instrumental in 4/4 at 108 BPM, 9 bars. Let an airy synth swell over two bars. Add soft heel taps in bar 3 and elastic sub bass in bar 5. Open into a brushed breakbeat for bars 7–8, then release into a clean pad in bar 9. No vocals."
      },
      "use_cases": [
        "瑜伽服、跑步与普拉提系列",
        "亲肤弹力面料与无缝内衣",
        "运动生活方式短片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `lululemon-motion` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/lululemon-motion.json` 的五幕分镜表现柔雾燕麦白映出面料曲线，红色细线跟随呼吸伸展回弹。用 Google Flow Music 生成 108 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "uniqlo-lifewear",
      "name_zh": "极简功能服适人生",
      "name_en": "UNIQLO LifeWear",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "瑞士网格承托超大功能标语，红白模块随节拍逐格翻页",
      "tone": "清晰、明快，以通勤和日常穿搭展示功能",
      "mode": "light",
      "palette": [
        {
          "role": "品牌红",
          "name": "LifeWear Red",
          "hex": "#E60012"
        },
        {
          "role": "纯白",
          "name": "Pure White",
          "hex": "#FFFFFF"
        },
        {
          "role": "标题黑",
          "name": "Type Black",
          "hex": "#161616"
        },
        {
          "role": "浅灰模块",
          "name": "Cloud",
          "hex": "#F1F1EF"
        },
        {
          "role": "网格灰",
          "name": "Grid",
          "hex": "#DADAD8"
        },
        {
          "role": "次级文字",
          "name": "Slate",
          "hex": "#555555"
        }
      ],
      "typography": {
        "display": "Helvetica Neue / Arial Bold，中文 PingFang SC Semibold",
        "body": "Helvetica Neue / PingFang SC Regular",
        "mono": "Menlo Medium 标注款号与尺码",
        "hierarchy": "十二列瑞士网格，功能短句占八列，材质样本占四列"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.2, 0.75, 0.25, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.35s – 0.50s",
        "stagger": "50ms – 75ms",
        "signature_moves": [
          "红白方块沿共享边翻页",
          "大字在固定格内上推",
          "同机位换色展示一衣多搭"
        ],
        "anti_jank_rules": [
          "预设网格尺寸并固定翻页轴心",
          "翻页仅旋转色块，文字单独淡入以免镜像",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "一句话",
          "time": "0.00s – 4.00s",
          "goal": "白底上打出一个功能词，红块沿左侧基线落位"
        },
        {
          "act": "Act 2",
          "title": "拆面料",
          "time": "4.00s – 8.00s",
          "goal": "左右分格同步展示纤维近景与成衣，标注已确认的材质"
        },
        {
          "act": "Act 3",
          "title": "进日常",
          "time": "8.00s – 12.00s",
          "goal": "红块翻开，通勤者从街角走进办公室"
        },
        {
          "act": "Act 4",
          "title": "换配色",
          "time": "12.00s – 16.00s",
          "goal": "人物姿势固定，每两拍替换一组搭配，末拍汇成四格"
        },
        {
          "act": "Act 5",
          "title": "选款",
          "time": "16.00s – 20.00s",
          "goal": "网格合回白底，左侧留款名，右下红块提示查看系列"
        }
      ],
      "music": {
        "genre": "Minimal Pop / Percussive Keys",
        "bpm": 120,
        "energy": "每两小节换一个信息点，收尾干净",
        "prompt": "20-second instrumental in 4/4 at 120 BPM, 10 bars. Use a crisp rim click and a bright two-note electric piano hook. Add a dry kick in bar 3, clean muted guitar in bar 5 and alternating claps in bar 7. Repeat the opening hook in bars 9–10 with a hard stop. No vocals."
      },
      "use_cases": [
        "基础款与功能服装上新",
        "通勤穿搭、面料科技说明",
        "多色 SKU 与电商系列页"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `uniqlo-lifewear` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/uniqlo-lifewear.json` 的五幕分镜表现瑞士网格承托超大功能标语，红白模块随节拍逐格翻页。用 Google Flow Music 生成 120 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "jacquemus-sunlit",
      "name_zh": "南法阳光先锋时装",
      "name_en": "Jacquemus Sunlit",
      "category": "luxury-fashion",
      "category_zh": "奢品与服装高定",
      "tagline": "奶油黄日轮越过陶土拱门，迷你包与巨幅建筑玩转尺度",
      "tone": "明媚、俏皮，以硬边长影和一点错视制造惊喜",
      "mode": "light",
      "palette": [
        {
          "role": "地中海暖沙",
          "name": "Warm Sand",
          "hex": "#EED1A2"
        },
        {
          "role": "陶土",
          "name": "Terracotta",
          "hex": "#C45C39"
        },
        {
          "role": "奶油黄",
          "name": "Butter Sun",
          "hex": "#FFE994"
        },
        {
          "role": "灰泥白",
          "name": "Limewash",
          "hex": "#FFF2D7"
        },
        {
          "role": "赭石暗面",
          "name": "Oxide",
          "hex": "#873F2A"
        },
        {
          "role": "晴空蓝",
          "name": "Riviera Sky",
          "hex": "#9AC9D9"
        }
      ],
      "typography": {
        "display": "Futura / Avenir Next Demi Bold 大写",
        "body": "Avenir Next / PingFang SC Regular",
        "mono": "Menlo Light 标记场次",
        "hierarchy": "标题贴齐墙面水平线，日轮与单品分置画面对角"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.18, 0.9, 0.32, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.55s – 0.70s",
        "stagger": "80ms – 110ms",
        "signature_moves": [
          "日轮从拱顶后缓慢升起",
          "硬边投影沿墙面斜移",
          "单品在弱拍短跳并于重拍落定"
        ],
        "anti_jank_rules": [
          "拱门和长影预绘成独立几何面",
          "仅平移日轮与硬影，禁用动态投影和实时光照",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "正午",
          "time": "0.00s – 4.00s",
          "goal": "一轮奶油黄太阳从陶土墙后升起，地面只留一条斜影"
        },
        {
          "act": "Act 2",
          "title": "路过",
          "time": "4.00s – 8.00s",
          "goal": "模特穿过拱门，手袋的颜色先于人物进入阳光"
        },
        {
          "act": "Act 3",
          "title": "错视",
          "time": "8.00s – 12.00s",
          "goal": "切到相同拱门构图，让巨型手袋占满门洞"
        },
        {
          "act": "Act 4",
          "title": "玩笑",
          "time": "12.00s – 16.00s",
          "goal": "弱拍切回真实比例，小包轻跳落在暖沙台阶上"
        },
        {
          "act": "Act 5",
          "title": "明信片",
          "time": "16.00s – 20.00s",
          "goal": "墙影滑向右下角，在留白处印上系列名与目的地"
        }
      ],
      "music": {
        "genre": "Sunlit Disco / Nylon Guitar",
        "bpm": 120,
        "energy": "松弛切分与意外停拍交替",
        "prompt": "20-second instrumental in 4/4 at 120 BPM, 10 bars. Play syncopated nylon guitar over a sandy shaker. Bring in a strolling bass at bar 3. Drop the groove for one beat at bar 5, answer with cheeky pizzicato in bars 7–8 and close with a bright guitar chord over the final two bars. No vocals."
      },
      "use_cases": [
        "度假系列与夏季时装",
        "迷你包、草帽与太阳镜",
        "建筑外景、快闪橱窗与创意短片"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `jacquemus-sunlit` 风格，为【产品名称】制作 20 秒 1080p 60fps 宣传片。突出【卖点1】、【卖点2】、【卖点3】，落版【一句话 Slogan】。按 `styles/jacquemus-sunlit.json` 的五幕分镜表现奶油黄日轮越过陶土拱门，迷你包与巨幅建筑玩转尺度。用 Google Flow Music 生成 120 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "hoyoverse-anime",
      "name_zh": "米哈游 · 二次元旗舰手游大片",
      "name_en": "HoYoverse Anime",
      "category": "gaming",
      "category_zh": "游戏行业",
      "tagline": "流金星芒点亮深蓝星图，菱形徽章在角色与世界观卡片之间流转",
      "tone": "开场遥远空灵，中段弦乐抬升，角色登场后留一拍静默",
      "mode": "dark",
      "palette": [
        {
          "role": "星穹深蓝",
          "name": "Astral Navy",
          "hex": "#0B1434"
        },
        {
          "role": "流金星芒",
          "name": "Starlight Gold",
          "hex": "#E8C574"
        },
        {
          "role": "极光蓝",
          "name": "Aurora Blue",
          "hex": "#73C9FA"
        },
        {
          "role": "星云紫",
          "name": "Nebula Violet",
          "hex": "#6958A2"
        },
        {
          "role": "月光白",
          "name": "Moon White",
          "hex": "#FFF7DE"
        },
        {
          "role": "暮蓝山脊",
          "name": "Dusk Blue",
          "hex": "#20386B"
        }
      ],
      "typography": {
        "display": "Georgia / Songti SC Semibold，标题字距 0.12em",
        "body": "PingFang SC / Noto Sans CJK Regular",
        "mono": "Menlo 标注星区编号",
        "hierarchy": "角色卡居右，左侧只排姓名与一行身份，世界观卡用同一菱形固定视线"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.65s – 0.85s",
        "stagger": "90ms – 120ms",
        "signature_moves": [
          "星图缓推，远近星层错速位移",
          "菱形徽章旋转四分之一圈引出角色",
          "人物与场景卡交叉淡入，保留同一条地平线"
        ],
        "anti_jank_rules": [
          "将星空预绘成两张矢量底图，避免逐颗粒子运算",
          "角色与徽章独立合成，光晕使用静态径向渐变",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "观星",
          "time": "0.00s – 4.00s",
          "goal": "孤星照亮山脊，镜头从夜空降到陌生大陆的轮廓"
        },
        {
          "act": "Act 2",
          "title": "引路人",
          "time": "4.00s – 8.00s",
          "goal": "星点落成菱形徽章，原创角色卡从右侧升起，露出姓名与来意"
        },
        {
          "act": "Act 3",
          "title": "越界",
          "time": "8.00s – 12.00s",
          "goal": "沿披风方向切入世界观卡，从云海穿到城门"
        },
        {
          "act": "Act 4",
          "title": "同行",
          "time": "12.00s – 16.00s",
          "goal": "用两段实机片段串起探索和队友协作，弦乐在第二段达到峰值"
        },
        {
          "act": "Act 5",
          "title": "启程",
          "time": "16.00s – 20.00s",
          "goal": "徽章回到中央，落版游戏名、已确认的平台与预约入口"
        }
      ],
      "music": {
        "genre": "Symphonic Electronica / Celesta & Strings",
        "bpm": 120,
        "energy": "星空独奏渐入全乐团，尾音回到钟琴",
        "prompt": "20-second instrumental in 4/4 at 120 BPM, 10 bars. Begin with celesta over a distant synth pad. Introduce a solo violin motif in bar 3. Add arpeggiated synths in bar 5 and lift into full strings and cinematic drums in bars 7–8. Resolve on the opening motif in the last two bars. No vocals."
      },
      "use_cases": [
        "二次元 RPG 手游首曝",
        "原创角色展示与新区域预告",
        "幻想世界观与版本更新"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `hoyoverse-anime` 风格，为【游戏名称】制作 20 秒 1080p 60fps 宣传片。突出【核心玩法】、【视觉亮点】、【平台与发行信息】，落版【一句话 Slogan】。按 `styles/hoyoverse-anime.json` 的五幕分镜表现流金星芒点亮深蓝星图，菱形徽章在角色与世界观卡片之间流转。用 Google Flow Music 生成 120 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "supercell-arcade",
      "name_zh": "Supercell · 休闲竞技手游爆发风",
      "name_en": "Supercell Arcade",
      "category": "gaming",
      "category_zh": "游戏行业",
      "tagline": "电光蓝与明黄斜切碰撞，粗描边连击数字弹起，奖杯随铜管重拍落下",
      "tone": "短促、明快，得分反馈清晰，最后一拍有喜剧停顿",
      "mode": "light",
      "palette": [
        {
          "role": "电光蓝",
          "name": "Electric Blue",
          "hex": "#1161ED"
        },
        {
          "role": "明黄",
          "name": "Arcade Yellow",
          "hex": "#FFDF30"
        },
        {
          "role": "墨蓝描边",
          "name": "Ink Navy",
          "hex": "#102249"
        },
        {
          "role": "亮青",
          "name": "Power Cyan",
          "hex": "#44D9FF"
        },
        {
          "role": "高光白",
          "name": "Flash White",
          "hex": "#FFFFFF"
        },
        {
          "role": "奖杯橙",
          "name": "Cup Orange",
          "hex": "#FF922E"
        }
      ],
      "typography": {
        "display": "Arial Black / Impact / PingFang SC Heavy，短词粗描边",
        "body": "Arial Bold / PingFang SC Medium",
        "mono": "Menlo Bold 排列连击倍数",
        "hierarchy": "奖杯居中偏上，连击大字占下半幅，比分只留一个焦点"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.24, 1.45, 0.35, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.24s – 0.42s",
        "stagger": "50ms – 70ms",
        "signature_moves": [
          "蓝黄斜面错开露出赛场",
          "每次得分让数字从 86% 弹到 108% 再回落",
          "奖杯带着两束三角形彩纸跳起"
        ],
        "anti_jank_rules": [
          "描边与厚底阴影预绘为静态字形",
          "彩纸按左右两组合成，避免每片独立模拟",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "开局",
          "time": "0.00s – 3.33s",
          "goal": "蓝黄斜面打开，俯视赛场并点亮目标区域"
        },
        {
          "act": "Act 2",
          "title": "上手",
          "time": "3.33s – 6.67s",
          "goal": "一次滑动带动角色穿过加分门，数字跳出"
        },
        {
          "act": "Act 3",
          "title": "连击",
          "time": "6.67s – 11.67s",
          "goal": "连续三次命中得分区，每个小节把倍数推高一级"
        },
        {
          "act": "Act 4",
          "title": "反超",
          "time": "11.67s – 16.67s",
          "goal": "比分持平后留半拍，最后一次传球触发奖杯与彩纸"
        },
        {
          "act": "Act 5",
          "title": "再来一局",
          "time": "16.67s – 20.00s",
          "goal": "奖杯弹到标题旁，保留组队邀请与下载入口"
        }
      ],
      "music": {
        "genre": "Arcade Brass / Electro Breaks",
        "bpm": 144,
        "energy": "铜管问答与快速电子鼓轮换，最后干脆收拍",
        "prompt": "20-second instrumental in 4/4 at 144 BPM, 12 bars. Open with two bright brass stabs. Set up a springy electronic kick and clap in bars 3–4. Stack three rising horn answers across bars 5–7, pause briefly, then land a trophy fanfare in bars 8–10. Finish with two bars of playful synth plucks. No vocals."
      },
      "use_cases": [
        "休闲竞技手游与派对游戏",
        "联机对战赛季活动",
        "连击挑战与排行榜短广告"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `supercell-arcade` 风格，为【游戏名称】制作 20 秒 1080p 60fps 宣传片。突出【核心玩法】、【视觉亮点】、【平台与发行信息】，落版【一句话 Slogan】。按 `styles/supercell-arcade.json` 的五幕分镜表现电光蓝与明黄斜切碰撞，粗描边连击数字弹起，奖杯随铜管重拍落下。用 Google Flow Music 生成 144 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "cyberpunk-aaa",
      "name_zh": "PC 3A 科幻 · 战术射击发布会",
      "name_en": "Cyberpunk AAA",
      "category": "gaming",
      "category_zh": "游戏行业",
      "tagline": "高能战术黄切入暗色 HUD，准星框定虚构城市场景，数据流短暂错位",
      "tone": "低频压迫、冷静精确，靠停顿和画面反差营造悬念",
      "mode": "dark",
      "palette": [
        {
          "role": "战术黄",
          "name": "Signal Yellow",
          "hex": "#FCEE0A"
        },
        {
          "role": "夜幕黑",
          "name": "Night Carbon",
          "hex": "#090D12"
        },
        {
          "role": "面板蓝灰",
          "name": "Panel Slate",
          "hex": "#192733"
        },
        {
          "role": "冰青数据",
          "name": "Data Cyan",
          "hex": "#54E5F8"
        },
        {
          "role": "金属白",
          "name": "Steel White",
          "hex": "#DDE9E9"
        },
        {
          "role": "辅助刻度",
          "name": "Grid Steel",
          "hex": "#526571"
        }
      ],
      "typography": {
        "display": "Impact / Arial Black 紧排大写",
        "body": "Helvetica Neue / PingFang SC Medium",
        "mono": "Consolas / Menlo 用于虚构场景索引",
        "hierarchy": "左侧两行标题，右侧准星框住城市地标，数据沿边缘单列排布"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.12, 0.85, 0.22, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.18s – 0.32s",
        "stagger": "50ms – 65ms",
        "signature_moves": [
          "黄条水平硬切后露出夜景",
          "分段圆环收拢到城市坐标图形",
          "标题副本仅错位两帧，随后稳定停留"
        ],
        "anti_jank_rules": [
          "用静态线网与少量分组刻度代替逐帧生成字符",
          "故障只移动局部切片，避免整屏闪烁与实时滤镜",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "开机",
          "time": "0.00s – 3.64s",
          "goal": "黑底黄条跳出虚构城区编号，低频脉冲唤醒界面"
        },
        {
          "act": "Act 2",
          "title": "夜城",
          "time": "3.64s – 7.27s",
          "goal": "准星移向天际线，标出本章的城市地标"
        },
        {
          "act": "Act 3",
          "title": "深入",
          "time": "7.27s – 12.73s",
          "goal": "三段实机镜头依次呈现雨夜街区、垂直空间与多人协作"
        },
        {
          "act": "Act 4",
          "title": "断帧",
          "time": "12.73s – 16.36s",
          "goal": "音乐抽空，标题边缘短暂错位后切到无遮挡的城市全景"
        },
        {
          "act": "Act 5",
          "title": "发布",
          "time": "16.36s – 20.00s",
          "goal": "高能黄底压入游戏名、PC 平台与已公布的发行信息"
        }
      ],
      "music": {
        "genre": "Industrial Bass / Dark Techno",
        "bpm": 132,
        "energy": "机械低音逐层压紧，结尾以单次冲击收束",
        "prompt": "20-second instrumental in 4/4 at 132 BPM, 11 bars. Start with a filtered sub pulse and metallic ticks. Add a clipped industrial kick in bar 3. Build a distorted bass ostinato through bars 5–7. Cut to a brief pocket of silence before a wide synth swell in bars 8–9. End with one low impact and a short tail. No vocals."
      },
      "use_cases": [
        "PC 3A 科幻与战术射击游戏预告",
        "赛博城市探索与多人模式揭晓",
        "游戏展发布会与资料片首曝"
      ],
      "demo": {
        "title": "租号王 · 赛博电竞风实拍样片",
        "subtitle": "1080p 60fps · 战术黄硬切与 3A HUD",
        "video": "demos/zuhaowang-promo.mp4",
        "poster": "demos/zuhaowang-promo-poster.jpg",
        "duration": "19.8s",
        "button_label": "查看 赛博电竞风 配方"
      },
      "order_prompt": "请使用 promo-style-library 的 `cyberpunk-aaa` 风格，为【游戏名称】制作 20 秒 1080p 60fps 宣传片。突出【核心玩法】、【视觉亮点】、【平台与发行信息】，落版【一句话 Slogan】。按 `styles/cyberpunk-aaa.json` 的五幕分镜表现高能战术黄切入暗色 HUD，准星框定虚构城市场景，数据流短暂错位。用 Google Flow Music 生成 132 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "nintendo-direct",
      "name_zh": "任天堂 · 主机游戏直面会",
      "name_en": "Nintendo Direct",
      "category": "gaming",
      "category_zh": "游戏行业",
      "tagline": "白底红色横拉转场，玩法标签跟随实机镜头依次就位",
      "tone": "明朗、轻松，像朋友轮流演示一项新玩法",
      "mode": "light",
      "palette": [
        {
          "role": "直面会红",
          "name": "Direct Red",
          "hex": "#E60012"
        },
        {
          "role": "纸白",
          "name": "Clean White",
          "hex": "#FFFFFF"
        },
        {
          "role": "标题墨黑",
          "name": "Graphite",
          "hex": "#20252B"
        },
        {
          "role": "天空蓝",
          "name": "Sky Blue",
          "hex": "#99DEFF"
        },
        {
          "role": "草地绿",
          "name": "Meadow Green",
          "hex": "#58BC74"
        },
        {
          "role": "阳光黄",
          "name": "Sun Yellow",
          "hex": "#FFD653"
        }
      ],
      "typography": {
        "display": "Helvetica Neue / PingFang SC Bold",
        "body": "Arial / PingFang SC Regular",
        "mono": "Menlo Medium 标注玩家人数",
        "hierarchy": "画面保留大块白边，红色标签邻接玩法演示，人数与平台分行显示"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.22, 1, 0.36, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.40s – 0.60s",
        "stagger": "80ms – 100ms",
        "signature_moves": [
          "红色箭头横拉带出下一张玩法卡",
          "短标签随镜头从画面左侧滑入",
          "两个原创玩家标记沿平台交替跳跃"
        ],
        "anti_jank_rules": [
          "在固定裁切框中平移整张玩法卡",
          "文字与箭头分层，翻页时保持标签可读且不缩放字体",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "招呼",
          "time": "0.00s – 4.44s",
          "goal": "红色横条拉开白底标题，第一张实机卡进入画面"
        },
        {
          "act": "Act 2",
          "title": "单人试玩",
          "time": "4.44s – 8.89s",
          "goal": "跟随角色跨过平台，标签用一个动词解释操作"
        },
        {
          "act": "Act 3",
          "title": "双人加入",
          "time": "8.89s – 13.33s",
          "goal": "第二位玩家入场，两人共同点亮终点旗帜"
        },
        {
          "act": "Act 4",
          "title": "更多关卡",
          "time": "13.33s – 17.78s",
          "goal": "横向切到不同场景，保持玩法标签和人数标记的位置"
        },
        {
          "act": "Act 5",
          "title": "约定",
          "time": "17.78s – 20.00s",
          "goal": "缩回白底，列出经确认的发售日期、支持平台和试玩入口"
        }
      ],
      "music": {
        "genre": "Playful Pop / Mallets & Funk Guitar",
        "bpm": 108,
        "energy": "木琴和切分吉他轮流领奏，结尾清爽明快",
        "prompt": "20-second instrumental in 4/4 at 108 BPM, 9 bars. Open with a marimba pickup and a clean guitar groove. Add a warm bass line in bar 3. Answer the melody with a second mallet voice in bars 5–6. Switch to light hand percussion in bars 7–8 and finish with a compact major chord in bar 9. No vocals."
      },
      "use_cases": [
        "主机游戏直面会与试玩预告",
        "家庭同乐和本地双人合作",
        "平台跳跃与独立游戏合集"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `nintendo-direct` 风格，为【游戏名称】制作 20 秒 1080p 60fps 宣传片。突出【核心玩法】、【视觉亮点】、【平台与发行信息】，落版【一句话 Slogan】。按 `styles/nintendo-direct.json` 的五幕分镜表现白底红色横拉转场，玩法标签跟随实机镜头依次就位。用 Google Flow Music 生成 108 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "little-prince-storybook",
      "name_zh": "小王子 · 星空绘本童话",
      "name_en": "Little Prince Storybook",
      "category": "cinema-art",
      "category_zh": "艺术与电影叙事",
      "tagline": "午夜蓝里星尘明灭，金色弧线勾出 B612，一朵玫瑰在地平线上轻轻摇曳",
      "tone": "亲密、温柔，像睡前翻到一张写着远方来信的插页",
      "mode": "dark",
      "palette": [
        {
          "role": "午夜星空蓝",
          "name": "Midnight Sky",
          "hex": "#1B2845"
        },
        {
          "role": "暖金麦田黄",
          "name": "Wheat Gold",
          "hex": "#F2C14E"
        },
        {
          "role": "玫瑰红",
          "name": "Rose Red",
          "hex": "#D94E4E"
        },
        {
          "role": "纸页白",
          "name": "Book Ivory",
          "hex": "#FFF2CF"
        },
        {
          "role": "暮色蓝",
          "name": "Twilight Blue",
          "hex": "#324D78"
        },
        {
          "role": "橄榄叶",
          "name": "Olive Leaf",
          "hex": "#9DAF7A"
        }
      ],
      "typography": {
        "display": "Georgia Italic / Kaiti SC Regular，手写感标题",
        "body": "Songti SC / Georgia Regular",
        "mono": "Menlo 标记星球编号与页码",
        "hierarchy": "用弧线分隔夜空和地面，标题留在星尘稀疏的一侧，每页一句话"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.37, 0, 0.26, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.72s – 0.90s",
        "stagger": "110ms – 150ms",
        "signature_moves": [
          "两组星光轮流淡亮",
          "沿星球弧线平移镜头，玫瑰从远景进入近景",
          "花茎以根部为支点偏转三度，末尾回到静止"
        ],
        "anti_jank_rules": [
          "星点按明暗分组，使用固定矢量路径",
          "纸纹预先烘焙，整页淡入时不更新噪点",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "来信",
          "time": "0.00s – 3.33s",
          "goal": "午夜蓝画面留出一角，一颗金星亮起，钢琴只弹一个音"
        },
        {
          "act": "Act 2",
          "title": "小小世界",
          "time": "3.33s – 6.67s",
          "goal": "星光滑到地平线，勾出小星球的弧度与手写编号"
        },
        {
          "act": "Act 3",
          "title": "照料",
          "time": "6.67s – 13.33s",
          "goal": "镜头停在玫瑰旁，一滴水顺着花瓣落下，映出想介绍的物件"
        },
        {
          "act": "Act 4",
          "title": "回信",
          "time": "13.33s – 16.67s",
          "goal": "物件的轮廓变成信封上的小印章，八音盒接过旋律"
        },
        {
          "act": "Act 5",
          "title": "晚安",
          "time": "16.67s – 20.00s",
          "goal": "镜头退远，星球缩成句点，纸白色片名与寄语停留到尾音消失"
        }
      ],
      "music": {
        "genre": "Felt Piano / Music Box",
        "bpm": 72,
        "energy": "从安静的独奏过渡到近在耳边的八音盒，再轻轻收住",
        "prompt": "20-second instrumental in 4/4 at 72 BPM, 6 bars. Write an original bedtime miniature. Let one felt piano note ring out in bar 1, then answer it with a soft broken chord. Add sparse music box chimes over bars 3–4. Hand the melody to the chimes in bar 5 and let a final piano harmonic fade in bar 6. No vocals."
      },
      "use_cases": [
        "绘本出版与亲子阅读",
        "纪念日礼物与手写书信",
        "星空主题公益短片与品牌故事"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `little-prince-storybook` 风格，为【作品名称】制作 20 秒 1080p 60fps 宣传片。突出【叙事主题】、【关键意象】、【情绪转折】，落版【一句话 Slogan】。按 `styles/little-prince-storybook.json` 的五幕分镜表现午夜蓝里星尘明灭，金色弧线勾出 B612，一朵玫瑰在地平线上轻轻摇曳。用 Google Flow Music 生成 72 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "ghibli-pastoral",
      "name_zh": "宫崎骏 / 吉卜力 · 治愈系手绘动画",
      "name_en": "Ghibli Pastoral",
      "category": "cinema-art",
      "category_zh": "艺术与电影叙事",
      "tagline": "夏日积雨云在远山上缓缓漂移，风沿草坡吹来，光斑越过屋顶和田埂",
      "tone": "清新、舒展，让一阵风串起午后乡间的细小变化",
      "mode": "light",
      "palette": [
        {
          "role": "夏日晴空蓝",
          "name": "Summer Sky",
          "hex": "#4A90D9"
        },
        {
          "role": "积雨云暖白",
          "name": "Cloud Cream",
          "hex": "#FFFDF7"
        },
        {
          "role": "青草绿",
          "name": "Meadow Green",
          "hex": "#6BAA75"
        },
        {
          "role": "远山青",
          "name": "Distant Ridge",
          "hex": "#427F83"
        },
        {
          "role": "日照浅绿",
          "name": "Sunlit Grass",
          "hex": "#D4E99A"
        },
        {
          "role": "瓦片红",
          "name": "Clay Tile",
          "hex": "#C86649"
        }
      ],
      "typography": {
        "display": "Kaiti SC / Georgia Regular，用轻松的手写笔触",
        "body": "PingFang SC / Hiragino Sans Regular",
        "mono": "Menlo Light 标注时间与地点",
        "hierarchy": "片名放在天空的整块蓝色留白，地平线低于中心，保留屋顶轮廓"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.42, 0, 0.58, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.70s – 0.90s",
        "stagger": "120ms – 160ms",
        "signature_moves": [
          "云底与云顶整体慢移，保持积雨云体积",
          "远山、草坡与前景分三层错速跟拍",
          "浅色光斑沿草坡掠过，草叶延迟半拍偏转"
        ],
        "anti_jank_rules": [
          "将手绘云团与阴影合为一层，避免逐帧模糊",
          "固定草叶根部，大片草地只使用两组轻量变换",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "午后",
          "time": "0.00s – 2.86s",
          "goal": "从檐下一片摇动的叶影抬头，看到晴空和积雨云"
        },
        {
          "act": "Act 2",
          "title": "山路",
          "time": "2.86s – 8.57s",
          "goal": "沿弯曲田埂向前，远山缓移，红瓦屋从坡后出现"
        },
        {
          "act": "Act 3",
          "title": "一阵风",
          "time": "8.57s – 11.43s",
          "goal": "草尖朝同一方向弯下，光斑落到窗台上的主物件"
        },
        {
          "act": "Act 4",
          "title": "日常",
          "time": "11.43s – 17.14s",
          "goal": "跟随打开的窗扇切进室内，用两个生活细节展示物件的用途"
        },
        {
          "act": "Act 5",
          "title": "归家",
          "time": "17.14s – 20.00s",
          "goal": "回到草坡远景，弦乐收束，在蓝天留白处落下片名"
        }
      ],
      "music": {
        "genre": "Pastoral Chamber / Piano & Strings",
        "bpm": 84,
        "energy": "钢琴带出轻快步伐，中提琴和小提琴在风起时接续",
        "prompt": "20-second instrumental in 4/4 at 84 BPM, 7 bars. Compose an original summer vignette. Begin with a warm upright piano pickup. Add pizzicato viola and a lilting left hand in bars 2–3. Let a flute trace the breeze in bar 4, then bring in soft legato strings for bars 5–6. Return to solo piano for bar 7. No vocals."
      },
      "use_cases": [
        "乡村旅行与夏日文旅",
        "独立动画与自然教育",
        "生活器物、家居与食品短片"
      ],
      "demo": {
        "title": "翻翻词卡 · 宫崎骏混合流实拍样片",
        "subtitle": "1080p 60fps · AI 透明分层 + 视差合成",
        "video": "demos/ghibli-hybrid-poc.mp4",
        "poster": "demos/ghibli-hybrid-poc-poster.jpg",
        "duration": "15.0s",
        "button_label": "查看 宫崎骏治愈风 配方"
      },
      "order_prompt": "请使用 promo-style-library 的 `ghibli-pastoral` 风格，为【作品名称】制作 20 秒 1080p 60fps 宣传片。突出【叙事主题】、【关键意象】、【情绪转折】，落版【一句话 Slogan】。按 `styles/ghibli-pastoral.json` 的五幕分镜表现夏日积雨云在远山上缓缓漂移，风沿草坡吹来，光斑越过屋顶和田埂。用 Google Flow Music 生成 84 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "hollywood-imax",
      "name_zh": "好莱坞 IMAX · 史诗大片预告片",
      "name_en": "Hollywood IMAX",
      "category": "cinema-art",
      "category_zh": "艺术与电影叙事",
      "tagline": "2.39:1 宽银幕里青橙光束在山脊交汇，大字距金属标题随低频缓缓显影",
      "tone": "先静后响，远景建立尺度，重拍把注意力收回片名",
      "mode": "dark",
      "palette": [
        {
          "role": "深夜青黑",
          "name": "Night Carbon",
          "hex": "#0A1118"
        },
        {
          "role": "地平线橙",
          "name": "Horizon Ember",
          "hex": "#E07A2F"
        },
        {
          "role": "冰川青",
          "name": "Glacier Cyan",
          "hex": "#38BDF8"
        },
        {
          "role": "金属浅金",
          "name": "Brushed Gold",
          "hex": "#D1B57E"
        },
        {
          "role": "银色高光",
          "name": "Silver Light",
          "hex": "#E6EEF3"
        },
        {
          "role": "遮幅黑",
          "name": "Letterbox Black",
          "hex": "#000000"
        }
      ],
      "typography": {
        "display": "Trajan Pro / Georgia / Songti SC Semibold，英文大写字距 0.20em",
        "body": "Helvetica Neue / PingFang SC Medium",
        "mono": "Menlo 标注章节或日期",
        "hierarchy": "成片使用 16:9 容器与居中 2.39:1 画窗，标题与日期留在有效画面内，左右各留 8%"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.16, 1, 0.3, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.65s – 0.85s",
        "stagger": "90ms – 120ms",
        "signature_moves": [
          "黑场抬起青色天际光，前景山脊缓推",
          "橙色逆光随铜管从山口展开",
          "预绘金属字由 96% 推至原大，亮度随整体透明度提升"
        ],
        "anti_jank_rules": [
          "遮幅上下对称且全程固定，禁用逐帧裁切计算",
          "预制标题渐变与镜头光晕，禁用发光滤镜动画",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "远雷",
          "time": "0.00s – 2.50s",
          "goal": "在固定遮幅内，从黑场露出一条青蓝山脊，低频先于画面出现"
        },
        {
          "act": "Act 2",
          "title": "尺度",
          "time": "2.50s – 7.50s",
          "goal": "一道橙色逆光照亮山口，渺小的前景标记交代空间尺度"
        },
        {
          "act": "Act 3",
          "title": "逼近",
          "time": "7.50s – 12.50s",
          "goal": "从地貌全景切到主体的金属表面，重拍之间留出一次短暂停顿"
        },
        {
          "act": "Act 4",
          "title": "揭名",
          "time": "12.50s – 17.50s",
          "goal": "铜管齐奏，主体退入剪影，宽字距片名从暗处浮出"
        },
        {
          "act": "Act 5",
          "title": "余震",
          "time": "17.50s – 20.00s",
          "goal": "保留片名与已确认的日期，最后一击后让混响自然衰减"
        }
      ],
      "music": {
        "genre": "Epic Hybrid Orchestra / Low Brass",
        "bpm": 96,
        "energy": "从单一低音脉冲累积到铜管齐奏，尾部保留空间感",
        "prompt": "20-second instrumental in 4/4 at 96 BPM, 8 bars. Start with sub bass and a distant bowed drone. Introduce slow bass trombone swells in bars 2–3. Alternate deep drums and restrained string ostinatos through bars 4–5. Leave a short breath before a broad brass theme in bars 6–7. Finish with one impact and a long decay. No vocals."
      },
      "use_cases": [
        "院线概念预告与科幻短片",
        "大型展览与品牌开场",
        "自然地理、汽车和旗舰硬件揭幕"
      ],
      "demo": {
        "featured": true,
        "badge": "v2.0.0 旗舰电影大片",
        "title": "云织 CloudWeave 3033 · 60 秒电影院级品牌大片",
        "subtitle": "1080p 60fps · 四层多媒材混合（胶片历史蒙太奇 + AI 透明分层 + 原生排版 + Lyria 3.5 & 物理音效）",
        "video": "demos/yunzhi-60s-cinema-film.mp4",
        "poster": "demos/yunzhi-60s-cinema-poster.jpg",
        "duration": "60.0s",
        "button_label": "查看 好莱坞 IMAX 配方",
        "secondary_style_id": "bottega-craft",
        "secondary_button_label": "查看 BV 静奢编织 配方"
      },
      "order_prompt": "请使用 promo-style-library 的 `hollywood-imax` 风格，为【作品名称】制作 20 秒 1080p 60fps 宣传片。突出【叙事主题】、【关键意象】、【情绪转折】，落版【一句话 Slogan】。按 `styles/hollywood-imax.json` 的五幕分镜表现2.39:1 宽银幕里青橙光束在山脊交汇，大字距金属标题随低频缓缓显影。用 Google Flow Music 生成 96 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    },
    {
      "id": "monument-valley-iso",
      "name_zh": "纪念碑谷 · 等距几何建筑美学",
      "name_en": "Monument Valley Isometric",
      "category": "cinema-art",
      "category_zh": "艺术与电影叙事",
      "tagline": "柔雾粉衬托薄荷青塔楼，珊瑚橙机关转过四分之一圈，光影沿等距阶梯移动",
      "tone": "安静、有秩序，留出时间让观众看清空间如何重新连接",
      "mode": "light",
      "palette": [
        {
          "role": "莫兰迪柔雾粉",
          "name": "Misty Rose",
          "hex": "#EAC9CF"
        },
        {
          "role": "薄荷青",
          "name": "Soft Mint",
          "hex": "#91CFC4"
        },
        {
          "role": "珊瑚橙",
          "name": "Coral Turn",
          "hex": "#ED866B"
        },
        {
          "role": "石膏白",
          "name": "Plaster",
          "hex": "#FFF4DD"
        },
        {
          "role": "阴影青",
          "name": "Muted Teal",
          "hex": "#548F96"
        },
        {
          "role": "远景藕紫",
          "name": "Mauve Shadow",
          "hex": "#AE8FA7"
        }
      ],
      "typography": {
        "display": "Avenir Next / Futura Medium，字距 0.14em",
        "body": "PingFang SC / Avenir Next Regular",
        "mono": "Menlo Light 标注层级编号",
        "hierarchy": "等距轴线相对水平线倾斜 30 度，主体围绕画面中心，章节字标置于空白角落"
      },
      "motion": {
        "easing_primary": "cubic-bezier(0.65, 0, 0.35, 1)",
        "easing_exit": "cubic-bezier(0.4, 0, 1, 1)",
        "duration_range": "0.70s – 0.90s",
        "stagger": "100ms – 130ms",
        "signature_moves": [
          "阶梯按高度由低到高依次出现",
          "在水平面内旋转机关，再投影到等距坐标",
          "旋转结束后让塔楼投影缓慢淡移"
        ],
        "anti_jank_rules": [
          "将阶梯与侧墙绘制成静态矢量组",
          "转台只改变局部旋转角度，静态投影矩阵不参与逐帧计算",
          "60fps 下每帧预算 16.67ms，只动画 transform 与 opacity，禁止逐帧布局与实时模糊。"
        ]
      },
      "storyboard": [
        {
          "act": "Act 1",
          "title": "起点",
          "time": "0.00s – 4.44s",
          "goal": "柔雾粉背景里升起一小块薄荷色平台，单音标记空间原点"
        },
        {
          "act": "Act 2",
          "title": "拾级",
          "time": "4.44s – 8.89s",
          "goal": "台阶依次接到塔楼，镜头保持平行投影，观众能看清每一级落差"
        },
        {
          "act": "Act 3",
          "title": "转向",
          "time": "8.89s – 13.33s",
          "goal": "珊瑚色机关缓慢转过九十度，原先错开的路径接通"
        },
        {
          "act": "Act 4",
          "title": "抵达",
          "time": "13.33s – 17.78s",
          "goal": "光点沿新路径到达高台，塔影移开露出主物件"
        },
        {
          "act": "Act 5",
          "title": "静观",
          "time": "17.78s – 20.00s",
          "goal": "画面停在完整建筑轮廓，让片名和极短寄语接替最后一个合成器音符"
        }
      ],
      "music": {
        "genre": "Ambient Electronica / Glass Mallets",
        "bpm": 108,
        "energy": "稀疏的玻璃敲击标记每次机械转动，柔和长音维持空间",
        "prompt": "20-second instrumental in 4/4 at 108 BPM, 9 bars. Use spacious half-time phrasing. Start with two glass mallet notes over a soft sine pad. Add muted plucks on alternate beats in bars 3–4. Pan a quiet granular chord through bars 5–6 as the mechanism turns. Resolve on a clear bell in bar 7 and let the pad dissolve by bar 9. No vocals."
      },
      "use_cases": [
        "等距建筑与空间设计展",
        "独立解谜游戏与互动艺术",
        "创意工具和模块化产品说明"
      ],
      "demo": null,
      "order_prompt": "请使用 promo-style-library 的 `monument-valley-iso` 风格，为【作品名称】制作 20 秒 1080p 60fps 宣传片。突出【叙事主题】、【关键意象】、【情绪转折】，落版【一句话 Slogan】。按 `styles/monument-valley-iso.json` 的五幕分镜表现柔雾粉衬托薄荷青塔楼，珊瑚橙机关转过四分之一圈，光影沿等距阶梯移动。用 Google Flow Music 生成 108 BPM 配乐，按实测重拍剪辑，遵守 HyperFrames 60fps 零卡顿红线。"
    }
  ]
};
