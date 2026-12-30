(function () {
  "use strict";

  const I18N = {
    es: {
      replay: "Intro",
      skip: "Saltar →",
      mosaicWelcome: "Bienvenido a mi portafolio",
      s1Loc: "Gandia, Valencia · España",
      s1Role: "Bartender · Bar Manager · Barista",
      s1Cue: "Explorar portfolio",
      s2Title: "Coctelería",
      s2Sub: "Ejemplos de cócteles elaborados por mí en barra",
      s3Title: "En Barra",
      s3Sub: "Coctelería · V60 · Espresso · Latte Art",
      r0Title: "Coctelería",
      r5Title: "Latte Art · Cisne",
      reelSwipe: "Desliza",
      reelSwipeEnd: "Desliza para volver",
      s4Title: "Café de Especialidad",
      s4Sub: "La Marzocco · V60 · Latte Art · Baristica & Eastcaf Roastery",
      c2Name: "Servicio Doble · Cisne",
      c3Name: "Latte Art · Cisne",
      s5Title: "Trayectoria",
      s5TabExp: "Experiencia",
      s5TabCert: "Certificado",
      certLabel: "Certificado oficial",
      certTitle: "Coctelería para Eventos",
      certMeta: "Turisme Comunitat Valenciana · CdT Gandia · 25 h · Dic 2026",
      langHead: "Idiomas",
      langNames: { es: "Español", tr: "Turco", az: "Azerí", uk: "Inglés", ru: "Ruso" },
      eduHead: "Formación",
      s6Title: "Contacto",
      s6Note: "Disponible para entrevistas y pruebas de barra en Gandia y Valencia.",
      ctaWa: "Escribir por WhatsApp",
      lblName: "Nombre",
      lblPhone: "Teléfono",
      ctaCv: "Descargar CV",
      waUrl: "https://wa.me/34631441188?text=Hola%20Rasul%2C%20he%20visto%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.",
      nav: ["Portada", "Coctelería", "En Barra", "Café", "Trayectoria", "Contacto"],
      drinks: [
        { img: "./assets/img/cocktail-espresso-martini.webp", t: "Espresso Martini" },
        { img: "./assets/img/cocktail-berry-icebowl.webp", t: "Frutos Rojos" },
        { img: "./assets/img/cocktail-citrus-verde.webp", t: "Copa Cítrica Verde" },
        { img: "./assets/img/cocktail-citrico-dorado.webp", t: "Cítrico Dorado" },
        { img: "./assets/img/cocktail-botanical-coupe.webp", t: "Copa Botánica" },
        { img: "./assets/img/cocktail-golden-pineapple.webp", t: "Tropical Dorado" },
        { img: "./assets/img/cocktail-physalis-tiki.webp", t: "Physalis Tiki" },
        { img: "./assets/img/cocktail-colada.webp", t: "Colada Artesanal" },
        { img: "./assets/img/cocktail-redcurrant-tiki.webp", t: "Grosella & Lima" },
        { img: "./assets/img/cocktail-affair-in-bloom.webp", t: "Affair in Bloom" },
        { img: "./assets/img/cocktail-spritz-lineup.webp", t: "Spritz Botánicos" },
        { img: "./assets/img/cocktail-fresh-trio.webp", t: "Trío Sin Alcohol", contain: true }
      ],
      experience: [
        { d: "Sep 2025 – Ene 2026", r: "Bartender", v: "Five Baku" },
        { d: "Mar 2025 – Jul 2025", r: "Bartender", v: "Affco Cafe" },
        { d: "Mar 2024 – Ene 2025", r: "Bar Manager", v: "Hygge.rest" },
        { d: "Ene 2024", r: "Barista", v: "Deem Coffee · Cadora" },
        { d: "Abr 2022 – Nov 2023", r: "Chef Barista", v: "Vanilla Waffle" },
        { d: "Ene 2022 – Abr 2022", r: "Barista", v: "Coffeemania" },
        { d: "Jun 2021 – Nov 2021", r: "Chef Barista", v: "Honours Cafe" },
        { d: "Sep 2020 – May 2021", r: "Barista", v: "Vanilla Waffle" }
      ]
    },
    en: {
      replay: "Intro",
      skip: "Skip →",
      mosaicWelcome: "Welcome to my portfolio",
      s1Loc: "Gandia, Valencia · Spain",
      s1Role: "Bartender · Bar Manager · Barista",
      s1Cue: "Explore portfolio",
      s2Title: "Cocktails",
      s2Sub: "Examples of cocktails crafted by me behind the bar",
      s3Title: "Behind the Bar",
      s3Sub: "Mixology · V60 · Espresso · Latte Art",
      r0Title: "Cocktails",
      r5Title: "Latte Art · Swan",
      reelSwipe: "Swipe",
      reelSwipeEnd: "Swipe to return",
      s4Title: "Specialty Coffee",
      s4Sub: "La Marzocco · V60 · Latte Art · Baristica & Eastcaf Roastery",
      c2Name: "Double Service · Swan",
      c3Name: "Latte Art · Swan",
      s5Title: "Experience",
      s5TabExp: "Experience",
      s5TabCert: "Certificate",
      certLabel: "Official certificate",
      certTitle: "Event Mixology",
      certMeta: "Turisme Comunitat Valenciana · CdT Gandia · 25 h · Dec 2026",
      langHead: "Languages",
      langNames: { es: "Spanish", tr: "Turkish", az: "Azerbaijani", uk: "English", ru: "Russian" },
      eduHead: "Training",
      s6Title: "Contact",
      s6Note: "Available for interviews and trial shifts in Gandia and Valencia.",
      ctaWa: "Message on WhatsApp",
      lblName: "Name",
      lblPhone: "Phone",
      ctaCv: "Download CV",
      waUrl: "https://wa.me/34631441188?text=Hi%20Rasul%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect.",
      nav: ["Cover", "Cocktails", "In Motion", "Coffee", "Experience", "Contact"],
      drinks: [
        { img: "./assets/img/cocktail-espresso-martini.webp", t: "Espresso Martini" },
        { img: "./assets/img/cocktail-berry-icebowl.webp", t: "Berry Ice Bowl" },
        { img: "./assets/img/cocktail-citrus-verde.webp", t: "Green Citrus Coupe" },
        { img: "./assets/img/cocktail-citrico-dorado.webp", t: "Golden Citrus" },
        { img: "./assets/img/cocktail-botanical-coupe.webp", t: "Botanical Coupe" },
        { img: "./assets/img/cocktail-golden-pineapple.webp", t: "Golden Tropical" },
        { img: "./assets/img/cocktail-physalis-tiki.webp", t: "Physalis Tiki" },
        { img: "./assets/img/cocktail-colada.webp", t: "Artisanal Colada" },
        { img: "./assets/img/cocktail-redcurrant-tiki.webp", t: "Red Currant & Lime" },
        { img: "./assets/img/cocktail-affair-in-bloom.webp", t: "Affair in Bloom" },
        { img: "./assets/img/cocktail-spritz-lineup.webp", t: "Botanical Spritz" },
        { img: "./assets/img/cocktail-fresh-trio.webp", t: "Zero-Proof Trio", contain: true }
      ],
      experience: [
        { d: "Sep 2025 – Jan 2026", r: "Bartender", v: "Five Baku" },
        { d: "Mar 2025 – Jul 2025", r: "Bartender", v: "Affco Cafe" },
        { d: "Mar 2024 – Jan 2025", r: "Bar Manager", v: "Hygge.rest" },
        { d: "Jan 2024", r: "Barista", v: "Deem Coffee · Cadora" },
        { d: "Apr 2022 – Nov 2023", r: "Chef Barista", v: "Vanilla Waffle" },
        { d: "Jan 2022 – Apr 2022", r: "Barista", v: "Coffeemania" },
        { d: "Jun 2021 – Nov 2021", r: "Chef Barista", v: "Honours Cafe" },
        { d: "Sep 2020 – May 2021", r: "Barista", v: "Vanilla Waffle" }
      ]
    }
  };

  const REELS_DATA = [
    { src: "./assets/vid/bar-mixing-bw.mp4",       gridSrc: "./assets/vid/grid-mixing.mp4",    poster: "./assets/vid/bar-mixing-bw-poster.jpg",       pos: "center 30%", titleKey: "r0Title", title: "Coctelería" },
    { src: "./assets/vid/coffee-v60-pourover.mp4", gridSrc: "./assets/vid/grid-v60.mp4",       poster: "./assets/vid/coffee-v60-pourover-poster.jpg", pos: "center 56%", title: "V60 Pour-Over" },
    { src: "./assets/vid/espresso-lamarzocco.mp4", gridSrc: "./assets/vid/grid-espresso.mp4",  poster: "./assets/vid/espresso-lamarzocco-poster.jpg", pos: "center 68%", title: "La Marzocco" },
    { src: "./assets/vid/latte-art-rosetta.mp4",   gridSrc: "./assets/vid/grid-rosetta.mp4",   poster: "./assets/vid/latte-art-rosetta-poster.jpg",   pos: "center 65%", title: "Latte Art · Rosetta" },
    { src: "./assets/vid/aeropress-brew.mp4",      gridSrc: "./assets/vid/grid-aeropress.mp4", poster: "./assets/vid/aeropress-brew-poster.jpg",      pos: "center 50%", title: "AeroPress" },
    { src: "./assets/vid/latte-art-swan.mp4",      gridSrc: "./assets/vid/grid-swan.mp4",      poster: "./assets/vid/latte-art-swan-poster.jpg",      pos: "center 68%", titleKey: "r5Title", title: "Latte Art · Cisne" }
  ];

  let lang = "es";
  let currentSpread = 0;
  let currentDrink = 0;
  let introTimer = null;
  let cleanupTimer = null;
  let wheelLocked = false;
  let introRunning = true;
  let activeReelIdx = 0;
  let spotHoverPaused = false;
  let spotHoldPaused = false;
  let spotPendingAdvance = false;
  let spotProgressRaf = null;
  let spotFallbackTimer = null;
  let drinkAutoTimer = null;
  let drinkUserPaused = false;
  const DRINK_AUTO_MS = 4800;
  const DESK_PUZZLE_HOLD_MS = 1850;
  let hasPlayedCocktailPuzzle = false;
  let hasPlayedVideoPuzzle = false;
  let cocktailPuzzleActive = false;
  let videoPuzzleActive = false;
  let cocktailPuzzleTimer = null;
  let videoPuzzleTimer = null;
  let cocktailMorphTimer = null;
  let videoMorphTimer = null;
  let reelsOpen = false;
  let hasAutoDemoedReels = false;
  let reelsAutoTimer = null;
  let reelsHintTimer = null;
  let reelsCloseTimer = null;

  const mosaicStage = document.getElementById("mosaic-stage");
  const cocktailGlass = document.getElementById("cocktailGlass");
  const mosaicProgress = document.getElementById("mosaicProgress");
  const spreads = Array.from(document.querySelectorAll(".spread"));
  const dockTrack = document.getElementById("dockTrack");
  const dockItems = Array.from(document.querySelectorAll("#dockTrack .dock-item"));
  const dockIndicator = document.getElementById("dockIndicator");
  const dockHover = document.getElementById("dockHover");
  const prevBtn = document.getElementById("prevSpread");
  const nextBtn = document.getElementById("nextSpread");
  const langSwitch = document.getElementById("langSwitch");
  const lb = document.getElementById("lb");
  const lbImg = document.getElementById("lbImg");
  const lbVid = document.getElementById("lbVid");
  const lbCap = document.getElementById("lbCap");
  const s2Spotlight = document.getElementById("s2Spotlight");
  const s2SpotStage = document.getElementById("s2SpotStage");
  const s2SpotFill = document.getElementById("s2SpotFill");
  const s2SpotPrev = document.getElementById("s2SpotPrev");
  const s2SpotNext = document.getElementById("s2SpotNext");
  const s2ZoomBtn = document.getElementById("s2ZoomBtn");
  const s3Theater = document.getElementById("s3Theater");
  const spotStage = document.getElementById("spotStage");
  const thSegs = Array.from(document.querySelectorAll("#thSegs .r-seg"));
  const thSegFills = thSegs.map(s => s.querySelector(".r-seg-fill"));
  const thPrevBtn = document.getElementById("thPrev");
  const thNextBtn = document.getElementById("thNext");
  const thZoomBtn = document.getElementById("thZoomBtn");
  const reelsOverlay = document.getElementById("reelsOverlay");
  const reelsStage = document.getElementById("reelsStage");
  const reelsViewport = document.getElementById("reelsViewport");
  const reelsTrack = document.getElementById("reelsTrack");
  const reelsSegs = Array.from(document.querySelectorAll("#reelsSegs .r-seg"));
  const reelsCaption = document.getElementById("reelsCaption");
  const reelsCount = document.getElementById("reelsCount");
  const reelsSwipeHint = document.getElementById("reelsSwipeHint");
  const reelsSwipeText = document.getElementById("reelsSwipeText");
  const reelsCloseBtn = document.getElementById("reelsClose");

  function isMobileViewport() {
    return window.innerWidth <= 860;
  }

  function computeCircularSpotPos(idx, active, total) {
    const diff = (idx - active + total) % total;
    if (diff === 0) return "0";
    if (diff === 1) return "1";
    if (diff === 2) return "2";
    if (diff === total - 1) return "-1";
    if (diff === total - 2) return "-2";
    return "hidden";
  }

  // Compute exact interlocking puzzle rectangles (uniform scale + GPU clip-path, zero aspect distortion!)
  function layoutSpotlightPuzzleTiles(stageEl, cards, mode) {
    if (!stageEl || !cards || !cards.length) return false;
    const W = stageEl.clientWidth;
    const H = stageEl.clientHeight;
    const cardW = cards[0].offsetWidth;
    const cardH = cards[0].offsetHeight;
    if (!W || !H || !cardW || !cardH) return false;

    const rects = [];
    if (mode === "cocktails") {
      // 12-piece interlocking staggered 6x2 puzzle wall
      const cols = 6;
      const gap = 9;
      const colW = (W - gap * (cols - 1)) / cols;
      const availH = H - gap;
      for (let i = 0; i < cards.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const topRatio = (col % 2 === 0) ? 0.545 : 0.455;
        const topH = availH * topRatio;
        const botH = availH - topH;
        const x = col * (colW + gap);
        const y = row === 0 ? 0 : topH + gap;
        const h = row === 0 ? topH : botH;
        rects.push({ x, y, w: colW, h });
      }
    } else {
      // 6-piece interlocking staggered 3x2 puzzle wall (mirrors intro puzzle geometry)
      const cols = 3;
      const gap = 10;
      const colW = (W - gap * (cols - 1)) / cols;
      const availH = H - gap;
      const topRatios = [0.64, 0.48, 0.64];
      for (let i = 0; i < cards.length; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const topH = availH * topRatios[col];
        const botH = availH - topH;
        const x = col * (colW + gap);
        const y = row === 0 ? 0 : topH + gap;
        const h = row === 0 ? topH : botH;
        rects.push({ x, y, w: colW, h });
      }
    }

    cards.forEach((card, i) => {
      const r = rects[i];
      if (!r) return;
      const dx = (r.x + r.w / 2) - W / 2;
      const dy = (r.y + r.h / 2) - H / 2;
      const s = Math.max(r.w / cardW, r.h / cardH);
      const cx = Math.max(0, (cardW - r.w / s) / 2);
      const cy = Math.max(0, (cardH - r.h / s) / 2);
      const cr = 12 / s;
      card.style.setProperty("--px", dx.toFixed(2) + "px");
      card.style.setProperty("--py", dy.toFixed(2) + "px");
      card.style.setProperty("--ps", s.toFixed(4));
      card.style.setProperty("--cx", cx.toFixed(2) + "px");
      card.style.setProperty("--cy", cy.toFixed(2) + "px");
      card.style.setProperty("--cr", cr.toFixed(2) + "px");
    });
    return true;
  }

  /* =====================================================================
     FLUID SPRING INDICATOR ENGINE (Measures Active Tab & Glides Smoothly)
     ===================================================================== */
  function syncDockIndicator(instant) {
    const active = dockItems[currentSpread];
    if (!active) return;
    if (instant) {
      dockIndicator.style.transition = "none";
    }
    dockIndicator.style.width = active.offsetWidth + "px";
    dockIndicator.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    if (instant) {
      // Force reflow then re-enable spring transition
      void dockIndicator.offsetWidth;
      dockIndicator.style.transition = "";
    }
  }

  // Magnetic hover halo tracking across dock items
  dockItems.forEach(item => {
    item.addEventListener("pointerenter", () => {
      if (item.classList.contains("is-active")) {
        dockHover.classList.remove("is-visible");
        return;
      }
      dockHover.style.width = item.offsetWidth + "px";
      dockHover.style.transform = `translate3d(${item.offsetLeft}px, 0, 0)`;
      dockHover.classList.add("is-visible");
    });
  });
  dockTrack.addEventListener("pointerleave", () => {
    dockHover.classList.remove("is-visible");
  });
  window.addEventListener("resize", () => {
    syncDockIndicator(true);
    syncS5Slider(true);
    if (isMobileViewport()) {
      cancelCocktailPuzzleIntro();
      cancelVideoPuzzleIntro();
      pauseVideoSpotlight();
      if (currentSpread === 2 && !reelsOpen) playMobileGridVideos();
    } else {
      if (reelsOpen) closeReels(true);
      pauseMobileGridVideos();
      if (cocktailPuzzleActive) layoutSpotlightPuzzleTiles(s2SpotStage, drinkSpotCards, "cocktails");
      if (videoPuzzleActive) layoutSpotlightPuzzleTiles(spotStage, spotCards, "videos");
      if (currentSpread === 2 && !videoPuzzleActive && !lb.classList.contains("open")) {
        activateVideoSpotlight(activeReelIdx);
      }
    }
    updateCocktailMarqueeState();
    syncDesktopCocktailShowcase();
  });

  /* =====================================================================
     HAND-CUT SCULPTURAL COCKTAIL GLASS INTRO -> CLEAN REVEAL TO PORTADA
     ===================================================================== */
  const mosaicWelcomeEl = document.getElementById("mosaicWelcome");
  let warmTimer = null;
  let revealTimer = null;
  let welcomeRevealTimer = null;
  let videoPauseTimer = null;

  function renderWelcomeWords() {
    if (!mosaicWelcomeEl) return;
    const text = I18N[lang].mosaicWelcome || "";
    mosaicWelcomeEl.setAttribute("aria-label", text);
    mosaicWelcomeEl.classList.remove("is-revealed");
    mosaicWelcomeEl.innerHTML = text.split(" ").map((word, idx) =>
      `<span class="w-mask"><span class="w-word" style="--wd:${idx * 80}ms">${word}</span></span>`
    ).join("");
  }

  function runWelcomeReveal() {
    clearTimeout(welcomeRevealTimer);
    renderWelcomeWords();
    welcomeRevealTimer = setTimeout(() => {
      if (!introRunning || !mosaicWelcomeEl) return;
      mosaicWelcomeEl.classList.add("is-revealed");
    }, 260);
  }

  function startIntro() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishIntroImmediate();
      return;
    }
    clearTimeout(introTimer);
    clearTimeout(revealTimer);
    clearTimeout(cleanupTimer);
    clearTimeout(warmTimer);
    clearTimeout(welcomeRevealTimer);
    hasPlayedCocktailPuzzle = false;
    hasPlayedVideoPuzzle = false;
    hasAutoDemoedReels = false;
    cancelCocktailPuzzleIntro();
    cancelVideoPuzzleIntro();
    if (reelsOpen) closeReels(true);
    introRunning = true;

    // Reset to spread 0 so Rasul Sattarli Portada is already static and ready underneath
    goToSpread(0, true);
    document.body.classList.add("intro-active");
    mosaicStage.classList.remove("is-done", "is-dispersing");
    mosaicProgress.classList.remove("running");
    if (cocktailGlass) {
      cocktailGlass.classList.add("is-assembling");
      void cocktailGlass.offsetWidth;
    }

    mosaicStage.querySelectorAll("video").forEach(v => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });

    runWelcomeReveal();

    requestAnimationFrame(() => {
      syncDockIndicator(true);
      requestAnimationFrame(() => {
        if (!introRunning) return;
        if (cocktailGlass) cocktailGlass.classList.remove("is-assembling");
        mosaicProgress.classList.add("running");
      });
    });

    introTimer = setTimeout(disperseIntro, 3750);
  }

  let barVideosWarmed = false;
  function ensureVideoLoaded(v) {
    if (!v.getAttribute("src") && v.dataset.src) {
      v.preload = "auto";
      v.src = v.dataset.src;
      v.load();
    }
  }

  function warmUpBarVideos() {
    if (barVideosWarmed) return;
    barVideosWarmed = true;
    if (isMobileViewport()) {
      document.querySelectorAll("#s3Puzzle video").forEach(v => ensureVideoLoaded(v));
    } else {
      if (spotVideos[activeReelIdx]) ensureVideoLoaded(spotVideos[activeReelIdx]);
      const nextIdx = (activeReelIdx + 1) % REELS_DATA.length;
      if (spotVideos[nextIdx]) ensureVideoLoaded(spotVideos[nextIdx]);
    }
  }

  function playMobileGridVideos() {
    if (!isMobileViewport() || reelsOpen) return;
    document.querySelectorAll("#s3Puzzle video").forEach(v => {
      ensureVideoLoaded(v);
      if (v.paused) v.play().catch(() => {});
    });
  }

  function pauseMobileGridVideos() {
    document.querySelectorAll("#s3Puzzle video").forEach(v => {
      if (!v.paused) v.pause();
    });
  }

  function disperseIntro() {
    if (!introRunning) return;
    clearTimeout(introTimer);
    clearTimeout(welcomeRevealTimer);

    // Pause intro videos right before graceful exit so GPU transition stays locked at 60fps
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!introRunning) return;
        mosaicStage.classList.add("is-dispersing");

        // Complete intro right after intact glass dissolve + sunlit backdrop reveal settle
        cleanupTimer = setTimeout(() => {
          document.body.classList.remove("intro-active");
          mosaicStage.classList.add("is-done");
          introRunning = false;
          warmTimer = setTimeout(warmUpBarVideos, 180);
        }, 1100);
      });
    });
  }

  function finishIntroImmediate() {
    introRunning = false;
    clearTimeout(welcomeRevealTimer);
    document.body.classList.remove("intro-active");
    mosaicStage.classList.add("is-done");
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());
    goToSpread(0, true);
    warmUpBarVideos();
  }

  document.getElementById("replayIntro").addEventListener("click", startIntro);

  /* =====================================================================
     SPREAD NAVIGATION (Wheel, Swipe, Dock Click, Keyboard 1-6 & Arrows)
     ===================================================================== */
  const dockWrap = document.querySelector(".dock-wrap");

  function goToSpread(idx, instantDock) {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    const wasCover = document.body.classList.contains("is-cover");
    const isCover = clamped === 0;
    currentSpread = clamped;

    clearTimeout(reelsAutoTimer);
    if (reelsOpen && clamped !== 2) closeReels(true);
    if (clamped !== 1 && cocktailPuzzleActive) cancelCocktailPuzzleIntro();
    if (clamped !== 2 && videoPuzzleActive) cancelVideoPuzzleIntro();

    document.body.classList.toggle("is-cover", isCover);
    if (dockWrap) dockWrap.inert = isCover;

    spreads.forEach((sp, i) => {
      sp.classList.toggle("is-active", i === clamped);
      sp.classList.toggle("is-prev", i < clamped);
      sp.inert = (i !== clamped);
    });

    dockItems.forEach((el, i) => el.classList.toggle("is-active", i === clamped));
    dockHover.classList.remove("is-visible");
    requestAnimationFrame(() => {
      syncDockIndicator(!!instantDock || (wasCover && !isCover));
      if (clamped === 4) syncS5Slider(true);
    });

    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === spreads.length - 1;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Spread 2: Mobile leftward marquee | Desktop Puzzle Overview (12) -> Centered Cocktail Spotlight
    updateCocktailMarqueeState();
    if (clamped === 1 && !isMobileViewport() && !hasPlayedCocktailPuzzle && !introRunning && !reducedMotion) {
      startCocktailPuzzleIntro();
    } else {
      syncDesktopCocktailShowcase();
    }

    // Spread 3:
    // - Mobile: All 6 moving video squares first -> first-visit auto-morph into Vertical Reels
    // - Desktop: 6-tile interlocking puzzle intro -> Centered Cinematic Video Spotlight
    clearTimeout(videoPauseTimer);
    if (isMobileViewport()) {
      pauseVideoSpotlight();
      if (clamped >= 1 && clamped <= 3) {
        if (!lb.classList.contains("open") && !reelsOpen) playMobileGridVideos();
      } else {
        videoPauseTimer = setTimeout(() => {
          if (currentSpread < 1 || currentSpread > 3) pauseMobileGridVideos();
        }, 550);
      }

      if (clamped === 2 && !hasAutoDemoedReels && !reelsOpen && !introRunning && !reducedMotion) {
        reelsAutoTimer = setTimeout(() => {
          if (currentSpread === 2 && isMobileViewport() && !hasAutoDemoedReels && !reelsOpen && !introRunning) {
            const firstTile = document.querySelector('.reel-tile[data-reel-idx="0"]');
            openReels(0, firstTile);
          }
        }, 1150);
      }
    } else {
      pauseMobileGridVideos();
      if (clamped === 2) {
        if (!lb.classList.contains("open") && !introRunning) {
          if (!hasPlayedVideoPuzzle && !reducedMotion) {
            startVideoPuzzleIntro();
          } else {
            activateVideoSpotlight(activeReelIdx);
          }
        }
      } else {
        videoPauseTimer = setTimeout(() => {
          if (currentSpread !== 2) {
            pauseVideoSpotlight();
          }
        }, 420);
      }
    }
  }

  prevBtn.addEventListener("click", () => goToSpread(currentSpread - 1));
  nextBtn.addEventListener("click", () => goToSpread(currentSpread + 1));
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToSpread(Number(el.getAttribute("data-go"))));
  });

  let spotWheelLock = false;
  window.addEventListener("wheel", (e) => {
    if (introRunning || reelsOpen || lb.classList.contains("open")) return;
    // Horizontal trackpad gesture over Desktop Spotlights steps cards cleanly
    if (!isMobileViewport() && Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) >= 18) {
      if (e.target.closest("#s3Theater") && currentSpread === 2) {
        if (spotWheelLock) return;
        spotWheelLock = true;
        selectVideoSpotlight(e.deltaX > 0 ? activeReelIdx + 1 : activeReelIdx - 1);
        setTimeout(() => { spotWheelLock = false; }, 420);
        return;
      }
      if (e.target.closest("#s2Spotlight") && currentSpread === 1) {
        if (spotWheelLock) return;
        spotWheelLock = true;
        selectDrink(e.deltaX > 0 ? currentDrink + 1 : currentDrink - 1);
        setTimeout(() => { spotWheelLock = false; }, 380);
        return;
      }
    }
    if (e.target.closest(".s2-thumbs")) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18 || wheelLocked) return;
    wheelLocked = true;
    goToSpread(delta > 0 ? currentSpread + 1 : currentSpread - 1);
    setTimeout(() => { wheelLocked = false; }, 640);
  }, { passive: true });

  let touchStartX = 0, touchStartY = 0, touchIgnore = false;
  document.getElementById("spreadStage").addEventListener("touchstart", (e) => {
    if (introRunning || reelsOpen || lb.classList.contains("open") || e.touches.length !== 1) return;
    touchIgnore = !!e.target.closest(".s2-thumbs, #spotStage, #s2SpotStage");
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.getElementById("spreadStage").addEventListener("touchend", (e) => {
    if (introRunning || reelsOpen || lb.classList.contains("open") || touchIgnore || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goToSpread(dx < 0 ? currentSpread + 1 : currentSpread - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (reelsOpen) {
      if (e.key === "Escape") { closeReels(false); return; }
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); nextReel(); return; }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); prevReel(); return; }
      return;
    }
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) { closeLightbox(); return; }
      if (introRunning) { disperseIntro(); return; }
    }
    if (introRunning || lb.classList.contains("open")) return;
    // Left/Right arrows navigate active Desktop Spotlight carousels directly
    if (currentSpread === 2 && !isMobileViewport()) {
      if (e.key === "ArrowRight") { e.preventDefault(); selectVideoSpotlight(activeReelIdx + 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); selectVideoSpotlight(activeReelIdx - 1); return; }
    }
    if (currentSpread === 1 && !isMobileViewport()) {
      if (e.key === "ArrowRight") { e.preventDefault(); selectDrink(currentDrink + 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); selectDrink(currentDrink - 1); return; }
    }
    if (e.key === "ArrowRight" || e.key === "PageDown") goToSpread(currentSpread + 1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") goToSpread(currentSpread - 1);
    else if (e.key >= "1" && e.key <= "6") goToSpread(Number(e.key) - 1);
  });

  // Spread 2: Cocktail Showcase + Mobile Slow Seamless Leftward Thumbnail Loop
  const s2Thumbs = document.getElementById("s2Thumbs");
  const s2Wrap = document.getElementById("s2FeaturedWrap");
  const s2MainImg = document.getElementById("s2MainImg");
  const s2MainTitle = document.getElementById("s2MainTitle");

  let marqueeRaf = null;
  let marqueeLastTs = 0;
  let marqueePos = 0;
  let marqueePaused = false;
  let marqueeResumeTimer = null;

  function getMarqueeLoopWidth() {
    const first = s2Thumbs.firstElementChild;
    const clone = s2Thumbs.querySelector(".s2-thumb.is-clone");
    if (first && clone && clone.offsetLeft > first.offsetLeft) {
      return clone.offsetLeft - first.offsetLeft;
    }
    return s2Thumbs.scrollWidth / 2;
  }

  function tickCocktailMarquee(ts) {
    if (currentSpread !== 1 || window.innerWidth > 860 || marqueePaused) {
      marqueeRaf = null;
      return;
    }
    if (!marqueeLastTs) marqueeLastTs = ts;
    const dt = Math.min((ts - marqueeLastTs) / 1000, 0.05);
    marqueeLastTs = ts;

    const loopW = getMarqueeLoopWidth();
    if (loopW > 0) {
      // Gentle calm drift: 24px/sec to the left (scrollLeft increases smoothly, wraps seamlessly at loopW)
      marqueePos += 24 * dt;
      if (marqueePos >= loopW) marqueePos -= loopW;
      s2Thumbs.scrollLeft = marqueePos;
    }
    marqueeRaf = requestAnimationFrame(tickCocktailMarquee);
  }

  function updateCocktailMarqueeState() {
    const shouldRun = (
      currentSpread === 1 &&
      window.innerWidth <= 860 &&
      !marqueePaused &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    if (shouldRun) {
      if (!marqueeRaf) {
        marqueePos = s2Thumbs.scrollLeft;
        marqueeLastTs = 0;
        marqueeRaf = requestAnimationFrame(tickCocktailMarquee);
      }
    } else if (marqueeRaf) {
      cancelAnimationFrame(marqueeRaf);
      marqueeRaf = null;
    }
  }

  function pauseMarqueeTemporarily(resumeDelay) {
    marqueePaused = true;
    clearTimeout(marqueeResumeTimer);
    if (marqueeRaf) {
      cancelAnimationFrame(marqueeRaf);
      marqueeRaf = null;
    }
    if (resumeDelay) {
      marqueeResumeTimer = setTimeout(() => {
        marqueePaused = false;
        const loopW = getMarqueeLoopWidth();
        marqueePos = loopW > 0 ? (s2Thumbs.scrollLeft % loopW) : s2Thumbs.scrollLeft;
        updateCocktailMarqueeState();
      }, resumeDelay);
    }
  }

  s2Thumbs.addEventListener("touchstart", () => pauseMarqueeTemporarily(0), { passive: true });
  s2Thumbs.addEventListener("touchend", () => pauseMarqueeTemporarily(1500), { passive: true });
  s2Thumbs.addEventListener("touchcancel", () => pauseMarqueeTemporarily(1500), { passive: true });
  s2Thumbs.addEventListener("pointerdown", () => pauseMarqueeTemporarily(0), { passive: true });
  s2Thumbs.addEventListener("pointerup", () => pauseMarqueeTemporarily(1500), { passive: true });

  let drinkSpotCards = [];

  function buildCocktailSpotlight() {
    if (!s2SpotStage) return;
    const drinks = I18N[lang].drinks;
    s2SpotStage.innerHTML = drinks.map((d, i) => `
      <button type="button" class="spot-card ${d.contain ? "is-contain" : ""}" data-drink-spot="${i}" data-pos="hidden" aria-label="${d.t}">
        <img src="${d.img}" alt="${d.t}" decoding="async">
        <div class="spot-meta">
          <span class="spot-count">${i + 1} / ${drinks.length}</span>
          <h3 class="spot-title serif">${d.t}</h3>
        </div>
      </button>
    `).join("");

    drinkSpotCards = Array.from(s2SpotStage.querySelectorAll(".spot-card"));
    drinkSpotCards.forEach(card => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-drink-spot"));
        if (cocktailPuzzleActive) {
          finishCocktailPuzzleIntro(idx);
          return;
        }
        if (idx !== currentDrink) selectDrink(idx);
      });
    });
    syncCocktailSpotlightUI();
    if (cocktailPuzzleActive && !isMobileViewport()) {
      layoutSpotlightPuzzleTiles(s2SpotStage, drinkSpotCards, "cocktails");
    }
  }

  function cancelCocktailPuzzleIntro() {
    clearTimeout(cocktailPuzzleTimer);
    clearTimeout(cocktailMorphTimer);
    cocktailPuzzleTimer = null;
    cocktailMorphTimer = null;
    cocktailPuzzleActive = false;
    if (s2Spotlight) s2Spotlight.classList.remove("is-puzzle-snap", "is-puzzle-intro", "is-morphing");
  }

  function finishCocktailPuzzleIntro(targetIdx) {
    if (!cocktailPuzzleActive) return;
    clearTimeout(cocktailPuzzleTimer);
    clearTimeout(cocktailMorphTimer);
    cocktailPuzzleTimer = null;
    cocktailPuzzleActive = false;

    const drinks = I18N[lang].drinks;
    if (typeof targetIdx === "number") {
      currentDrink = ((targetIdx % drinks.length) + drinks.length) % drinks.length;
      s2Thumbs.querySelectorAll(".s2-thumb").forEach(b => {
        const match = Number(b.getAttribute("data-drink")) === currentDrink;
        b.classList.toggle("is-selected", match);
        if (!b.classList.contains("is-clone")) b.setAttribute("aria-selected", match ? "true" : "false");
      });
      updateFeaturedDrink(true);
    }
    syncCocktailSpotlightUI();

    if (s2Spotlight) {
      s2Spotlight.classList.remove("is-puzzle-snap");
      s2Spotlight.classList.add("is-morphing");
      void s2Spotlight.offsetWidth;
      s2Spotlight.classList.remove("is-puzzle-intro");
    }

    cocktailMorphTimer = setTimeout(() => {
      if (s2Spotlight) s2Spotlight.classList.remove("is-morphing");
      if (currentSpread === 1 && !isMobileViewport() && !drinkUserPaused && !lb.classList.contains("open")) {
        restartDesktopCocktailCycle();
      }
    }, 900);
  }

  function startCocktailPuzzleIntro() {
    if (!s2Spotlight || !s2SpotStage || !drinkSpotCards.length || isMobileViewport()) return;
    hasPlayedCocktailPuzzle = true;
    cocktailPuzzleActive = true;
    stopDesktopCocktailShowcase();
    clearTimeout(cocktailPuzzleTimer);
    clearTimeout(cocktailMorphTimer);

    const ok = layoutSpotlightPuzzleTiles(s2SpotStage, drinkSpotCards, "cocktails");
    if (!ok) {
      cocktailPuzzleActive = false;
      syncDesktopCocktailShowcase();
      return;
    }

    s2Spotlight.classList.remove("is-morphing");
    s2Spotlight.classList.add("is-puzzle-snap", "is-puzzle-intro");
    void s2Spotlight.offsetWidth;
    requestAnimationFrame(() => {
      if (s2Spotlight) s2Spotlight.classList.remove("is-puzzle-snap");
    });

    cocktailPuzzleTimer = setTimeout(() => {
      if (currentSpread === 1 && cocktailPuzzleActive) {
        finishCocktailPuzzleIntro(currentDrink);
      }
    }, DESK_PUZZLE_HOLD_MS);
  }

  function syncCocktailSpotlightUI() {
    const drinks = I18N[lang].drinks;
    drinkSpotCards.forEach((card, i) => {
      const pos = computeCircularSpotPos(i, currentDrink, drinks.length);
      card.setAttribute("data-pos", pos);
      card.setAttribute("aria-current", pos === "0" ? "true" : "false");
      const titleEl = card.querySelector(".spot-title");
      if (titleEl && drinks[i]) {
        titleEl.textContent = drinks[i].t;
        card.setAttribute("aria-label", drinks[i].t);
      }
    });
  }

  function renderCocktailThumbs() {
    const drinks = I18N[lang].drinks;
    const makeBtn = (d, i, isClone) => `
      <button type="button" class="s2-thumb ${i === currentDrink ? 'is-selected' : ''} ${isClone ? 'is-clone' : ''}" data-drink="${i}" ${isClone ? 'aria-hidden="true" tabindex="-1"' : `role="option" aria-selected="${i === currentDrink}" aria-label="${d.t}"`}>
        <img src="${d.img}" alt="${isClone ? '' : d.t}" decoding="async">
      </button>
    `;
    s2Thumbs.innerHTML =
      drinks.map((d, i) => makeBtn(d, i, false)).join("") +
      drinks.map((d, i) => makeBtn(d, i, true)).join("");

    s2Thumbs.querySelectorAll(".s2-thumb").forEach(btn => {
      btn.addEventListener("click", () => {
        selectDrink(Number(btn.getAttribute("data-drink")));
        if (window.innerWidth <= 860) pauseMarqueeTemporarily(1800);
      });
    });
    buildCocktailSpotlight();
    updateFeaturedDrink(true);
    updateCocktailMarqueeState();
  }

  function selectDrink(idx) {
    const drinks = I18N[lang].drinks;
    currentDrink = ((idx % drinks.length) + drinks.length) % drinks.length;
    s2Thumbs.querySelectorAll(".s2-thumb").forEach(b => {
      const match = Number(b.getAttribute("data-drink")) === currentDrink;
      b.classList.toggle("is-selected", match);
      if (!b.classList.contains("is-clone")) {
        b.setAttribute("aria-selected", match ? "true" : "false");
      }
    });
    syncCocktailSpotlightUI();
    updateFeaturedDrink(false);
    if (currentSpread === 1 && !isMobileViewport() && !cocktailPuzzleActive) {
      if (!drinkUserPaused && !lb.classList.contains("open")) restartDesktopCocktailCycle();
      else if (s2SpotFill) s2SpotFill.classList.remove("is-running");
    }
  }

  function stopDesktopCocktailShowcase() {
    clearTimeout(drinkAutoTimer);
    drinkAutoTimer = null;
    if (s2Spotlight) s2Spotlight.classList.remove("is-living", "is-paused");
    if (s2SpotFill) s2SpotFill.classList.remove("is-running");
  }

  function restartDesktopCocktailCycle() {
    clearTimeout(drinkAutoTimer);
    drinkAutoTimer = null;
    const canRun = (
      currentSpread === 1 &&
      !isMobileViewport() &&
      !cocktailPuzzleActive &&
      !drinkUserPaused &&
      !lb.classList.contains("open") &&
      !document.hidden &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    if (!s2Spotlight || !s2SpotFill) return;

    s2Spotlight.classList.remove("is-living");
    s2SpotFill.classList.remove("is-running");
    if (!canRun) return;

    void s2Spotlight.offsetWidth;
    s2Spotlight.classList.add("is-living");
    s2SpotFill.classList.add("is-running");
    drinkAutoTimer = setTimeout(() => {
      if (currentSpread === 1 && !isMobileViewport() && !cocktailPuzzleActive && !drinkUserPaused && !lb.classList.contains("open") && !document.hidden) {
        selectDrink(currentDrink + 1);
      }
    }, DRINK_AUTO_MS);
  }

  function syncDesktopCocktailShowcase() {
    if (currentSpread !== 1 || isMobileViewport() || cocktailPuzzleActive) {
      stopDesktopCocktailShowcase();
      return;
    }
    syncCocktailSpotlightUI();
    if (!drinkUserPaused && !lb.classList.contains("open")) {
      restartDesktopCocktailCycle();
    }
  }

  // Desktop Cocktail Spotlight: pause on hover/touch, resume when cursor/finger leaves
  if (s2Spotlight) {
    s2Spotlight.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || isMobileViewport() || currentSpread !== 1 || cocktailPuzzleActive) return;
      drinkUserPaused = true;
      clearTimeout(drinkAutoTimer);
      drinkAutoTimer = null;
      s2Spotlight.classList.add("is-paused");
    });
    s2Spotlight.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse" || isMobileViewport()) return;
      drinkUserPaused = false;
      s2Spotlight.classList.remove("is-paused");
      if (currentSpread === 1 && !cocktailPuzzleActive && !lb.classList.contains("open")) restartDesktopCocktailCycle();
    });
  }

  // Touch drag support on desktop/tablet screens (> 860px) for Cocktail Spotlight
  if (s2SpotStage) {
    let dTouchX = 0, dTouchY = 0;
    s2SpotStage.addEventListener("touchstart", (e) => {
      if (isMobileViewport() || e.touches.length !== 1) return;
      e.stopPropagation();
      drinkUserPaused = true;
      clearTimeout(drinkAutoTimer);
      drinkAutoTimer = null;
      if (s2Spotlight) s2Spotlight.classList.add("is-paused");
      dTouchX = e.touches[0].clientX;
      dTouchY = e.touches[0].clientY;
    }, { passive: true });

    s2SpotStage.addEventListener("touchmove", (e) => {
      if (isMobileViewport() || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - dTouchX;
      const dy = e.touches[0].clientY - dTouchY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, { passive: false });

    const endDrinkTouch = (e) => {
      if (isMobileViewport()) return;
      e.stopPropagation();
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? t.clientX - dTouchX : 0;
      drinkUserPaused = false;
      if (s2Spotlight) s2Spotlight.classList.remove("is-paused");
      if (Math.abs(dx) > 36) {
        selectDrink(dx < 0 ? currentDrink + 1 : currentDrink - 1);
      } else if (currentSpread === 1 && !lb.classList.contains("open")) {
        restartDesktopCocktailCycle();
      }
    };
    s2SpotStage.addEventListener("touchend", endDrinkTouch, { passive: true });
    s2SpotStage.addEventListener("touchcancel", endDrinkTouch, { passive: true });
  }

  function updateFeaturedDrink(instant) {
    const d = I18N[lang].drinks[currentDrink];
    const apply = () => {
      s2MainImg.src = d.img;
      s2MainImg.alt = d.t;
      s2MainTitle.textContent = d.t;
      s2Wrap.classList.toggle("is-contain", !!d.contain);
      s2Wrap.classList.remove("is-swapping");
    };
    if (instant) apply();
    else { s2Wrap.classList.add("is-swapping"); setTimeout(apply, 110); }
  }

  document.getElementById("drinkPrev").addEventListener("click", () => selectDrink(currentDrink - 1));
  document.getElementById("drinkNext").addEventListener("click", () => selectDrink(currentDrink + 1));
  if (s2SpotPrev) s2SpotPrev.addEventListener("click", () => selectDrink(currentDrink - 1));
  if (s2SpotNext) s2SpotNext.addEventListener("click", () => selectDrink(currentDrink + 1));
  if (s2ZoomBtn) {
    s2ZoomBtn.addEventListener("click", () => {
      const d = I18N[lang].drinks[currentDrink];
      if (d) openImageLightbox(d.img, d.t);
    });
  }

  /* =====================================================================
     SPREAD 3 — UNIFIED CENTERED CINEMATIC VIDEO SPOTLIGHT (Desktop & Mobile)
     (1 Active Center Video, Shadowed Flanks, Video-End Auto-Advance, Touch Pause, Zoom)
     ===================================================================== */
  let spotCards = [];
  let spotVideos = [];

  function getReelTitle(idx) {
    const item = REELS_DATA[idx];
    if (!item) return "";
    return item.titleKey && I18N[lang][item.titleKey] ? I18N[lang][item.titleKey] : item.title;
  }

  function buildVideoSpotlight() {
    if (!spotStage) return;
    spotStage.innerHTML = REELS_DATA.map((r, i) => `
      <button type="button" class="spot-card" data-spot-idx="${i}" data-pos="hidden" aria-label="${getReelTitle(i)}">
        <video muted playsinline preload="none" poster="${r.poster}" data-src="${r.src}" style="object-position:${r.pos}"></video>
        <div class="spot-meta">
          <span class="spot-count">${i + 1} / ${REELS_DATA.length}</span>
          <h3 class="spot-title serif">${getReelTitle(i)}</h3>
        </div>
      </button>
    `).join("");

    spotCards = Array.from(spotStage.querySelectorAll(".spot-card"));
    spotVideos = Array.from(spotStage.querySelectorAll("video"));

    spotCards.forEach(card => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-spot-idx"));
        if (videoPuzzleActive) {
          finishVideoPuzzleIntro(idx);
          return;
        }
        if (idx !== activeReelIdx) {
          selectVideoSpotlight(idx);
        }
      });
    });

    // Advance automatically right when each video finishes playing!
    spotVideos.forEach((v, i) => {
      v.addEventListener("ended", () => {
        if (i !== activeReelIdx || currentSpread !== 2 || videoPuzzleActive || lb.classList.contains("open")) return;
        if (spotHoldPaused) {
          // Finger is holding screen: wait cleanly until finger lifts
          spotPendingAdvance = true;
          return;
        }
        if (spotHoverPaused) {
          // Desktop cursor hovering stage: calmly replay current clip until cursor moves off
          try { v.currentTime = 0; } catch (_) {}
          v.play().catch(() => {});
          return;
        }
        selectVideoSpotlight(activeReelIdx + 1);
      });
    });

    updateVideoSpotlightUI();
  }
  buildVideoSpotlight();

  function cancelVideoPuzzleIntro() {
    clearTimeout(videoPuzzleTimer);
    clearTimeout(videoMorphTimer);
    videoPuzzleTimer = null;
    videoMorphTimer = null;
    videoPuzzleActive = false;
    if (s3Theater) s3Theater.classList.remove("is-puzzle-snap", "is-puzzle-intro", "is-morphing");
  }

  function finishVideoPuzzleIntro(targetIdx) {
    if (!videoPuzzleActive) return;
    clearTimeout(videoPuzzleTimer);
    clearTimeout(videoMorphTimer);
    videoPuzzleTimer = null;
    videoPuzzleActive = false;

    const n = REELS_DATA.length;
    if (typeof targetIdx === "number") {
      activeReelIdx = ((targetIdx % n) + n) % n;
    }
    updateVideoSpotlightUI();

    if (s3Theater) {
      s3Theater.classList.remove("is-puzzle-snap");
      s3Theater.classList.add("is-morphing");
      void s3Theater.offsetWidth;
      s3Theater.classList.remove("is-puzzle-intro");
    }

    if (currentSpread === 2 && !lb.classList.contains("open")) {
      activateVideoSpotlight(activeReelIdx);
    }

    videoMorphTimer = setTimeout(() => {
      if (s3Theater) s3Theater.classList.remove("is-morphing");
    }, 900);
  }

  function startVideoPuzzleIntro() {
    if (!s3Theater || !spotStage || !spotCards.length || isMobileViewport()) return;
    hasPlayedVideoPuzzle = true;
    videoPuzzleActive = true;
    pauseVideoSpotlight();
    warmUpBarVideos();
    clearTimeout(videoPuzzleTimer);
    clearTimeout(videoMorphTimer);

    const ok = layoutSpotlightPuzzleTiles(spotStage, spotCards, "videos");
    if (!ok) {
      videoPuzzleActive = false;
      activateVideoSpotlight(activeReelIdx);
      return;
    }

    s3Theater.classList.remove("is-morphing");
    s3Theater.classList.add("is-puzzle-snap", "is-puzzle-intro");
    void s3Theater.offsetWidth;
    requestAnimationFrame(() => {
      if (s3Theater) s3Theater.classList.remove("is-puzzle-snap");
    });

    videoPuzzleTimer = setTimeout(() => {
      if (currentSpread === 2 && videoPuzzleActive) {
        finishVideoPuzzleIntro(activeReelIdx);
      }
    }, DESK_PUZZLE_HOLD_MS);
  }

  function stopVideoProgressLoop() {
    if (spotProgressRaf) {
      cancelAnimationFrame(spotProgressRaf);
      spotProgressRaf = null;
    }
    clearTimeout(spotFallbackTimer);
    spotFallbackTimer = null;
  }

  function syncVideoSegmentBars(progress) {
    thSegs.forEach((seg, i) => {
      seg.classList.toggle("is-seen", i < activeReelIdx);
      const fill = thSegFills[i];
      if (!fill) return;
      if (i < activeReelIdx) fill.style.transform = "scaleX(1)";
      else if (i > activeReelIdx) fill.style.transform = "scaleX(0)";
      else fill.style.transform = `scaleX(${Math.max(0, Math.min(1, progress)).toFixed(4)})`;
    });
  }

  function tickVideoSpotProgress() {
    if (currentSpread !== 2 || lb.classList.contains("open") || document.hidden) {
      spotProgressRaf = null;
      return;
    }
    const v = spotVideos[activeReelIdx];
    if (v && v.duration > 0 && isFinite(v.duration)) {
      syncVideoSegmentBars(v.currentTime / v.duration);
    }
    spotProgressRaf = requestAnimationFrame(tickVideoSpotProgress);
  }

  function startVideoProgressLoop() {
    stopVideoProgressLoop();
    if (currentSpread !== 2 || lb.classList.contains("open") || document.hidden) return;
    spotProgressRaf = requestAnimationFrame(tickVideoSpotProgress);

    // Safety fallback ONLY if a browser/network blocks media decode completely (currentTime stays ~0)
    const targetIdx = activeReelIdx;
    spotFallbackTimer = setTimeout(() => {
      const v = spotVideos[targetIdx];
      if (
        currentSpread === 2 &&
        activeReelIdx === targetIdx &&
        !spotHoldPaused &&
        !spotHoverPaused &&
        !lb.classList.contains("open") &&
        !document.hidden &&
        v && v.currentTime < 0.25 &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        selectVideoSpotlight(activeReelIdx + 1);
      }
    }, 12000);
  }

  function updateVideoSpotlightUI() {
    const n = REELS_DATA.length;
    spotCards.forEach((card, i) => {
      const pos = computeCircularSpotPos(i, activeReelIdx, n);
      card.setAttribute("data-pos", pos);
      card.setAttribute("aria-current", pos === "0" ? "true" : "false");
      card.setAttribute("aria-label", getReelTitle(i));
      const titleEl = card.querySelector(".spot-title");
      if (titleEl) titleEl.textContent = getReelTitle(i);
    });
  }

  function selectVideoSpotlight(idx) {
    const n = REELS_DATA.length;
    activeReelIdx = ((idx % n) + n) % n;
    spotPendingAdvance = false;
    updateVideoSpotlightUI();
    syncVideoSegmentBars(0);

    // ONLY the centered hero video plays in HD; flanking videos remain paused in cinematic shadow!
    const nextIdx = (activeReelIdx + 1) % n;
    spotVideos.forEach((v, i) => {
      if (i === activeReelIdx) {
        ensureVideoLoaded(v);
        try { v.currentTime = 0; } catch (_) {}
        if (currentSpread === 2 && !lb.classList.contains("open") && !spotHoldPaused) {
          v.play().catch(() => {});
        }
      } else {
        if (!v.paused) v.pause();
        if (i === nextIdx) ensureVideoLoaded(v);
      }
    });

    startVideoProgressLoop();
  }

  function activateVideoSpotlight(idx) {
    selectVideoSpotlight(typeof idx === "number" ? idx : activeReelIdx);
  }

  function pauseVideoSpotlight() {
    stopVideoProgressLoop();
    spotHoldPaused = false;
    spotPendingAdvance = false;
    spotVideos.forEach(v => { if (!v.paused) v.pause(); });
  }

  if (thPrevBtn) thPrevBtn.addEventListener("click", () => selectVideoSpotlight(activeReelIdx - 1));
  if (thNextBtn) thNextBtn.addEventListener("click", () => selectVideoSpotlight(activeReelIdx + 1));
  if (thZoomBtn) thZoomBtn.addEventListener("click", () => openVideoLightbox(activeReelIdx));

  // Desktop mouse hover pauses auto-advancing while cursor inspects Spotlight; resumes when cursor leaves
  if (s3Theater) {
    s3Theater.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || videoPuzzleActive) return;
      spotHoverPaused = true;
      s3Theater.classList.add("is-paused");
    });
    s3Theater.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      spotHoverPaused = false;
      s3Theater.classList.remove("is-paused");
      if (currentSpread === 2 && !videoPuzzleActive && !lb.classList.contains("open") && !spotHoldPaused) {
        const v = spotVideos[activeReelIdx];
        if (v && v.paused) v.play().catch(() => {});
        if (!spotProgressRaf) startVideoProgressLoop();
      }
    });
  }

  // Touch hold & finger swipe inside Video Spotlight:
  // Touching pauses playback/progress immediately; swiping changes video; lifting finger resumes video-end progression!
  if (spotStage) {
    let vTouchStartX = 0, vTouchStartY = 0;
    spotStage.addEventListener("touchstart", (e) => {
      if (currentSpread !== 2 || lb.classList.contains("open") || e.touches.length !== 1) return;
      e.stopPropagation();
      spotHoldPaused = true;
      vTouchStartX = e.touches[0].clientX;
      vTouchStartY = e.touches[0].clientY;
      const activeVid = spotVideos[activeReelIdx];
      if (activeVid && !activeVid.paused) activeVid.pause();
    }, { passive: true });

    spotStage.addEventListener("touchmove", (e) => {
      if (!spotHoldPaused || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - vTouchStartX;
      const dy = e.touches[0].clientY - vTouchStartY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, { passive: false });

    const endVideoTouch = (e) => {
      if (!spotHoldPaused) return;
      e.stopPropagation();
      const t = e.changedTouches && e.changedTouches[0];
      const dx = t ? t.clientX - vTouchStartX : 0;
      spotHoldPaused = false;
      if (Math.abs(dx) > 36) {
        selectVideoSpotlight(dx < 0 ? activeReelIdx + 1 : activeReelIdx - 1);
      } else if (spotPendingAdvance) {
        spotPendingAdvance = false;
        selectVideoSpotlight(activeReelIdx + 1);
      } else if (currentSpread === 2 && !lb.classList.contains("open")) {
        const activeVid = spotVideos[activeReelIdx];
        if (activeVid) activeVid.play().catch(() => {});
        if (!spotProgressRaf) startVideoProgressLoop();
      }
    };
    spotStage.addEventListener("touchend", endVideoTouch, { passive: true });
    spotStage.addEventListener("touchcancel", endVideoTouch, { passive: true });
  }

  /* =====================================================================
     MOBILE-ONLY VERTICAL REELS ENGINE (6 Live Puzzle Squares <-> Full-Screen Reels)
     ===================================================================== */
  let reelVideos = [];

  function buildReelsSlides() {
    if (!reelsTrack) return;
    reelsTrack.innerHTML = REELS_DATA.map((r, i) => `
      <div class="reel-slide" data-slide="${i}">
        <video muted loop playsinline preload="none" poster="${r.poster}" data-src="${r.src}"></video>
      </div>
    `).join("");
    reelVideos = Array.from(reelsTrack.querySelectorAll("video"));
  }
  buildReelsSlides();

  function hideReelsSwipeHint() {
    clearTimeout(reelsHintTimer);
    if (reelsSwipeHint) reelsSwipeHint.classList.remove("is-visible");
  }

  function showReelsSwipeHint(isLast) {
    if (!reelsSwipeHint || !reelsSwipeText) return;
    clearTimeout(reelsHintTimer);
    reelsSwipeText.textContent = isLast ? I18N[lang].reelSwipeEnd : I18N[lang].reelSwipe;
    reelsSwipeHint.classList.add("is-visible");
    reelsHintTimer = setTimeout(() => {
      reelsSwipeHint.classList.remove("is-visible");
    }, isLast ? 2600 : 3400);
  }

  function updateReelsUI() {
    if (!reelsCaption || !reelsCount) return;
    reelsCaption.textContent = getReelTitle(activeReelIdx);
    reelsCount.textContent = `${activeReelIdx + 1} / ${REELS_DATA.length}`;
    reelsSegs.forEach((seg, i) => {
      seg.classList.toggle("is-current", i === activeReelIdx);
      seg.classList.toggle("is-seen", i < activeReelIdx);
    });
  }

  function activateReelMedia(idx) {
    reelVideos.forEach((v, i) => {
      if (i === idx) {
        ensureVideoLoaded(v);
        try { v.currentTime = 0; } catch (_) {}
        v.play().catch(() => {});
      } else {
        if (!v.paused) v.pause();
        if (i === idx + 1) ensureVideoLoaded(v);
      }
    });
  }

  function goToReel(idx, instant) {
    const clamped = Math.max(0, Math.min(REELS_DATA.length - 1, idx));
    activeReelIdx = clamped;
    if (instant) reelsTrack.classList.add("is-dragging");
    else reelsTrack.classList.remove("is-dragging");
    reelsTrack.style.transform = `translate3d(0, ${-clamped * 100}%, 0)`;
    if (instant) {
      void reelsTrack.offsetHeight;
      reelsTrack.classList.remove("is-dragging");
    }
    updateReelsUI();
    activateReelMedia(clamped);
    if (!instant) {
      hideReelsSwipeHint();
      if (clamped === REELS_DATA.length - 1) {
        setTimeout(() => {
          if (reelsOpen && activeReelIdx === REELS_DATA.length - 1) {
            showReelsSwipeHint(true);
          }
        }, 420);
      }
    }
  }

  function nextReel() {
    if (!reelsOpen) return;
    hideReelsSwipeHint();
    if (activeReelIdx < REELS_DATA.length - 1) {
      goToReel(activeReelIdx + 1, false);
    } else {
      // End of Reels tour -> morph cleanly back to the 6 live moving puzzle squares!
      closeReels(false);
    }
  }

  function prevReel() {
    if (!reelsOpen) return;
    hideReelsSwipeHint();
    if (activeReelIdx > 0) {
      goToReel(activeReelIdx - 1, false);
    }
  }

  function openReels(startIdx, fromTileEl) {
    if (!reelsOverlay || !reelsStage) return;
    clearTimeout(reelsAutoTimer);
    clearTimeout(reelsCloseTimer);
    hasAutoDemoedReels = true;
    reelsOpen = true;
    pauseMobileGridVideos();

    goToReel(startIdx, true);

    const tile = fromTileEl || document.querySelector(`.reel-tile[data-reel-idx="${startIdx}"]`);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    reelsStage.style.transition = "none";
    reelsStage.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
    reelsOverlay.classList.add("open");

    if (tile && !reduced) {
      const src = tile.getBoundingClientRect();
      const dst = reelsStage.getBoundingClientRect();
      if (src.width > 0 && dst.width > 0) {
        const dx = Math.round((src.left + src.width / 2) - (dst.left + dst.width / 2));
        const dy = Math.round((src.top + src.height / 2) - (dst.top + dst.height / 2));
        const sx = (src.width / dst.width).toFixed(4);
        const sy = (src.height / dst.height).toFixed(4);
        reelsStage.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        void reelsStage.offsetWidth;
        reelsStage.style.transition = "transform 0.56s cubic-bezier(0.22, 1, 0.36, 1)";
        reelsStage.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      }
    }

    const isLast = startIdx === REELS_DATA.length - 1;
    clearTimeout(reelsHintTimer);
    reelsHintTimer = setTimeout(() => {
      if (reelsOpen) showReelsSwipeHint(isLast);
    }, 340);
  }

  function closeReels(instant) {
    if (!reelsOpen) return;
    reelsOpen = false;
    hasAutoDemoedReels = true;
    clearTimeout(reelsAutoTimer);
    clearTimeout(reelsCloseTimer);
    hideReelsSwipeHint();

    reelVideos.forEach(v => { if (!v.paused) v.pause(); });

    const tile = document.querySelector(`.reel-tile[data-reel-idx="${activeReelIdx}"]`);
    const reduced = instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (tile && !reduced && currentSpread === 2 && isMobileViewport()) {
      const src = tile.getBoundingClientRect();
      const dst = reelsStage.getBoundingClientRect();
      if (src.width > 0 && dst.width > 0) {
        const dx = Math.round((src.left + src.width / 2) - (dst.left + dst.width / 2));
        const dy = Math.round((src.top + src.height / 2) - (dst.top + dst.height / 2));
        const sx = (src.width / dst.width).toFixed(4);
        const sy = (src.height / dst.height).toFixed(4);
        reelsStage.style.transition = "transform 0.46s cubic-bezier(0.22, 1, 0.36, 1)";
        reelsStage.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
      }
    }

    reelsOverlay.classList.remove("open");

    reelsCloseTimer = setTimeout(() => {
      if (reelsStage) {
        reelsStage.style.transition = "none";
        reelsStage.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      }
      if (!reelsOpen && isMobileViewport() && currentSpread >= 1 && currentSpread <= 3) {
        playMobileGridVideos();
      }
    }, instant ? 20 : 240);
  }

  // Tapping any of the 6 mobile puzzle squares FLIP-morphs cleanly into Reels at that video
  document.querySelectorAll(".reel-tile[data-reel-idx]").forEach(tile => {
    tile.addEventListener("click", () => {
      if (!isMobileViewport()) return;
      openReels(Number(tile.getAttribute("data-reel-idx")), tile);
    });
  });

  if (reelsCloseBtn) reelsCloseBtn.addEventListener("click", () => closeReels(false));

  // Native-feeling vertical finger-follow touch swipe inside Mobile Reels
  let reelTouchStartY = 0;
  let reelTouchStartX = 0;
  let reelDragDy = 0;
  let reelDragging = false;

  if (reelsViewport) {
    reelsViewport.addEventListener("touchstart", (e) => {
      if (!reelsOpen || e.touches.length !== 1) return;
      e.stopPropagation();
      reelDragging = true;
      reelDragDy = 0;
      reelTouchStartY = e.touches[0].clientY;
      reelTouchStartX = e.touches[0].clientX;
      reelsTrack.classList.add("is-dragging");
    }, { passive: true });

    reelsViewport.addEventListener("touchmove", (e) => {
      if (!reelDragging || !reelsOpen || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - reelTouchStartY;
      const dx = e.touches[0].clientX - reelTouchStartX;
      if (Math.abs(dy) > Math.abs(dx)) {
        e.preventDefault();
        e.stopPropagation();
        const atStart = activeReelIdx === 0 && dy > 0;
        const atEnd = activeReelIdx === REELS_DATA.length - 1 && dy < 0;
        reelDragDy = (atStart || atEnd) ? dy * 0.42 : dy;
        reelsTrack.style.transform = `translate3d(0, calc(${-activeReelIdx * 100}% + ${reelDragDy}px), 0)`;
      }
    }, { passive: false });

    const endReelTouch = (e) => {
      if (!reelDragging || !reelsOpen) return;
      e.stopPropagation();
      reelDragging = false;
      reelsTrack.classList.remove("is-dragging");
      if (reelDragDy < -48) {
        nextReel();
      } else if (reelDragDy > 48) {
        if (activeReelIdx > 0) prevReel();
        else if (reelDragDy > 72) closeReels(false);
        else reelsTrack.style.transform = `translate3d(0, ${-activeReelIdx * 100}%, 0)`;
      } else {
        reelsTrack.style.transform = `translate3d(0, ${-activeReelIdx * 100}%, 0)`;
      }
      reelDragDy = 0;
    };
    reelsViewport.addEventListener("touchend", endReelTouch, { passive: true });
    reelsViewport.addEventListener("touchcancel", endReelTouch, { passive: true });
  }

  // Pause cleanly when browser tab is hidden and resume when visible
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopVideoProgressLoop();
      stopDesktopCocktailShowcase();
      spotVideos.forEach(v => { if (!v.paused) v.pause(); });
      reelVideos.forEach(v => { if (!v.paused) v.pause(); });
      pauseMobileGridVideos();
    } else {
      if (isMobileViewport()) {
        if (reelsOpen && reelVideos[activeReelIdx]) {
          reelVideos[activeReelIdx].play().catch(() => {});
        } else if (currentSpread >= 1 && currentSpread <= 3) {
          playMobileGridVideos();
        }
      } else {
        if (currentSpread === 2 && !videoPuzzleActive && !lb.classList.contains("open") && !spotHoldPaused) {
          const v = spotVideos[activeReelIdx];
          if (v) v.play().catch(() => {});
          startVideoProgressLoop();
        }
        if (currentSpread === 1 && !cocktailPuzzleActive && !drinkUserPaused && !lb.classList.contains("open")) {
          restartDesktopCocktailCycle();
        }
      }
    }
  });

  /* =====================================================================
     EXPANDED FULL-SCREEN LIGHTBOX (Magnifying Glass -> Zoomed View with Clear X)
     ===================================================================== */
  function openImageLightbox(src, title) {
    stopDesktopCocktailShowcase();
    lb.classList.remove("is-video");
    lbVid.pause();
    lbImg.src = src;
    lbCap.textContent = title || "";
    lb.classList.add("open");
  }

  function openVideoLightbox(idx) {
    const item = REELS_DATA[idx];
    if (!item) return;
    const bgVid = spotVideos[idx];
    const startAt = (bgVid && bgVid.currentTime > 0 && bgVid.duration && bgVid.currentTime < bgVid.duration - 0.5)
      ? bgVid.currentTime
      : 0;
    pauseVideoSpotlight();
    lb.classList.add("is-video");
    lbVid.poster = item.poster || "";
    if (lbVid.getAttribute("src") !== item.src) {
      lbVid.src = item.src;
    }
    try { lbVid.currentTime = startAt; } catch (_) {}
    lbCap.textContent = getReelTitle(idx);
    lb.classList.add("open");
    lbVid.play().catch(() => {});
  }

  function closeLightbox() {
    if (!lb.classList.contains("open")) return;
    const wasVideo = lb.classList.contains("is-video");
    const resumeAt = wasVideo ? lbVid.currentTime : 0;
    lb.classList.remove("open");
    lbVid.pause();

    if (currentSpread === 2 && !isMobileViewport()) {
      const v = spotVideos[activeReelIdx];
      if (v) {
        ensureVideoLoaded(v);
        if (wasVideo && resumeAt > 0 && v.duration && resumeAt < v.duration - 0.4) {
          try { v.currentTime = resumeAt; } catch (_) {}
        }
        if (!spotHoldPaused) v.play().catch(() => {});
      }
      startVideoProgressLoop();
    } else if (currentSpread === 1 && !isMobileViewport() && !drinkUserPaused && !cocktailPuzzleActive) {
      restartDesktopCocktailCycle();
    }
  }

  document.querySelectorAll("[data-zoom]").forEach(card => {
    card.addEventListener("click", () => {
      openImageLightbox(card.getAttribute("data-zoom"), card.getAttribute("data-zoom-title") || "");
    });
  });

  document.getElementById("lbX").addEventListener("click", closeLightbox);
  lbVid.addEventListener("click", closeLightbox);
  lbImg.addEventListener("click", closeLightbox);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });

  // Spread 5 Ledger & Mobile Spring-Sliding Switch (Zero Height Jump!)
  const s5Slider = document.getElementById("s5Slider");
  const s5PaneBtns = Array.from(document.querySelectorAll("[data-s5-pane]"));

  function syncS5Slider(instant) {
    if (!s5Slider) return;
    const active = s5PaneBtns.find(b => b.classList.contains("active"));
    if (!active || !active.offsetWidth) return;
    if (instant) s5Slider.style.transition = "none";
    s5Slider.style.width = active.offsetWidth + "px";
    s5Slider.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
    if (instant) {
      void s5Slider.offsetWidth;
      s5Slider.style.transition = "";
    }
  }

  function renderLedger() {
    document.getElementById("s5Ledger").innerHTML = I18N[lang].experience.map(e => `
      <div class="ledger-row">
        <span class="ledger-role">${e.r}</span>
        <span class="ledger-venue">${e.v}</span>
        <span class="ledger-date">${e.d}</span>
      </div>
    `).join("");
  }

  s5PaneBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-s5-pane");
      s5PaneBtns.forEach(b => b.classList.toggle("active", b === btn));
      syncS5Slider(false);
      document.querySelectorAll("[data-s5-col]").forEach(col => {
        col.classList.toggle("is-mobile-active", col.getAttribute("data-s5-col") === target);
      });
    });
  });

  // Language Engine (re-measures sliding dock & Trayectoria switch widths cleanly!)
  function applyLanguage(newLang) {
    lang = newLang;
    const t = I18N[lang];
    document.documentElement.lang = lang;
    langSwitch.setAttribute("data-active", lang);
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key.startsWith("nav")) {
        const i = Number(key.replace("nav", ""));
        if (t.nav[i]) el.textContent = t.nav[i];
      } else if (t[key]) {
        el.textContent = t[key];
      }
    });
    if (!introRunning) renderWelcomeWords();
    if (t.langNames) {
      document.querySelectorAll(".lang-flag-item[data-flag]").forEach(item => {
        const code = item.getAttribute("data-flag");
        const name = t.langNames[code];
        if (name) {
          item.setAttribute("title", name);
          item.setAttribute("aria-label", `${name} (${code.toUpperCase()})`);
        }
      });
    }
    updateVideoSpotlightUI();
    updateReelsUI();
    document.getElementById("ctaWa").href = t.waUrl;
    renderCocktailThumbs();
    renderLedger();
    requestAnimationFrame(() => {
      syncDockIndicator(true);
      syncS5Slider(true);
    });
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b === btn));
      applyLanguage(next);
    });
  });

  applyLanguage("es");
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      syncDockIndicator(true);
      syncS5Slider(true);
    });
  }
  startIntro();
})();
