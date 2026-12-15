// Auto-generated from styles/styles.json — keep in sync.
window.PROMO_STYLE_LIBRARY = {
  "version": "1.0.0",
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
        "subtitle": "1080p 60fps · HyperFrames 实机渲染 + 节拍锁帧",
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
        "title": "翻翻背单词 · 多邻国活力风实拍样片",
        "subtitle": "1080p 60fps · 3D 触感按钮 + 扇形闪卡阵实机渲染",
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
    }
  ]
};
