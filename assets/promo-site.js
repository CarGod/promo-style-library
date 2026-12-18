(() => {
  const docEl = document.documentElement;
  const isEn = (docEl.getAttribute("lang") || "").toLowerCase().startsWith("en");
  const assetBase = docEl.dataset.assetBase || "";
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /* ========================================================================
     1. Zero-Jitter Scroll Lock (Δx === 0.00px)
     ======================================================================== */
  let scrollLockDepth = 0;
  function lockPageScroll() {
    if (scrollLockDepth++ > 0) return;
    const beforeW = document.body.getBoundingClientRect().width;
    docEl.dataset.scrollLocked = "true";
    const afterW = document.body.getBoundingClientRect().width;
    const delta = Math.max(0, afterW - beforeW);
    docEl.style.setProperty("--scrollbar-comp", `${delta.toFixed(2)}px`);
  }

  function unlockPageScroll() {
    if (scrollLockDepth <= 0 || --scrollLockDepth > 0) return;
    delete docEl.dataset.scrollLocked;
    docEl.style.removeProperty("--scrollbar-comp");
  }

  /* ========================================================================
     2. Top 2px Optical Scroll Progress Beam
     ======================================================================== */
  const progressBeam = document.querySelector(".scroll-progress-beam");
  let scrollTicking = false;
  function updateScrollProgress() {
    scrollTicking = false;
    if (!progressBeam) return;
    const max = Math.max(1, docEl.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0.035, window.scrollY / max));
    progressBeam.style.setProperty("--scroll-progress", ratio.toFixed(4));
  }
  updateScrollProgress();
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollProgress);
    }
  }, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });

  /* ========================================================================
     3. Cinema Ivory / Black-Gold Theme Toggle (localStorage: "luffy-theme")
     ======================================================================== */
  function syncThemeMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0c0c0e" : "#f6f6f3");
  }

  function setThemeImmediate(next) {
    docEl.dataset.theme = next;
    syncThemeMeta(next);
    try {
      localStorage.setItem("luffy-theme", next);
    } catch (_) {}
  }

  syncThemeMeta(docEl.dataset.theme === "dark" ? "dark" : "light");

  function toggleThemeWithRipple(originEvent) {
    const current = docEl.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    const btn = document.querySelector("[data-theme-toggle]");
    let x = window.innerWidth - 64;
    let y = 44;

    if (originEvent && typeof originEvent.clientX === "number" && (originEvent.clientX || originEvent.clientY)) {
      x = originEvent.clientX;
      y = originEvent.clientY;
    } else if (btn) {
      const rect = btn.getBoundingClientRect();
      if (rect.width > 0) {
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    if (!document.startViewTransition || prefersReducedMotion()) {
      setThemeImmediate(next);
      return;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    ) * 1.05;

    const ring = document.createElement("div");
    ring.className = "theme-ripple-ring";
    ring.setAttribute("aria-hidden", "true");
    ring.style.setProperty("--rx-pos", `${x.toFixed(1)}px`);
    ring.style.setProperty("--ry-pos", `${y.toFixed(1)}px`);
    ring.style.setProperty("--r-diam", `${(endRadius * 2).toFixed(1)}px`);
    document.body.append(ring);
    ring.addEventListener("animationend", () => ring.remove(), { once: true });
    window.setTimeout(() => ring.remove(), 900);

    const transition = document.startViewTransition(() => {
      setThemeImmediate(next);
    });

    transition.ready.then(() => {
      docEl.animate(
        {
          clipPath: [
            `circle(0px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`,
            `circle(${endRadius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
          ]
        },
        {
          duration: 720,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(() => {});
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", (e) => toggleThemeWithRipple(e));
  });

  /* ========================================================================
     4. Localized UI Copy & English Metadata Overrides for All 26 Styles
     ======================================================================== */
  const ICON_ARROW_RIGHT = `<svg class="ui-icon" viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.25 8h9.5"/><path d="m8.75 4 4 4-4 4"/></svg>`;

  const UI = isEn
    ? {
        empty: "No matching style recipes found. Try clearing your search query or switching to All Styles.",
        loadError: "Failed to load style library: ",
        copyFailed: "Copy failed. Please select and copy manually.",
        copiedHex: (hex) => `Copied color ${hex}`,
        copiedMusic: "Copied Music Prompt",
        copiedOrder: (name) => `Copied prompt for "${name}"`,
        copiedId: (id) => `Copied style_id: ${id}`,
        copiedCmd: "Copied command to clipboard",
        featuredBadge: "Cinema Film",
        liveBadge: "Live Demo",
        inspectCard: "Inspect",
        ariaInspect: (name) => `Inspect ${name} style recipe`,
        ariaPalette: "Palette preview",
        unsupportedVideo: "Your browser does not support HTML5 video playback.",
        drawerDemoHeading: "Live Rendered Demo",
        drawerToneLabel: "Visual Tone: ",
        drawerPaletteHeading: "Color Palette",
        drawerPaletteHint: "Click any swatch to copy Hex",
        drawerStoryboardHeading: "5-Act Storyboard Structure",
        drawerStoryboardHint: "Recommended 19–20s runtime",
        drawerMusicHeading: "Score & Beat Prompt",
        drawerCopyMusic: "Copy Music Prompt",
        drawerSpecHeading: "Typography & 60fps Motion Rules",
        drawerEasing: "Primary Easing",
        drawerTiming: "Duration & Stagger",
        drawerDisplayFont: "Display Typography",
        drawerBodyFont: "Body Typography",
        drawerUseCases: "Best For",
        drawerOrderHeading: "Agent Order Prompt Template",
        viewRecipe: (name) => `Inspect ${name} Recipe`,
        viewRelated: "Inspect Related Recipe",
      }
    : {
        empty: "没有找到匹配的风格配方，试试清空搜索词或切换全部分类。",
        loadError: "加载风格库失败：",
        copyFailed: "复制失败，请手动选中复制",
        copiedHex: (hex) => `已复制色值 ${hex}`,
        copiedMusic: "已复制英文 Music Prompt",
        copiedOrder: (name) => `已复制「${name}」制作口令`,
        copiedId: (id) => `已复制 style_id: ${id}`,
        copiedCmd: "已复制命令到剪贴板",
        featuredBadge: "电影大片",
        liveBadge: "实拍样片",
        inspectCard: "查看配方",
        ariaInspect: (name) => `查看 ${name} 风格详情`,
        ariaPalette: "色板预览",
        unsupportedVideo: "你的浏览器暂不支持 HTML5 视频播放。",
        drawerDemoHeading: "实拍成片样片",
        drawerToneLabel: "核心调性：",
        drawerPaletteHeading: "精准色板",
        drawerPaletteHint: "点击任意色块复制 Hex",
        drawerStoryboardHeading: "5 幕分镜结构",
        drawerStoryboardHint: "推荐总时长 19–20s",
        drawerMusicHeading: "配乐与节拍 Prompt",
        drawerCopyMusic: "复制 Music Prompt",
        drawerSpecHeading: "字体与 60fps 动效参数",
        drawerEasing: "主缓动曲线",
        drawerTiming: "标准时长与错峰",
        drawerDisplayFont: "标题字体",
        drawerBodyFont: "正文字体",
        drawerUseCases: "适用产品与场景",
        drawerOrderHeading: "Agent 下单口令模板",
        viewRecipe: (name) => `查看 ${name} 配方`,
        viewRelated: "查看关联配方",
      };

  const EN_STYLES = {
    "apple-keynote": {
      tagline: "Obsidian dark stage, titanium specular sweep, and precision Bento Grid flagship specs.",
      tone: "Authoritative, restrained, industrial titanium luster with cinematic dark contrast.",
      demo: {
        title: "LayQ Design System · Apple Keynote Style Live Demo",
        subtitle: "1080p 60fps · HyperFrames beat-locked edit",
        button_label: "Inspect Apple Keynote Recipe",
      },
    },
    "nothing-tech": {
      tagline: "Dot-matrix display typography, schematic callout hairlines, red status pulse, and transparent hardware energy.",
      tone: "Raw industrial clarity, technical mono geometry, stark monochrome plus signal red.",
    },
    "linear-dark": {
      tagline: "Deep graphite obsidian canvas, subtle top indigo-steel beam, 1px hairline UI cards, and keyboard-first motion.",
      tone: "Razor-sharp craft, quiet velocity, engineered precision for modern dev tools.",
    },
    "stripe-fluid": {
      tagline: "Crisp white engineering surface, diagonal fluid gradient ribbon, live growth curves, and fintech trust.",
      tone: "Fluid mathematical elegance, high-trust daylight clarity, crisp data motion.",
    },
    "vercel-mono": {
      tagline: "Pure black-and-white contrast, 1px dashed coordinate grid, geometric prism glint, and instant deploy cadence.",
      tone: "Minimalist velocity, high-contrast architectural monochrome, zero fluff.",
    },
    "duolingo-launch": {
      tagline: "Bright white playfield, chunky tactile 3D push buttons, high-chroma fan cards, and springy combo feedback.",
      tone: "Playful tactile bounce, joyful momentum, immediate visual reward.",
      demo: {
        title: "FanFan Cards · Duolingo Tactile Style Live Demo",
        subtitle: "1080p 60fps · Tactile 3D push buttons & fanned flashcards",
        button_label: "Inspect Duolingo Recipe",
      },
    },
    "notion-editorial": {
      tagline: "Warm archival paper canvas, fine monochrome line illustrations, warm highlighter sweeps, and airy page rhythm.",
      tone: "Thoughtful editorial calm, human warmth, crisp typographic hierarchy.",
    },
    "figma-playful": {
      tagline: "Dotted vector canvas, colorful multiplayer cursors, crisp bounding handles, and lively geometric blocks.",
      tone: "Collaborative energy, playful design-tool authenticity, snappy cursor choreography.",
    },
    "muji-tactile": {
      tagline: "Raw linen negative space, hairline restrained type, woven fabric texture, and unhurried breathing transitions.",
      tone: "Quiet tactile minimalism, calm domestic poise, unhurried organic tempo.",
    },
    "aesop-minimal": {
      tagline: "Warm parchment tones, literary classical serif pacing, amber apothecary ink, and gallery-catalog storytelling.",
      tone: "Intellectual restraint, tactile print sophistication, slow gallery cadence.",
    },
    "airbnb-warm": {
      tagline: "Clean warm-white canvas, soft floating story cards, lively coral accents, and sincere human moments.",
      tone: "Welcoming, bright, story-first warmth with effortless card choreography.",
    },
    "nike-kinetic": {
      tagline: "Edge-to-edge condensed display type, stark monochrome plus volt green, beat-locked hard cuts, and kinetic impact.",
      tone: "High-voltage adrenaline, bold typographic punch, relentless rhythmic drive.",
    },
    "hermes-atelier": {
      tagline: "Silk orange ribbon flowing across warm ivory frames while the lens glides gently over saddle-stitch leather craft.",
      tone: "Haute-craft serenity, heritage warmth, deliberate artisanal pacing.",
    },
    "chanel-monochrome": {
      tagline: "High-contrast black-and-white silhouettes alternating with wide-tracked titles framed by a single champagne gold hairline.",
      tone: "Timeless Parisian couture, architectural monochrome, poised elegance.",
    },
    "bottega-craft": {
      tagline: "Deep emerald leather strips interwoven diagonally, pulling back from a single debossed grain to full Intrecciato texture.",
      tone: "Quiet luxury, tactile material mastery, unhurried sculptural depth.",
      demo: {
        badge: "v2.0.0 Flagship Cinema Film",
        title: "CloudWeave 3033 · 60s Theatrical Brand Film",
        subtitle: "1080p 60fps · 4-layer hybrid (archival film montage, AI chroma-unmix, native type, Lyria 3.5 & Foley SFX)",
        button_label: "Inspect Bottega Craft Recipe",
      },
    },
    "lululemon-motion": {
      tagline: "Soft oat-white light sculpting fluid stretch fabric curves as a crisp crimson thread breathes and rebounds.",
      tone: "Weightless kinetic grace, organic breath, understated athletic elegance.",
    },
    "uniqlo-lifewear": {
      tagline: "Swiss modular grid carrying oversized functional statements with red-and-white colorway tiles flipping on the beat.",
      tone: "Utilitarian Swiss clarity, crisp color-block rhythm, everyday precision.",
    },
    "jacquemus-sunlit": {
      tagline: "Butter-yellow Mediterranean sun rising past terracotta arches, playing bold architectural scale with miniature accessories.",
      tone: "Sun-drenched Riviera surrealism, playful proportion, bold sculptural light.",
    },
    "hoyoverse-anime": {
      tagline: "Gilded starlight sweeping across deep celestial charts as diamond emblems pivot between character and world cards.",
      tone: "Mythic anime spectacle, luminous starlit elegance, dramatic reveal cadence.",
    },
    "supercell-arcade": {
      tagline: "Electric blue and sunburst yellow diagonal clashes, bold stroked combo numbers popping, trophies landing on brass hits.",
      tone: "Explosive arcade juice, punchy comic contrast, upbeat competitive energy.",
    },
    "cyberpunk-aaa": {
      tagline: "High-visibility tactical yellow slicing into dark HUD reticles, framing futuristic skylines with clipped data ticks.",
      tone: "Gritty sci-fi telemetry, tactical precision, electric hard-cut tension.",
    },
    "nintendo-direct": {
      tagline: "Crisp white canvas sliced by red horizontal chevron wipes while gameplay callouts land cleanly over live play.",
      tone: "Joyful broadcast clarity, snappy modular pacing, unmistakable family polish.",
    },
    "little-prince-storybook": {
      tagline: "Shifting stardust over midnight indigo, golden arcs sketching B612, and a lone rose swaying softly on the horizon.",
      tone: "Poetic illustrated wonder, gentle nocturnal warmth, intimate fable rhythm.",
    },
    "ghibli-pastoral": {
      tagline: "Summer cumulus clouds drifting over distant hills while meadow wind carries dappled sunlight across rooftops and fields.",
      tone: "Hand-painted pastoral nostalgia, luminous summer air, tranquil storytelling.",
      demo: {
        title: "FanFan Cards · Ghibli Hybrid Pipeline Live Demo",
        subtitle: "1080p 60fps · AI transparent layering & parallax compositing",
        button_label: "Inspect Ghibli Recipe",
      },
    },
    "hollywood-imax": {
      tagline: "2.39:1 widescreen letterbox where teal-and-amber anamorphic flares cross mountain ridges as wide metallic titles emerge.",
      tone: "Monumental theatrical scale, slow bass-driven tension, grand IMAX gravitas.",
      demo: {
        badge: "v2.0.0 Flagship Cinema Film",
        title: "CloudWeave 3033 · 60s Theatrical Brand Film",
        subtitle: "1080p 60fps · 4-layer hybrid (archival film montage, AI chroma-unmix, native type, Lyria 3.5 & Foley SFX)",
        button_label: "Inspect Hollywood IMAX Recipe",
        secondary_button_label: "Inspect Bottega Craft Recipe",
      },
    },
    "monument-valley-iso": {
      tagline: "Dusty rose skies framing mint-teal impossible towers as coral mechanisms turn 90 degrees and cast shifting geometric shadows.",
      tone: "Meditative architectural geometry, pastel surrealism, serene mechanical poise.",
    },
  };

  function resolveMedia(relPath) {
    if (!relPath) return "";
    if (/^https?:\/\//.test(relPath) || relPath.startsWith("/")) return relPath;
    return `${assetBase}${relPath}`;
  }

  function sanitizeDisplayText(str) {
    return String(str || "")
      .replace(/\s*→\s*/g, isEn ? " to " : " 至 ")
      .replace(/\s*←\s*/g, isEn ? " from " : " 返回 ")
      .replace(/[↗↑↓]/g, "");
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStyleDisplay(s) {
    const en = EN_STYLES[s.id] || {};
    const cat = state.data.categories.find((c) => c.id === s.category);
    const demoEn = en.demo || {};
    return {
      title: isEn ? s.name_en : s.name_zh,
      subTitle: isEn ? (cat ? cat.name_en : s.category) : s.name_en,
      categoryLabel: isEn ? (cat ? cat.name_en : s.category) : s.category_zh,
      tagline: isEn ? (en.tagline || s.tagline) : s.tagline,
      tone: isEn ? (en.tone || s.tone) : s.tone,
      orderPrompt: isEn
        ? `Use the "${s.id}" (${s.name_en}) recipe from promo-style-library v2.1.0 with HyperFrames to produce a 20s 1080p 60fps product launch video for "[Your Product]". First output the Step 1 Director's Blueprint & Act-by-Act Media/Audio Decision Table, lock cuts to ${s.music.bpm} BPM beats using the recipe's palette and motion rules, and render a verified MP4.`
        : s.order_prompt,
      demo: s.demo
        ? {
            ...s.demo,
            badge: isEn ? (demoEn.badge || "v2.0.0 Flagship Cinema Film") : (s.demo.badge || "v2.0.0 旗舰电影大片"),
            title: isEn ? (demoEn.title || s.demo.title) : s.demo.title,
            subtitle: isEn ? (demoEn.subtitle || s.demo.subtitle) : s.demo.subtitle,
            button_label: isEn ? (demoEn.button_label || UI.viewRecipe(s.name_en)) : (s.demo.button_label || UI.viewRecipe(s.name_zh)),
            secondary_button_label: isEn
              ? (demoEn.secondary_button_label || UI.viewRelated)
              : (s.demo.secondary_button_label || UI.viewRelated),
          }
        : null,
    };
  }

  /* ========================================================================
     5. Toast & Clipboard Helpers
     ======================================================================== */
  const els = {
    filterTabs: document.getElementById("filterTabs"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    galleryGrid: document.getElementById("galleryGrid"),
    showcaseFeatured: document.getElementById("showcaseFeatured"),
    showcaseGrid: document.getElementById("showcaseGrid"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    detailDrawer: document.getElementById("detailDrawer"),
    drawerStyleId: document.getElementById("drawerStyleId"),
    drawerContent: document.getElementById("drawerContent"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    copyOrderBtn: document.getElementById("copyOrderBtn"),
    copyIdBtn: document.getElementById("copyIdBtn"),
    openInstallModalBtn: document.getElementById("openInstallModalBtn"),
    installModalBackdrop: document.getElementById("installModalBackdrop"),
    installModalCloseBtn: document.getElementById("installModalCloseBtn"),
    toast: document.getElementById("toast"),
  };

  const state = {
    data: null,
    category: "all",
    query: "",
    activeStyle: null,
    installModalOpen: false,
  };

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toast) return;
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2200);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (_) {
      showToast(UI.copyFailed);
    }
  }

  /* ========================================================================
     6. 26 Bespoke Live Animated Mini Stages (Bilingual-Aware)
     ======================================================================== */
  function stageArt(content) {
    return `<svg class="stage-art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${content}</svg>`;
  }

  function renderMiniStage(id, scope = "card") {
    switch (id) {
      case "apple-keynote":
        return `
          <div class="stage stage-apple-keynote">
            <div class="ak-title">${isEn ? "Built for Pure Craft" : "为极致表达而生"}</div>
            <div class="ak-bento">
              <div class="ak-tile span-2">
                <div class="ak-sheen"></div>
                <span class="ak-chip">Bento Grid</span>
                <div>
                  <div class="ak-big">60fps</div>
                  <div class="ak-sub">${isEn ? "Obsidian Titanium Optics" : "曜石钛金光学质感"}</div>
                </div>
              </div>
              <div class="ak-tile">
                <div class="ak-big" style="font-size:15px;">Aa</div>
                <div class="ak-sub">${isEn ? "Zero-Noise Type" : "零噪点排版"}</div>
              </div>
              <div class="ak-tile">
                <div class="ak-big" style="font-size:14px;color:#2997ff;">PNG 2×</div>
                <div class="ak-sub">${isEn ? "Crisp Direct Export" : "一键高清直出"}</div>
              </div>
            </div>
          </div>`;

      case "nothing-tech":
        return `
          <div class="stage stage-nothing-tech">
            <div class="nt-frame">
              <div class="nt-top">
                <span>SYS // 01</span>
                <span class="nt-red-dot"></span>
              </div>
              <div class="nt-center">
                <div class="nt-word">GLYPH</div>
                <svg class="nt-glyph" viewBox="0 0 60 60" fill="none">
                  <circle cx="30" cy="30" r="22" stroke="#f4f4f0" stroke-width="2.5" stroke-dasharray="6 6"/>
                  <circle cx="30" cy="30" r="11" stroke="#d71921" stroke-width="2.5" stroke-dasharray="12 8"/>
                </svg>
              </div>
              <div class="nt-bars">
                <div class="nt-bar"></div>
                <div class="nt-bar"></div>
                <div class="nt-bar"></div>
              </div>
            </div>
          </div>`;

      case "linear-dark":
        return `
          <div class="stage stage-linear-dark">
            <div class="ln-panel">
              <div class="ln-beam"></div>
              <div class="ln-cmd">
                <span>${isEn ? "Create release cycle..." : "创建发布计划..."}</span>
                <span class="ln-kbd">⌘K</span>
              </div>
              <div class="ln-row active">
                <span class="ln-dot"></span>
                <span>${isEn ? "Sync milestones & changelog" : "自动同步里程碑与变更日志"}</span>
              </div>
              <div class="ln-row">
                <span class="ln-dot" style="background:#3e4352;"></span>
                <span>${isEn ? "Keyboard-first workspace" : "毫秒级键盘流工作区"}</span>
              </div>
            </div>
          </div>`;

      case "stripe-fluid":
        return `
          <div class="stage stage-stripe-fluid">
            <div class="sf-ribbon"></div>
            <div class="sf-card">
              <div class="sf-head">
                <span class="sf-num">$128,490</span>
                <span class="sf-badge">+34.8%</span>
              </div>
              <svg width="100%" height="44" viewBox="0 0 220 44" fill="none">
                <path class="sf-line" d="M4 38 C 42 36, 56 24, 96 22 C 138 20, 158 10, 216 4" stroke="#635bff" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            </div>
          </div>`;

      case "vercel-mono":
        return `
          <div class="stage stage-vercel-mono">
            <svg class="vm-prism" viewBox="0 0 36 32" fill="none">
              <path d="M18 2L34 30H2L18 2Z" fill="#ffffff"/>
            </svg>
            <div class="vm-headline">Develop. Preview. Ship.</div>
            <div class="vm-term">
              <span class="vm-dot"></span>
              <span>Ready · Deployed in 28ms</span>
            </div>
          </div>`;

      case "duolingo-launch":
        return `
          <div class="stage stage-duolingo-launch">
            <div class="dl-xp">★ +10 XP</div>
            <div class="dl-fan">
              <div class="dl-card c1"><span>${isEn ? "Spark" : "闪耀"}</span></div>
              <div class="dl-card c2"><span>${isEn ? "Got it!" : "认识!"}</span></div>
              <div class="dl-card c3"><span>${isEn ? "Streak" : "雀跃"}</span></div>
            </div>
            <div class="dl-btn">${isEn ? "Keep Combo" : "继续连击"}</div>
          </div>`;

      case "notion-editorial":
        return `
          <div class="stage stage-notion-editorial">
            <div class="ne-page">
              <span class="ne-tag">/workspace</span>
              <div class="ne-title">${isEn ? 'Write with <span class="ne-hl">Clarity</span>' : '让想法<span class="ne-hl">清晰落笔</span>'}</div>
              <div class="ne-lines">
                <div class="ne-line" style="width:92%;"></div>
                <div class="ne-line" style="width:70%;"></div>
              </div>
            </div>
          </div>`;

      case "figma-playful":
        return `
          <div class="stage stage-figma-playful">
            <div class="fp-box">
              <span class="fp-handle tl"></span>
              <span class="fp-handle tr"></span>
              <span class="fp-handle bl"></span>
              <span class="fp-handle br"></span>
              ${isEn ? "Live Canvas" : "实时共创画布"}
              <span class="fp-dim">1920 × 1080</span>
            </div>
            <div class="fp-cursor c1">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none"><path d="M1 1L11 6L6 7.5L4.5 13L1 1Z" fill="#9747FF"/></svg>
              <span class="fp-name" style="background:#9747FF;">Alex</span>
            </div>
            <div class="fp-cursor c2">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none"><path d="M1 1L11 6L6 7.5L4.5 13L1 1Z" fill="#FF7262"/></svg>
              <span class="fp-name" style="background:#FF7262;">Mia</span>
            </div>
          </div>`;

      case "muji-tactile":
        return `
          <div class="stage stage-muji-tactile">
            <div class="mj-seal"></div>
            <div class="mj-text">${isEn ? "JUST ENOUGH" : "恰到好处的日常"}</div>
            <div class="mj-thread"></div>
            <div class="mj-sub">RAW LINEN · QUIET CRAFT</div>
          </div>`;

      case "aesop-minimal":
        return `
          <div class="stage stage-aesop-minimal">
            <div class="ae-left">
              <div class="ae-folio">FOLIO IV</div>
              <div class="ae-mask">
                <div class="ae-title">${isEn ? "Quiet Objects<br/>in Form" : "克制而沉静的<br/>器物叙事"}</div>
              </div>
              <div class="ae-folio" style="color:#8b8577;">Botanical &amp; Form</div>
            </div>
            <div class="ae-right">
              <div class="ae-bottle"><div class="ae-label"></div></div>
            </div>
          </div>`;

      case "airbnb-warm":
        return `
          <div class="stage stage-airbnb-warm">
            <div class="ab-stack">
              <div class="ab-back"></div>
              <div class="ab-card">
                <div class="ab-img">
                  <span class="ab-heart">♥</span>
                </div>
                <div class="ab-row">
                  <span>${isEn ? "Coastal Cabin Light" : "海边木屋晨光"}</span>
                  <span class="ab-rate">★ 4.98</span>
                </div>
              </div>
            </div>
          </div>`;

      case "nike-kinetic":
        return `
          <div class="stage stage-nike-kinetic">
            <div class="nk-strip">BREAK LIMITS · MOVE FAST · ZERO HESITATION</div>
            <div class="nk-punch">JUST SHIP.</div>
            <div class="nk-sub">136 BPM · HIGH IMPACT</div>
          </div>`;

      case "hermes-atelier":
        return stageArt(`
          <defs>
            <linearGradient id="silk-${scope}" x2="0" y2="1">
              <stop stop-color="#A43D10"/><stop offset=".28" stop-color="#F37021"/>
              <stop offset=".52" stop-color="#FFAA60"/><stop offset=".86" stop-color="#F37021"/>
              <stop offset="1" stop-color="#A43D10"/>
            </linearGradient>
            <path id="ribbon-${scope}" d="M-36 54 C82 122 127 -32 203 13 S312 63 446 -13 M-50 271 C86 141 136 188 207 225 S353 256 453 141"/>
          </defs>
          <rect width="400" height="250" fill="#FAF6F0"/>
          <g class="atelier-silk" fill="none">
            <use href="#ribbon-${scope}" stroke="url(#silk-${scope})" stroke-width="38"/>
            <use href="#ribbon-${scope}" stroke="#E7BD86" stroke-width="1.5" stroke-dasharray="5 3"/>
            <path d="M-35 13 Q43 132 143 12 T421 26 M-22 241 Q109 261 215 196 T429 219" stroke="#F37021" stroke-width="3"/>
          </g>
          <g fill="#2C1E16" text-anchor="middle">
            <text x="200" y="137" font-family="Baskerville, Georgia, serif" font-size="62" font-style="italic">Atelier</text>
            <text x="202" y="163" font-size="10" letter-spacing="4">CUIR &amp; SOIE</text>
          </g>`);

      case "chanel-monochrome":
        return stageArt(`
          <defs>
            <linearGradient id="satin-${scope}" x2="1" y2=".4">
              <stop stop-color="#0B0B0B"/><stop offset=".5" stop-color="#242424"/><stop offset="1" stop-color="#0B0B0B"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="#0B0B0B"/>
          <g class="couture-film">
            <path d="M0 0H180L38 250H0ZM400 0H350L219 250H400Z" fill="url(#satin-${scope})"/>
            <path d="M0 0H75L0 138ZM400 110V250H325Z" fill="#FFFFFF"/>
            <g text-anchor="middle" fill="#FFFFFF">
              <text x="205" y="133" font-size="31" font-weight="500" letter-spacing="10">COUTURE</text>
              <text x="202" y="161" font-size="9" letter-spacing="4">PARIS</text>
              <circle cx="200" cy="79" r="4"/>
            </g>
          </g>
          <g stroke="#C9A96E" fill="none">
            <path d="M42 37V213M358 37V213"/>
            <path class="couture-rule" d="M42 37H358M42 213H358"/>
          </g>`);

      case "bottega-craft":
        return stageArt(`
          <defs>
            <linearGradient id="leather-${scope}">
              <stop stop-color="#00331F"/><stop offset=".12" stop-color="#004F30"/>
              <stop offset=".46" stop-color="#229061"/><stop offset=".78" stop-color="#006B3C"/>
              <stop offset="1" stop-color="#00331F"/>
            </linearGradient>
            <pattern id="weave-${scope}" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <g fill="url(#leather-${scope})">
                <rect width="64" height="31" rx="2"/>
                <rect y="32" width="64" height="31" rx="2"/>
                <g transform="translate(64 0) rotate(90)">
                  <rect width="32" height="31" rx="1"/>
                  <rect x="32" y="32" width="32" height="31" rx="1"/>
                </g>
              </g>
            </pattern>
          </defs>
          <rect width="400" height="250" fill="#00331F"/>
          <rect class="craft-leather" x="-24" y="-24" width="448" height="298" fill="url(#weave-${scope})"/>
          <rect x="25" y="166" width="171" height="53" fill="#F3EEDF"/>
          <text x="39" y="199" fill="#112D23" font-family="Optima, Georgia, serif" font-size="21">Intrecciato</text>
          <text x="166" y="197" font-size="10" fill="#112D23">01</text>`);

      case "lululemon-motion":
        return stageArt(`
          <defs>
            <linearGradient id="stretch-${scope}" x2=".2" y2="1">
              <stop stop-color="#FFFCF8"/><stop offset=".54" stop-color="#EEC8BD"/><stop offset="1" stop-color="#B77770"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="#F6F2EB"/>
          <g class="motion-fabric" fill="url(#stretch-${scope})">
            <path d="M-40 142 C185 310 219 33 441 52 V300 H-40Z"/>
            <path d="M-40 238 C170 97 302 263 441 83 V300 H-40Z"/>
            <path d="M-40 252 C167 127 224 345 441 145 V300 H-40Z"/>
          </g>
          <path class="motion-thread" d="M-40 156 C170 273 247 14 440 86" stroke="#D31334" stroke-width="3" fill="none"/>
          <text x="33" y="100" font-size="60" letter-spacing="-3" font-weight="500" fill="#312D2C">breathe<tspan fill="#D31334">.</tspan></text>`);

      case "uniqlo-lifewear":
        return stageArt(`
          <rect width="400" height="250" fill="#FFFFFF"/>
          <path d="M260 0V250M0 180H400" stroke="#DADAD8"/>
          <g fill="#161616" font-weight="bold" font-size="67" letter-spacing="-4">
            <text x="24" y="86">Light.</text>
            <text x="24" y="149">Warm.</text>
          </g>
          <text x="28" y="222" font-size="13" letter-spacing="2" font-weight="bold">DAILY LAYERS</text>
          <path fill="#F1F1EF" d="M260 0H400V180H260Z"/>
          <path fill="#E60012" d="M260 180H400V250H260Z"/>
          <g>
            <path class="life-tile" fill="#E60012" d="M260 0H400V110H260Z"/>
            <path class="life-tile" fill="#161616" d="M330 110H400V180H330Z"/>
            <path class="life-tile" fill="#FFFFFF" d="M330 180H400V250H330Z"/>
          </g>`);

      case "jacquemus-sunlit":
        return stageArt(`
          <rect width="400" height="250" fill="#9AC9D9"/>
          <circle class="riviera-sun" cx="104" cy="102" r="65" fill="#FFE994"/>
          <path d="M0 125H400V250H0Z" fill="#EED1A2"/>
          <path d="M180 199V0H400V199H346V108A57 57 0 0 0 232 108V199Z" fill="#C45C39"/>
          <path d="M232 199V108A57 57 0 0 1 326 65Q251 41 251 122V199Z" fill="#873F2A"/>
          <path d="M0 199H400V250H0Z" fill="#FFF2D7"/>
          <path d="M180 199H232L144 250H92ZM346 199H400V250H258Z" fill="#EED1A2"/>
          <path d="M266 199H313L281 213H234Z" fill="#873F2A"/>
          <g class="riviera-bag">
            <path d="M276 169V157A13 13 0 0 1 302 157V169" fill="none" stroke="#873F2A" stroke-width="5"/>
            <path d="M271 166H307L313 199H265Z" fill="#C45C39"/>
            <path d="M271 166H307L303 181H275Z" fill="#873F2A"/>
          </g>
          <text x="26" y="168" font-size="20" letter-spacing="4" font-weight="bold" fill="#873F2A">SOLEIL</text>`);

      case "hoyoverse-anime":
        return stageArt(`
          <defs>
            <radialGradient id="nebula-${scope}" cx=".72" cy=".48" r=".72">
              <stop stop-color="#73C9FA"/><stop offset=".48" stop-color="#20386B"/><stop offset="1" stop-color="#0B1434"/>
            </radialGradient>
            <pattern id="stars-${scope}" width="89" height="67" patternUnits="userSpaceOnUse">
              <path fill="#FFF7DE" d="M23 11l1 4 3 1-3 1-1 4-1-4-3-1 3-1Z"/>
              <circle cx="65" cy="49" r=".9" fill="#E8C574"/>
              <circle cx="14" cy="40" r=".6" fill="#73C9FA"/>
            </pattern>
          </defs>
          <rect width="400" height="250" fill="url(#nebula-${scope})"/>
          <path fill="url(#stars-${scope})" d="M0 0H400V250H0Z M40 47V163H173V47Z" fill-rule="evenodd"/>
          <path d="M0 196L76 159 138 202 232 140 285 165 362 120 400 141V250H0" fill="#20386B"/>
          <path d="M0 178L98 211 149 191 240 215 400 155V250H0" fill="#0B1434"/>
          <g stroke="#E8C574" fill="none">
            <circle cx="287" cy="122" r="91" stroke-dasharray="1 6"/>
            <path class="star-emblem" d="M287 23L386 122 287 221 188 122Z M287 32L377 122 287 212 197 122Z"/>
          </g>
          <path fill="#FFF7DE" d="M287 60Q292 115 327 122Q292 129 287 184Q282 129 247 122Q282 115 287 60"/>
          <g class="star-portrait">
            <path d="M287 43L366 122 287 201 208 122Z" fill="#0B1434"/>
            <circle cx="287" cy="117" r="48" fill="#E8C574"/>
            <path fill="#6958A2" d="M264 125Q243 99 268 84Q299 64 312 103Q313 132 344 138L316 141 325 151 288 190 245 151Z"/>
            <path fill="#FFF7DE" d="M266 103L281 94 299 111 285 134 296 151 264 149 276 134 266 130 266 122 260 120Z"/>
            <path fill="#0B1434" d="M260 109Q267 72 295 87Q320 92 308 129L286 106 289 119 274 101Z M240 154L275 134 287 149 295 135 332 155 287 201Z"/>
            <path fill="#E8C574" d="M305 91l3 8 8 3-8 2-3 9-3-9-8-2 8-3Z M287 150l5 9-5 9-5-9Z"/>
          </g>
          <g fill="#E8C574" text-anchor="middle">
            <path d="M101 59l3 12 10 3-10 3-3 12-3-12-10-3 10-3Z"/>
            <text x="103" y="128" fill="#FFF7DE" font-family="Georgia, serif" font-size="32" letter-spacing="3">ASTRA</text>
            <text x="103" y="151" font-size="9" letter-spacing="3">CHAPTER 01</text>
          </g>`);

      case "supercell-arcade":
        return stageArt(`
          <rect width="400" height="250" fill="#1161ED"/>
          <path fill="#44D9FF" d="M0 37L200 129 0 86ZM0 157L200 129 0 206ZM122 0L200 129 73 0ZM286 0L200 129 358 0Z"/>
          <path fill="#FFDF30" d="M400 0L308 0 189 250H400Z"/>
          <path fill="#FF922E" d="M400 59L215 135 400 103ZM400 168L215 135 400 219Z"/>
          <path fill="#FFFFFF" d="M70 45l5 17 16 4-16 5-5 17-5-17-15-5 15-4ZM316 66l4 13 12 3-12 4-4 13-4-13-12-4 12-3Z"/>
          <g class="arcade-cup" stroke="#102249" stroke-width="6" stroke-linejoin="round">
            <path fill="none" d="M165 62H133Q133 102 172 101M235 62H267Q267 102 228 101"/>
            <path fill="#FF922E" d="M193 110H207V129H225V143H175V129H193Z"/>
            <path fill="#FFDF30" d="M154 45H246L239 86Q231 118 200 118T161 86Z"/>
            <path fill="#FF922E" stroke="none" d="M200 58L206 73 222 74 210 85 213 101 200 92 187 101 190 85 178 74 194 73Z"/>
            <path stroke="#FFFFFF" stroke-width="4" d="M166 53H190"/>
          </g>
          <g transform="rotate(-5 200 169)" text-anchor="middle" font-size="55" font-weight="1000" font-family="Impact, Arial Black, sans-serif">
            <g class="arcade-score" stroke="#102249" stroke-width="10" paint-order="stroke" stroke-linejoin="round">
              <text x="200" y="196" fill="#102249">COMBO ×3</text>
              <text x="200" y="190" fill="#FFFFFF">COMBO ×3</text>
            </g>
          </g>`);

      case "cyberpunk-aaa":
        return stageArt(`
          <defs>
            <pattern id="mesh-${scope}" width="25" height="25" patternUnits="userSpaceOnUse">
              <path d="M0 25V0H25" fill="none" stroke="#192733" stroke-width="1.5"/>
            </pattern>
            <pattern id="ticker-${scope}" width="23" height="32" patternUnits="userSpaceOnUse">
              <path d="M0 2H20M0 10H13M0 18H17M0 26H6" stroke="#54E5F8" stroke-width="2"/>
            </pattern>
          </defs>
          <rect width="400" height="250" fill="#090D12"/>
          <rect width="400" height="250" fill="url(#mesh-${scope})"/>
          <path fill="#FCEE0A" d="M0 0H183L152 45H0Z"/>
          <text x="23" y="35" font-family="monospace" font-weight="bold" font-size="11">SYS // ONLINE</text>
          <rect class="sector-data" x="368" y="-8" width="21" height="314" fill="url(#ticker-${scope})" opacity=".65"/>
          <path fill="#FCEE0A" d="M256 217H400V250H234Z"/>
          <g fill="#192733" stroke="#526571">
            <path d="M225 165V134H243V112H262V84H274V63H282V95H295V130H305V104H319V140H332V165Z"/>
            <path stroke="#54E5F8" d="M270 104V138M277 88V116M310 115V129M248 124V132"/>
          </g>
          <g fill="none" stroke="#FCEE0A">
            <circle cx="277" cy="125" r="65" stroke-dasharray="4 6.21"/>
            <circle class="sector-ring" cx="277" cy="125" r="71" stroke-width="4" stroke-dasharray="26 85.53"/>
            <path d="M277 45V74M277 176V205M197 125H226M328 125H357M267 125H287M277 115V135"/>
          </g>
          <g class="sector-type" font-family="Impact, Arial Black, sans-serif" font-weight="900" fill="#FCEE0A" font-size="40">
            <text x="22" y="118">SECTOR</text><text x="22" y="165" font-size="51">07</text>
          </g>
          <text x="25" y="198" font-family="monospace" letter-spacing="2" font-size="10" fill="#DDE9E9">NIGHT DISTRICT</text>`);

      case "nintendo-direct":
        return stageArt(`
          <rect width="400" height="250" fill="#FFFFFF"/>
          <path d="M0 31H118L136 49 118 67H0Z" fill="#E60012"/>
          <text x="25" y="54" fill="#FFFFFF" font-weight="bold" font-size="15">2 PLAYERS</text>
          <rect x="28" y="79" width="344" height="134" rx="15" fill="#99DEFF"/>
          <circle cx="331" cy="111" r="18" fill="#FFD653"/>
          <path fill="#FFFFFF" d="M38 128Q39 112 54 114Q70 82 91 115Q107 112 109 128ZM239 111Q240 102 250 103Q263 80 274 103Q287 101 289 111Z"/>
          <path fill="#58BC74" d="M29 186H154V213H43Q28 213 28 198ZM186 166H281V213H186ZM312 151H372V198Q372 213 357 213H312Z"/>
          <path stroke="#FFFFFF" stroke-width="4" d="M28 186H154M186 166H281M312 151H372"/>
          <path stroke="#20252B" stroke-width="3" d="M328 149V103"/>
          <path fill="#E60012" d="M330 103L354 111 330 119Z"/>
          <g class="play-jump">
            <rect x="97" y="152" width="34" height="32" rx="11" fill="#E60012"/>
            <path stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" d="M113 163V169M122 163V169"/>
          </g>
          <g class="play-jump second">
            <rect x="214" y="132" width="34" height="32" rx="11" fill="#FFD653"/>
            <path stroke="#20252B" stroke-width="4" stroke-linecap="round" d="M230 143V149M239 143V149"/>
          </g>
          <text x="365" y="59" text-anchor="end" font-size="29" font-weight="900" letter-spacing="-1" fill="#20252B">CO-OP HOP</text>
          <g class="play-wipe" fill="#E60012">
            <path d="M0 0H355L449 125 355 250H0L94 125Z"/>
            <path fill="#FFFFFF" d="M178 88H203L240 125 203 162H178L215 125Z"/>
          </g>`);

      case "little-prince-storybook":
        return stageArt(`
          <defs>
            <path id="spark-${scope}" d="M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8Z"/>
            <linearGradient id="night-${scope}" x2="0" y2="1">
              <stop stop-color="#1B2845"/><stop offset="1" stop-color="#324D78"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="url(#night-${scope})"/>
          <path d="M-18 128Q110 15 186 53T427 44" fill="none" stroke="#FFF2CF" stroke-dasharray="1 6" opacity=".52"/>
          <g class="book-stars" fill="#F2C14E">
            <use href="#spark-${scope}" x="55" y="61"/>
            <use href="#spark-${scope}" x="216" y="94"/>
            <use href="#spark-${scope}" x="325" y="50"/>
            <circle cx="162" cy="36" r="2"/><circle cx="28" cy="178" r="1.5"/>
            <circle cx="235" cy="129" r="1.7"/><circle cx="344" cy="106" r="1.5"/>
          </g>
          <g class="book-stars late" fill="#FFF2CF">
            <use href="#spark-${scope}" x="361" y="136"/>
            <use href="#spark-${scope}" x="73" y="170"/>
            <use href="#spark-${scope}" x="248" y="41"/>
            <circle cx="187" cy="158" r="1.5"/><circle cx="35" cy="125" r="1.5"/>
            <circle cx="92" cy="39" r="1.8"/><circle cx="378" cy="65" r="2"/>
          </g>
          <path d="M44 261Q233 76 438 220V260Z" fill="#1B2845" stroke="#F2C14E" stroke-width="2"/>
          <path d="M82 245Q234 104 410 207" fill="none" stroke="#F2C14E" stroke-dasharray="2 5" opacity=".5"/>
          <g class="book-rose">
            <path d="M274 160Q266 138 282 113" fill="none" stroke="#9DAF7A" stroke-width="2.5"/>
            <path fill="#9DAF7A" d="M273 149Q271 132 249 132Q257 151 273 149M274 141Q299 140 304 122Q281 122 274 141"/>
            <path fill="#D94E4E" d="M280 119Q255 111 260 89L269 93Q279 73 296 89L302 87Q305 114 280 119"/>
            <path fill="none" stroke="#F2C14E" stroke-width="1.4" d="M262 91Q286 96 287 114M268 94Q274 82 288 91Q296 100 281 101M301 90Q292 93 285 107"/>
          </g>
          <text x="66" y="130" font-family="Georgia, serif" font-style="italic" font-size="49" fill="#FFF2CF">B612</text>
          <path d="M65 141Q114 137 163 142" fill="none" stroke="#F2C14E"/>`);

      case "ghibli-pastoral":
        return stageArt(`
          <defs>
            <linearGradient id="sky-${scope}" x2="0" y2="1">
              <stop stop-color="#4A90D9"/><stop offset=".75" stop-color="#D3F2F4"/>
            </linearGradient>
            <path id="sprig-${scope}" d="M0 0Q-1 -27 -15 -40Q-6 -25 -6 -12L-21 -25L-7 -4Z"/>
          </defs>
          <rect width="400" height="250" fill="url(#sky-${scope})"/>
          <g class="summer-cloud" fill="#FFFDF7">
            <path d="M-28 116Q0 96 31 100Q38 78 62 84Q76 56 103 74Q125 67 135 88Q169 83 181 111Z"/>
            <path d="M117 126Q120 103 158 102Q152 82 177 79Q181 59 202 65Q193 40 221 41Q237 12 265 33Q294 29 293 55Q326 48 329 84Q348 76 357 96Q401 89 436 124Z"/>
            <path fill="#B5DCEF" d="M123 124Q145 108 168 112Q176 94 193 100Q205 76 225 90Q253 75 272 96Q294 82 322 105Q350 93 372 114L430 124ZM198 69Q215 60 223 71Q238 55 260 64Q247 57 240 46Q232 64 214 53Z"/>
            <path d="M161 127Q183 107 215 114Q233 93 263 112Q283 107 296 123Z"/>
          </g>
          <path d="M0 147L51 122 79 133 131 111 158 118 191 102 234 130 293 115 329 135 376 110 400 116V220H0Z" fill="#609CA2"/>
          <path d="M0 128Q115 142 201 166Q307 119 400 136V250H0Z" fill="#6BAA75"/>
          <path d="M0 158Q139 127 222 168Q341 197 400 173V250H0Z" fill="#D4E99A"/>
          <g fill="#427F83">
            <path d="M113 161Q116 64 128 157ZM132 158Q139 72 145 159ZM207 159Q215 70 223 159Z"/>
            <path d="M148 161V132L163 117 202 132V161Z"/>
          </g>
          <path d="M146 160V133L161 117 176 132V160ZM178 135H200V160H178Z" fill="#FFFDF7"/>
          <path fill="#C86649" d="M139 137L160 113H190L208 135H175L160 119 145 137Z"/>
          <path d="M155 160V144H165V160M183 141H193V151H183Z" fill="#427F83"/>
          <path fill="#FFFDF7" d="M152 159Q226 166 179 182Q122 199 285 226L205 224Q95 194 167 178Q211 167 152 159"/>
          <path fill="#6BAA75" d="M0 174Q115 173 213 214Q309 180 400 163V250H0Z"/>
          <g class="summer-light" fill="#D4E99A">
            <ellipse cx="63" cy="195" rx="44" ry="4"/><ellipse cx="112" cy="205" rx="18" ry="3"/>
            <ellipse cx="316" cy="209" rx="62" ry="5"/><ellipse cx="366" cy="189" rx="22" ry="3"/>
          </g>
          <path d="M0 208Q123 253 260 226T400 205V250H0Z" fill="#427F83"/>
          <g class="summer-grass" fill="#427F83">
            ${Array.from({ length: 24 }, (_, i) => `<use href="#sprig-${scope}" transform="translate(${i * 18} 252) scale(${i % 2 ? -0.9 : 1} ${0.7 + (i % 5) * 0.14})"/>`).join("")}
          </g>
          <path d="M48 50q6 -2 9 4q2 -7 9 -7M76 41q4 -1 6 3q2 -5 6 -5M97 55q5 -1 7 3q2 -6 8 -5" fill="none" stroke="#1B2845" stroke-width="1.6"/>`);

      case "hollywood-imax":
        return stageArt(`
          <defs>
            <linearGradient id="metal-${scope}" x2="0" y2="1">
              <stop stop-color="#E6EEF3"/><stop offset=".47" stop-color="#D1B57E"/>
              <stop offset=".51" stop-color="#FFF4DC"/><stop offset="1" stop-color="#D1B57E"/>
            </linearGradient>
            <radialGradient id="ember-${scope}">
              <stop stop-color="#FFF4DC"/><stop offset=".17" stop-color="#E07A2F"/>
              <stop offset="1" stop-color="#E07A2F" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="summit-${scope}" x2="0" y2="1">
              <stop stop-color="#0A1118"/><stop offset=".48" stop-color="#173144"/>
              <stop offset=".74" stop-color="#38BDF8"/><stop offset="1" stop-color="#0A1118"/>
            </linearGradient>
          </defs>
          <rect width="400" height="250" fill="#000000"/>
          <svg class="scope-window" y="41.318" width="400" height="167.364" overflow="hidden">
            <rect width="400" height="167.364" fill="url(#summit-${scope})"/>
            <g class="epic-flare" fill="url(#ember-${scope})">
              <ellipse cx="224" cy="113" rx="176" ry="54"/>
              <ellipse cx="224" cy="113" rx="176" ry="2"/>
            </g>
            <path d="M0 65L28 78 56 76 93 104 109 99 175 122 226 124 252 114 275 117 305 94 327 99 380 58 400 71V167.364H0Z" fill="#173144"/>
            <path d="M0 88L43 114 89 109 130 135 184 125 220 138 276 119 308 118 359 92 400 103V167.364H0Z" fill="#0A1118"/>
            <path d="M0 65L28 78 56 76 93 104M305 94L327 99 380 58 400 71" fill="none" stroke="#38BDF8" opacity=".65"/>
            <g class="epic-title" fill="url(#metal-${scope})" text-anchor="middle" font-family="Georgia, serif">
              <text x="205" y="81" font-size="35" letter-spacing="10">HORIZON</text>
            </g>
          </svg>`);

      case "monument-valley-iso":
        return stageArt(`
          <rect width="400" height="250" fill="#EAC9CF"/>
          <circle cx="305" cy="67" r="31" fill="#FFF4DD"/>
          <path class="iso-shadow" d="M66 175L142 145 232 153 296 167 364 207 268 229 158 219Z" fill="#AE8FA7"/>
          <path fill="#548F96" d="M141 74L176 94V186L141 166Z"/>
          <path fill="#91CFC4" d="M176 94L211 74V166L176 186Z"/>
          <path fill="#FFF4DD" d="M141 74L176 54 211 74 176 94Z"/>
          <path fill="#548F96" d="M185 116V103C185 88 202 78 202 93V106Z"/>
          <path fill="#ED866B" d="M185 116L202 106 269 145 252 155Z"/>
          <path fill="#AE8FA7" d="M185 116L252 155V162L185 123Z"/>
          <path fill="#548F96" d="M228 141L266 163V221L228 199Z"/>
          <path fill="#91CFC4" d="M266 163L304 141V199L266 221Z"/>
          <path fill="#FFF4DD" d="M228 141L266 119 304 141 266 163Z"/>
          <g transform="matrix(1 .57735 -1 .57735 266 141)">
            <circle r="24" fill="#91CFC4"/>
            <g class="iso-turn">
              <rect x="-33" y="-8" width="66" height="16" rx="2" fill="#ED866B"/>
              <circle r="4.5" fill="#FFF4DD"/>
            </g>
          </g>
          <path fill="#91CFC4" d="M96 187L176 94V186L96 232Z"/>
          <path fill="#548F96" d="M61 167L96 187V232L61 212Z"/>
          ${Array.from({ length: 8 }, (_, i) => `
            <g transform="translate(${61 + i * 10} ${167 - i * 11.625})">
              <path fill="#548F96" d="M10 -5.8L45 14.2V8.375L10 -11.625Z"/>
              <path fill="#FFF4DD" d="M0 0L35 20 45 14.2 10 -5.8Z"/>
            </g>`).join("")}
          <path d="M176 72V33" stroke="#548F96" stroke-width="2"/>
          <path fill="#ED866B" d="M177 33L201 40 177 47Z"/>`);

      default:
        return `<div class="stage" style="background:#161615;color:#fff;">${escapeHtml(id)}</div>`;
    }
  }

  /* ========================================================================
     7. Filter, Gallery & Live Showcase Renderers
     ======================================================================== */
  function renderFilters() {
    els.filterTabs.innerHTML = state.data.categories
      .map((cat) => {
        const active = state.category === cat.id ? " active" : "";
        const label = isEn ? cat.name_en : cat.name_zh;
        return `<button class="filter-tab${active}" type="button" role="tab" aria-selected="${state.category === cat.id}" data-cat="${escapeHtml(cat.id)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    els.filterTabs.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderFilters();
        renderGallery();
      });
    });
  }

  function getFilteredStyles() {
    const q = state.query.trim().toLowerCase();
    return state.data.styles.filter((s) => {
      const matchCat = state.category === "all" || s.category === state.category;
      if (!matchCat) return false;
      if (!q) return true;
      const d = getStyleDisplay(s);
      const haystack = [
        s.id,
        s.name_zh,
        s.name_en,
        s.category,
        state.data.categories.find((cat) => cat.id === s.category)?.name_en,
        s.category_zh,
        s.tagline,
        d.tagline,
        s.tone,
        d.tone,
        String(s.music.bpm),
        s.music.genre,
        ...(s.use_cases || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderGallery() {
    const list = getFilteredStyles();
    els.galleryGrid.dataset.category = state.category;
    if (!list.length) {
      els.galleryGrid.innerHTML = `<div class="empty-state"><p>${escapeHtml(UI.empty)}</p></div>`;
      return;
    }

    els.galleryGrid.innerHTML = list
      .map((s) => {
        const d = getStyleDisplay(s);
        const swatches = s.palette
          .slice(0, 5)
          .map((p) => {
            const label = isEn ? `${p.name} ${p.hex}` : `${p.role} ${p.hex}`;
            return `<span class="swatch-dot" style="background:${escapeHtml(p.hex)}" title="${escapeHtml(label)}"></span>`;
          })
          .join("");

        const demoBadge = s.demo
          ? `<span class="demo-pill"><span class="demo-pill-dot"></span>${escapeHtml(s.demo.featured ? UI.featuredBadge : UI.liveBadge)}</span>`
          : "";

        return `
          <article class="style-card" tabindex="0" role="button" aria-label="${escapeHtml(UI.ariaInspect(d.title))}" data-id="${escapeHtml(s.id)}">
            <div class="stage-wrap">
              ${renderMiniStage(s.id)}
              ${demoBadge}
            </div>
            <div class="card-body">
              <div class="card-head">
                <div class="card-title-group">
                  <h3 class="card-title">${escapeHtml(d.title)}</h3>
                  <span class="card-en">${escapeHtml(d.subTitle)}</span>
                </div>
              </div>
              <p class="card-tagline">${escapeHtml(sanitizeDisplayText(d.tagline))}</p>
              <div class="card-footer">
                <div class="swatches-mini" aria-label="${escapeHtml(UI.ariaPalette)}">${swatches}</div>
                <div class="card-meta-right">
                  <span class="bpm-tag">${escapeHtml(s.music.bpm)} BPM</span>
                  <span class="inspect-hint"><span>${escapeHtml(UI.inspectCard)}</span>${ICON_ARROW_RIGHT}</span>
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    els.galleryGrid.querySelectorAll(".style-card").forEach((card) => {
      const open = () => openDrawer(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderShowcase() {
    const demoStyles = state.data.styles.filter((s) => s.demo);
    const featuredDemo = demoStyles.find((s) => s.demo && s.demo.featured && !s.demo.featured_duplicate);
    const gridDemos = demoStyles.filter((s) => s.demo && !s.demo.featured);

    if (featuredDemo) {
      const fd = getStyleDisplay(featuredDemo).demo;
      const secondaryBtn = fd.secondary_style_id
        ? `<button class="btn-pill" type="button" data-open-style="${escapeHtml(fd.secondary_style_id)}">${escapeHtml(fd.secondary_button_label)}</button>`
        : "";
      els.showcaseFeatured.innerHTML = `
        <div class="showcase-featured-card">
          <div class="video-frame">
            <video controls playsinline preload="metadata" poster="${escapeHtml(resolveMedia(fd.poster))}?v=${escapeHtml(state.data.version)}">
              <source src="${escapeHtml(resolveMedia(fd.video))}?v=${escapeHtml(state.data.version)}" type="video/mp4" />
              ${escapeHtml(UI.unsupportedVideo)}
            </video>
          </div>
          <div class="showcase-featured-info">
            <div class="showcase-featured-copy">
              <div class="featured-badge"><span class="demo-pill-dot"></span>${escapeHtml(fd.badge)}</div>
              <h3>${escapeHtml(fd.title)}</h3>
              <p>${escapeHtml(fd.subtitle)} · ${escapeHtml(fd.duration)}</p>
            </div>
            <div class="showcase-actions">
              <button class="btn-pill" type="button" data-open-style="${escapeHtml(featuredDemo.id)}">${escapeHtml(fd.button_label)}</button>
              ${secondaryBtn}
            </div>
          </div>
        </div>`;
    } else {
      els.showcaseFeatured.innerHTML = "";
    }

    els.showcaseGrid.innerHTML = gridDemos
      .map((s) => {
        const d = getStyleDisplay(s).demo;
        return `
          <div class="showcase-card">
            <div class="video-frame">
              <video controls playsinline preload="metadata" poster="${escapeHtml(resolveMedia(d.poster))}?v=${escapeHtml(state.data.version)}">
                <source src="${escapeHtml(resolveMedia(d.video))}?v=${escapeHtml(state.data.version)}" type="video/mp4" />
                ${escapeHtml(UI.unsupportedVideo)}
              </video>
            </div>
            <div class="showcase-info">
              <div>
                <h3>${escapeHtml(d.title)}</h3>
                <p>${escapeHtml(d.subtitle)} · ${escapeHtml(d.duration)}</p>
              </div>
              <button class="btn-pill" type="button" data-open-style="${escapeHtml(s.id)}">${escapeHtml(d.button_label)}</button>
            </div>
          </div>`;
      })
      .join("");

    [els.showcaseFeatured, els.showcaseGrid].forEach((container) => {
      container.querySelectorAll("[data-open-style]").forEach((btn) => {
        btn.addEventListener("click", () => openDrawer(btn.dataset.openStyle));
      });
    });
  }

  /* ========================================================================
     8. Detail Slide-Over Drawer & Install Skill Modal
     ======================================================================== */
  function openDrawer(styleId) {
    const s = state.data.styles.find((item) => item.id === styleId);
    if (!s) return;
    const d = getStyleDisplay(s);
    const wasOpen = Boolean(state.activeStyle);
    state.activeStyle = s;
    els.drawerStyleId.textContent = `styles/${s.id}.json`;

    const mediaBlock = d.demo
      ? `
        <div class="drawer-section">
          <h3>${escapeHtml(UI.drawerDemoHeading)} <span class="drawer-hint">${escapeHtml(d.demo.duration)} · 1080p 60fps</span></h3>
          <div class="drawer-video-box">
            <video controls playsinline preload="metadata" poster="${escapeHtml(resolveMedia(d.demo.poster))}?v=${escapeHtml(state.data.version)}">
              <source src="${escapeHtml(resolveMedia(d.demo.video))}?v=${escapeHtml(state.data.version)}" type="video/mp4" />
            </video>
          </div>
        </div>`
      : `<div class="drawer-stage">${renderMiniStage(s.id, "drawer")}</div>`;

    const paletteHtml = s.palette
      .map(
        (p) => `
        <button class="swatch-card" type="button" data-copy-hex="${escapeHtml(p.hex)}">
          <span class="swatch-chip" style="background:${escapeHtml(p.hex)}"></span>
          <span class="swatch-info">
            <span class="swatch-hex">${escapeHtml(p.hex)}</span>
            <span class="swatch-role">${escapeHtml(isEn ? p.name : p.role)}</span>
          </span>
        </button>`
      )
      .join("");

    const storyboardHtml = s.storyboard
      .map(
        (act) => `
        <div class="act-item">
          <div class="act-time">${escapeHtml(act.act)}<br/>${escapeHtml(act.time)}</div>
          <div class="act-body">
            <strong>${escapeHtml(sanitizeDisplayText(act.title))}</strong>
            <p>${escapeHtml(sanitizeDisplayText(act.goal))}</p>
          </div>
        </div>`
      )
      .join("");

    const useCasesHtml = s.use_cases.map((u) => `<li>${escapeHtml(sanitizeDisplayText(u))}</li>`).join("");
    const movesHtml = s.motion.signature_moves.map((m) => `<li>${escapeHtml(sanitizeDisplayText(m))}</li>`).join("");
    const redlinesHtml = s.motion.anti_jank_rules.map((r) => `<li>${escapeHtml(sanitizeDisplayText(r))}</li>`).join("");

    els.drawerContent.innerHTML = `
      ${mediaBlock}

      <div class="drawer-title-block">
        <h2 id="drawerTitle">${escapeHtml(isEn ? s.name_en : `${s.name_zh} · ${s.name_en}`)}</h2>
        <p class="drawer-subtitle">${escapeHtml(d.categoryLabel)} · ${escapeHtml(sanitizeDisplayText(d.tagline))}</p>
        <div class="drawer-tone"><strong>${escapeHtml(UI.drawerToneLabel)}</strong>${escapeHtml(sanitizeDisplayText(d.tone))}</div>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerPaletteHeading)} <span class="drawer-hint">${escapeHtml(UI.drawerPaletteHint)}</span></h3>
        <div class="palette-grid">${paletteHtml}</div>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerStoryboardHeading)} <span class="drawer-hint">${escapeHtml(UI.drawerStoryboardHint)}</span></h3>
        <div class="storyboard-list">${storyboardHtml}</div>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerMusicHeading)}</h3>
        <div class="prompt-meta">
          <span class="music-pill">${escapeHtml(s.music.bpm)} BPM · ${escapeHtml(s.music.genre)}</span>
          <button class="copy-mini-btn" type="button" id="copyMusicBtn">${escapeHtml(UI.drawerCopyMusic)}</button>
        </div>
        <div class="prompt-box">${escapeHtml(s.music.prompt)}</div>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerSpecHeading)}</h3>
        <div class="spec-grid">
          <div class="spec-box">
            <span class="spec-label">${escapeHtml(UI.drawerEasing)}</span>
            <span class="spec-value">${escapeHtml(s.motion.easing_primary)}</span>
          </div>
          <div class="spec-box">
            <span class="spec-label">${escapeHtml(UI.drawerTiming)}</span>
            <span class="spec-value">${escapeHtml(sanitizeDisplayText(`${s.motion.duration_range} · ${s.motion.stagger}`))}</span>
          </div>
          <div class="spec-box">
            <span class="spec-label">${escapeHtml(UI.drawerDisplayFont)}</span>
            <span class="spec-value" style="font-family:var(--font-sans);">${escapeHtml(sanitizeDisplayText(s.typography.display))}</span>
          </div>
          <div class="spec-box">
            <span class="spec-label">${escapeHtml(UI.drawerBodyFont)}</span>
            <span class="spec-value" style="font-family:var(--font-sans);">${escapeHtml(sanitizeDisplayText(s.typography.body))}</span>
          </div>
        </div>
        <ul class="bullet-list" style="margin-bottom:10px;">${movesHtml}</ul>
        <ul class="bullet-list">${redlinesHtml}</ul>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerUseCases)}</h3>
        <ul class="bullet-list">${useCasesHtml}</ul>
      </div>

      <div class="drawer-section">
        <h3>${escapeHtml(UI.drawerOrderHeading)}</h3>
        <div class="order-box">${escapeHtml(sanitizeDisplayText(d.orderPrompt))}</div>
      </div>
    `;

    els.drawerContent.scrollTop = 0;

    els.drawerContent.querySelectorAll("[data-copy-hex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const hex = btn.dataset.copyHex;
        copyText(hex, UI.copiedHex(hex));
      });
    });

    const copyMusicBtn = document.getElementById("copyMusicBtn");
    if (copyMusicBtn) {
      copyMusicBtn.addEventListener("click", () => {
        copyText(s.music.prompt, UI.copiedMusic);
      });
    }

    els.drawerBackdrop.classList.add("open");
    els.detailDrawer.classList.add("open");
    els.drawerBackdrop.setAttribute("aria-hidden", "false");
    els.detailDrawer.setAttribute("aria-hidden", "false");
    if (!wasOpen) lockPageScroll();
  }

  function closeDrawer() {
    if (!state.activeStyle) return;
    els.detailDrawer.querySelectorAll("video").forEach((v) => v.pause());
    els.drawerBackdrop.classList.remove("open");
    els.detailDrawer.classList.remove("open");
    els.drawerBackdrop.setAttribute("aria-hidden", "true");
    els.detailDrawer.setAttribute("aria-hidden", "true");
    state.activeStyle = null;
    unlockPageScroll();
  }

  function openInstallModal() {
    if (!els.installModalBackdrop || state.installModalOpen) return;
    state.installModalOpen = true;
    els.installModalBackdrop.classList.add("open");
    els.installModalBackdrop.setAttribute("aria-hidden", "false");
    lockPageScroll();
  }

  function closeInstallModal() {
    if (!els.installModalBackdrop || !state.installModalOpen) return;
    state.installModalOpen = false;
    els.installModalBackdrop.classList.remove("open");
    els.installModalBackdrop.setAttribute("aria-hidden", "true");
    unlockPageScroll();
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      els.searchClear.classList.toggle("visible", state.query.length > 0);
      renderGallery();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      renderGallery();
      els.searchInput.focus();
    });

    els.drawerCloseBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    if (els.openInstallModalBtn) {
      els.openInstallModalBtn.addEventListener("click", openInstallModal);
    }
    if (els.installModalCloseBtn) {
      els.installModalCloseBtn.addEventListener("click", closeInstallModal);
    }
    if (els.installModalBackdrop) {
      els.installModalBackdrop.addEventListener("click", (e) => {
        if (e.target === els.installModalBackdrop) closeInstallModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.installModalOpen) {
          closeInstallModal();
        } else if (state.activeStyle) {
          closeDrawer();
        }
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        const tag = (document.activeElement?.tagName || "").toLowerCase();
        if (tag !== "input" && tag !== "textarea") {
          e.preventDefault();
          const searchLink = document.querySelector(".nav-cmdk-trigger");
          if (searchLink) window.location.href = searchLink.href;
        }
      }
    });

    els.copyOrderBtn.addEventListener("click", () => {
      if (!state.activeStyle) return;
      const d = getStyleDisplay(state.activeStyle);
      copyText(d.orderPrompt, UI.copiedOrder(d.title));
    });

    els.copyIdBtn.addEventListener("click", () => {
      if (!state.activeStyle) return;
      copyText(state.activeStyle.id, UI.copiedId(state.activeStyle.id));
    });

    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const text = btn.getAttribute("data-copy-text");
        const msg = btn.getAttribute("data-copy-label") || UI.copiedCmd;
        if (text) copyText(text, msg);
      });
    });
  }

  async function init() {
    if (window.PROMO_STYLE_LIBRARY) {
      state.data = window.PROMO_STYLE_LIBRARY;
    } else {
      const res = await fetch(`${assetBase}styles/styles.json`);
      state.data = await res.json();
    }
    renderFilters();
    renderGallery();
    renderShowcase();
    bindEvents();
  }

  init().catch((err) => {
    if (els.galleryGrid) {
      els.galleryGrid.innerHTML = `<div class="empty-state"><p>${escapeHtml(UI.loadError + err.message)}</p></div>`;
    }
  });
})();
