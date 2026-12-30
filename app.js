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
      s3Sub: "Selecciona cualquier vídeo para verlo en detalle",
      r0Title: "Coctelería",
      r5Title: "Latte Art · Cisne",
      reelSwipe: "Desliza hacia arriba",
      reelSwipeEnd: "Desliza para volver",
      thShelfLabel: "Secuencia en barra",
      thGridBtn: "Vista mosaico",
      thCue: "Siguiente vídeo",
      thCueEnd: "Volver al mosaico",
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
      s3Sub: "Select any video to watch in full",
      r0Title: "Cocktails",
      r5Title: "Latte Art · Swan",
      reelSwipe: "Swipe up",
      reelSwipeEnd: "Swipe to return",
      thShelfLabel: "Behind the bar sequence",
      thGridBtn: "Mosaic view",
      thCue: "Next video",
      thCueEnd: "Back to mosaic",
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
  let reelsOpen = false;
  let deskTheaterOpen = false;
  let hasUserClosedSpotlight = false;
  let activeReelIdx = 0;
  let hasAutoDemoedReels = false;
  let reelsAutoTimer = null;
  let reelsHintTimer = null;
  let spotAutoTimer = null;
  let drinkAutoTimer = null;
  let drinkHoverPaused = false;
  let reelsWheelLock = false;
  const SPOTLIGHT_MS = 7500;
  const DRINK_AUTO_MS = 4800;

  const mosaicStage = document.getElementById("mosaic-stage");
  const mosaicRect = document.getElementById("mosaicRect");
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
  const s3StageShell = document.getElementById("s3StageShell");
  const s3Theater = document.getElementById("s3Theater");
  const spotStage = document.getElementById("spotStage");
  const thSegs = Array.from(document.querySelectorAll("#thSegs .r-seg"));
  const thPrevBtn = document.getElementById("thPrev");
  const thNextBtn = document.getElementById("thNext");
  const thCloseBtn = document.getElementById("thCloseBtn");
  const s2ProgressFill = document.getElementById("s2ProgressFill");
  const reelsOverlay = document.getElementById("reelsOverlay");
  const reelsStage = document.getElementById("reelsStage");
  const reelsViewport = document.getElementById("reelsViewport");
  const reelsTrack = document.getElementById("reelsTrack");
  const reelsSegs = Array.from(document.querySelectorAll("#reelsSegs .r-seg"));
  const reelsCaption = document.getElementById("reelsCaption");
  const reelsCount = document.getElementById("reelsCount");
  const reelsSwipeHint = document.getElementById("reelsSwipeHint");
  const reelsSwipeText = document.getElementById("reelsSwipeText");
  const reelPrevBtn = document.getElementById("reelPrevBtn");
  const reelNextBtn = document.getElementById("reelNextBtn");
  const reelsCloseBtn = document.getElementById("reelsClose");

  function isMobileViewport() {
    return window.innerWidth <= 860;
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
    updateCocktailMarqueeState();
    syncDesktopCocktailShowcase();
    if (reelsOpen && !isMobileViewport()) closeReels(true);
    if (deskTheaterOpen && isMobileViewport()) closeDesktopTheater(true);
    if (!isMobileViewport() && currentSpread === 2 && !deskTheaterOpen && !hasUserClosedSpotlight && !introRunning) {
      openDesktopTheater(activeReelIdx);
    }
    if (introRunning && !mosaicStage.classList.contains("is-dispersing")) {
      computeMosaicTargetFrame();
    }
  });

  /* =====================================================================
     3.5-SECOND LIVING PUZZLE MOSAIC -> FLUSH JIGSAW-LOCK MORPH TO PORTADA
     ===================================================================== */
  const s1GridEl = document.querySelector(".s1-grid");

  function computeMosaicTargetFrame() {
    if (!s1GridEl || !mosaicRect) return;
    // Measure natural un-transformed mosaicRect vs exact final rendered Portada .s1-grid bounds
    const src = mosaicRect.getBoundingClientRect();
    const dst = s1GridEl.getBoundingClientRect();
    if (!src.width || !src.height || !dst.width || !dst.height) return;

    const dx = Math.round((dst.left + dst.width / 2) - (src.left + src.width / 2));
    const dy = Math.round((dst.top + dst.height / 2) - (src.top + src.height / 2));
    const sx = dst.width / src.width;
    const sy = dst.height / src.height;
    const maxS = Math.max(sx, sy);
    // Inverse inner media scale keeps every tile photo/video 100% undistorted while frame shrinks
    const invSx = (maxS / sx).toFixed(4);
    const invSy = (maxS / sy).toFixed(4);

    mosaicRect.style.setProperty("--mx", dx + "px");
    mosaicRect.style.setProperty("--my", dy + "px");
    mosaicRect.style.setProperty("--msx", sx.toFixed(4));
    mosaicRect.style.setProperty("--msy", sy.toFixed(4));
    mosaicRect.style.setProperty("--inv-sx", invSx);
    mosaicRect.style.setProperty("--inv-sy", invSy);
  }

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
    }, 240);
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
    introRunning = true;

    // Reset to spread 0 BEFORE morph so Portada is already static and rendered 1:1 underneath
    goToSpread(0, true);
    document.body.classList.add("intro-active");
    mosaicStage.classList.remove("is-done", "is-dispersing");
    mosaicProgress.classList.remove("running");

    mosaicStage.querySelectorAll("video").forEach(v => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });

    runWelcomeReveal();

    requestAnimationFrame(() => {
      computeMosaicTargetFrame();
      syncDockIndicator(true);
      requestAnimationFrame(() => {
        mosaicProgress.classList.add("running");
      });
    });

    introTimer = setTimeout(disperseIntro, 3500);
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
    document.querySelectorAll("#s3Puzzle video").forEach(v => {
      ensureVideoLoaded(v);
    });
  }

  function pauseAllGridVideos() {
    document.querySelectorAll("#s3Puzzle video").forEach(v => {
      if (!v.paused) v.pause();
    });
  }

  function disperseIntro() {
    if (!introRunning) return;
    clearTimeout(introTimer);
    clearTimeout(welcomeRevealTimer);

    // Pause intro videos AND re-measure live final Portada size (post-fonts & post-images!) before locking
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());
    computeMosaicTargetFrame();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!introRunning) return;
        mosaicStage.classList.add("is-dispersing");

        // Remove intro overlay right after lock (0-860ms) + smooth curtain wipe (840-1720ms) finishes
        cleanupTimer = setTimeout(() => {
          document.body.classList.remove("intro-active");
          mosaicStage.classList.add("is-done");
          introRunning = false;
          // Delay video pre-buffer until after GPU layers settle
          warmTimer = setTimeout(warmUpBarVideos, 180);
        }, 1780);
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

  function playAllBarVideos() {
    if (reelsOpen || deskTheaterOpen) return;
    // Mobile: keep all 6 ultra-light puzzle tiles live; Desktop: keep mosaic calm (single hover-to-preview)
    if (!isMobileViewport()) {
      pauseAllGridVideos();
      return;
    }
    warmUpBarVideos();
    document.querySelectorAll("#s3Puzzle video").forEach(v => {
      ensureVideoLoaded(v);
      if (v.paused) v.play().catch(() => {});
    });
  }

  function goToSpread(idx, instantDock) {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    const wasCover = document.body.classList.contains("is-cover");
    const isCover = clamped === 0;
    currentSpread = clamped;

    clearTimeout(reelsAutoTimer);
    if (reelsOpen && clamped !== 2) {
      closeReels(true);
    }
    if (deskTheaterOpen && clamped !== 2) {
      closeDesktopTheater(true);
    }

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

    // Spread 2 motion: Mobile = slow leftward thumbnail marquee | Desktop = subtle auto-showcase + living drift
    updateCocktailMarqueeState();
    syncDesktopCocktailShowcase();

    // Spread 3 media lifecycle
    clearTimeout(videoPauseTimer);
    const inVideoZone = (clamped >= 1 && clamped <= 3);
    if (inVideoZone) {
      if (!lb.classList.contains("open") && !reelsOpen && !deskTheaterOpen) {
        playAllBarVideos();
      }
    } else {
      videoPauseTimer = setTimeout(() => {
        if (currentSpread < 1 || currentSpread > 3) {
          pauseAllGridVideos();
        }
      }, 650);
    }

    // Spread 3 Desktop: open directly into Centered Cinematic Spotlight (1 active video, flanking cards shadowed)
    // unless the user explicitly clicked X to pick from the calm 6-tile mosaic.
    if (clamped === 2 && !isMobileViewport() && !hasUserClosedSpotlight && !deskTheaterOpen && !introRunning) {
      openDesktopTheater(activeReelIdx);
      return;
    }

    // Spread 3 Mobile: first-visit ONLY auto-demo from 6 live puzzle tiles into vertical Reels
    if (
      clamped === 2 &&
      isMobileViewport() &&
      !hasAutoDemoedReels &&
      !reelsOpen &&
      !introRunning &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      reelsAutoTimer = setTimeout(() => {
        if (currentSpread === 2 && isMobileViewport() && !hasAutoDemoedReels && !reelsOpen && !introRunning) {
          const firstTile = document.querySelector('.reel-tile[data-reel-idx="0"]');
          openReels(0, firstTile);
        }
      }, 1050);
    }
  }

  prevBtn.addEventListener("click", () => goToSpread(currentSpread - 1));
  nextBtn.addEventListener("click", () => goToSpread(currentSpread + 1));
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToSpread(Number(el.getAttribute("data-go"))));
  });

  window.addEventListener("wheel", (e) => {
    if (introRunning || lb.classList.contains("open")) return;
    if (reelsOpen) {
      if (Math.abs(e.deltaY) < 18 || reelsWheelLock) return;
      reelsWheelLock = true;
      if (e.deltaY > 0) nextReel();
      else prevReel();
      setTimeout(() => { reelsWheelLock = false; }, 480);
      return;
    }
    if (deskTheaterOpen && e.target.closest("#s3Theater")) {
      if (Math.abs(e.deltaY) < 18 || reelsWheelLock) return;
      reelsWheelLock = true;
      if (e.deltaY > 0) nextDesktopReel();
      else prevDesktopReel();
      setTimeout(() => { reelsWheelLock = false; }, 420);
      return;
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
    if (introRunning || reelsOpen || e.touches.length !== 1) return;
    touchIgnore = !!e.target.closest(".s2-thumbs");
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.getElementById("spreadStage").addEventListener("touchend", (e) => {
    if (introRunning || reelsOpen || touchIgnore || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goToSpread(dx < 0 ? currentSpread + 1 : currentSpread - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (reelsOpen) {
      if (e.key === "Escape") { closeReels(); return; }
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); nextReel(); return; }
      if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); prevReel(); return; }
      return;
    }
    if (deskTheaterOpen) {
      if (e.key === "Escape") { hasUserClosedSpotlight = true; closeDesktopTheater(false); return; }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); nextDesktopReel(); return; }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); prevDesktopReel(); return; }
    }
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) { closeLightbox(); return; }
      if (introRunning) { disperseIntro(); return; }
    }
    if (introRunning || lb.classList.contains("open")) return;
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
    updateFeaturedDrink(true);
    updateCocktailMarqueeState();
  }

  function selectDrink(idx) {
    const drinks = I18N[lang].drinks;
    currentDrink = (idx + drinks.length) % drinks.length;
    s2Thumbs.querySelectorAll(".s2-thumb").forEach(b => {
      const match = Number(b.getAttribute("data-drink")) === currentDrink;
      b.classList.toggle("is-selected", match);
      if (!b.classList.contains("is-clone")) {
        b.setAttribute("aria-selected", match ? "true" : "false");
      }
    });
    updateFeaturedDrink(false);
  }

  function stopDesktopCocktailShowcase() {
    clearTimeout(drinkAutoTimer);
    drinkAutoTimer = null;
    if (s2Wrap) {
      s2Wrap.classList.remove("is-living", "is-paused");
    }
    if (s2ProgressFill) {
      s2ProgressFill.classList.remove("is-running");
    }
  }

  function restartDesktopCocktailCycle() {
    clearTimeout(drinkAutoTimer);
    drinkAutoTimer = null;
    const canRun = (
      currentSpread === 1 &&
      !isMobileViewport() &&
      !drinkHoverPaused &&
      !document.hidden &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    if (!s2Wrap || !s2ProgressFill) return;

    s2Wrap.classList.remove("is-living");
    s2ProgressFill.classList.remove("is-running");
    if (!canRun) return;

    void s2Wrap.offsetWidth;
    s2Wrap.classList.add("is-living");
    s2ProgressFill.classList.add("is-running");
    drinkAutoTimer = setTimeout(() => {
      if (currentSpread === 1 && !isMobileViewport() && !drinkHoverPaused && !document.hidden) {
        selectDrink(currentDrink + 1);
      }
    }, DRINK_AUTO_MS);
  }

  function syncDesktopCocktailShowcase() {
    if (currentSpread !== 1 || isMobileViewport()) {
      stopDesktopCocktailShowcase();
      return;
    }
    if (!drinkHoverPaused) {
      restartDesktopCocktailCycle();
    }
  }

  const s2GridEl = document.querySelector(".s2-grid");
  if (s2GridEl) {
    s2GridEl.addEventListener("pointerenter", () => {
      if (isMobileViewport() || currentSpread !== 1) return;
      drinkHoverPaused = true;
      clearTimeout(drinkAutoTimer);
      drinkAutoTimer = null;
      if (s2Wrap) s2Wrap.classList.add("is-paused");
    });
    s2GridEl.addEventListener("pointerleave", () => {
      if (isMobileViewport()) return;
      drinkHoverPaused = false;
      if (s2Wrap) s2Wrap.classList.remove("is-paused");
      if (currentSpread === 1) restartDesktopCocktailCycle();
    });
  }

  function updateFeaturedDrink(instant) {
    const d = I18N[lang].drinks[currentDrink];
    const apply = () => {
      s2MainImg.src = d.img;
      s2MainImg.alt = d.t;
      s2MainTitle.textContent = d.t;
      s2Wrap.classList.toggle("is-contain", !!d.contain);
      s2Wrap.classList.remove("is-swapping");
      if (currentSpread === 1 && !isMobileViewport()) {
        if (!drinkHoverPaused) restartDesktopCocktailCycle();
        else if (s2ProgressFill) s2ProgressFill.classList.remove("is-running");
      }
    };
    if (instant) apply();
    else { s2Wrap.classList.add("is-swapping"); setTimeout(apply, 110); }
  }

  document.getElementById("drinkPrev").addEventListener("click", () => selectDrink(currentDrink - 1));
  document.getElementById("drinkNext").addEventListener("click", () => selectDrink(currentDrink + 1));

  /* =====================================================================
     SPREAD 3 — INTERACTIVE VERTICAL REELS VIEWER (FLIP Morph + Auto Demo)
     ===================================================================== */
  let reelVideos = [];
  let reelsCloseTimer = null;

  function getReelTitle(idx) {
    const item = REELS_DATA[idx];
    if (!item) return "";
    return item.titleKey && I18N[lang][item.titleKey] ? I18N[lang][item.titleKey] : item.title;
  }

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
    }, isLast ? 2600 : 3800);
  }

  function updateReelsUI() {
    if (!reelsCaption || !reelsCount) return;
    reelsCaption.textContent = getReelTitle(activeReelIdx);
    reelsCount.textContent = `${activeReelIdx + 1} / ${REELS_DATA.length}`;
    reelsSegs.forEach((seg, i) => {
      seg.classList.toggle("is-current", i === activeReelIdx);
      seg.classList.toggle("is-seen", i < activeReelIdx);
    });
    if (reelPrevBtn) reelPrevBtn.disabled = activeReelIdx === 0;
  }

  function activateReelMedia(idx) {
    reelVideos.forEach((v, i) => {
      if (i === idx) {
        ensureVideoLoaded(v);
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        if (!v.paused) v.pause();
        // Quietly warm up ONLY the very next reel so swiping forward is instant with zero stutter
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
      // End of Reels tour -> morph cleanly back to the live moving 6-tile puzzle grid!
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
    clearTimeout(reelsAutoTimer);
    clearTimeout(reelsCloseTimer);
    hasAutoDemoedReels = true;
    reelsOpen = true;
    pauseAllGridVideos();

    // Position track & start active HD Reel immediately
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

    // Show temporary swipe-up arrow cue at the bottom of the video for a few seconds
    const isLast = startIdx === REELS_DATA.length - 1;
    clearTimeout(reelsHintTimer);
    reelsHintTimer = setTimeout(() => {
      if (reelsOpen) showReelsSwipeHint(isLast);
    }, 320);
  }

  function closeReels(instant) {
    if (!reelsOpen) return;
    reelsOpen = false;
    hasAutoDemoedReels = true;
    clearTimeout(reelsAutoTimer);
    clearTimeout(reelsCloseTimer);
    hideReelsSwipeHint();

    // Pause HD Reels cleanly WITHOUT clearing src pipeline
    reelVideos.forEach(v => { if (!v.paused) v.pause(); });

    const tile = document.querySelector(`.reel-tile[data-reel-idx="${activeReelIdx}"]`);
    const reduced = instant || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (tile && !reduced && currentSpread === 2) {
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

    // Resume all 6 lightweight moving puzzle tiles smoothly so they remain live on screen!
    reelsCloseTimer = setTimeout(() => {
      reelsStage.style.transition = "none";
      reelsStage.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
      if (!reelsOpen && currentSpread >= 1 && currentSpread <= 3) {
        playAllBarVideos();
      }
    }, instant ? 20 : 240);
  }

  /* =====================================================================
     DESKTOP-NATIVE CENTERED CINEMATIC SPOTLIGHT (1 Center Hero + Shadowed Flanks)
     ===================================================================== */
  let spotCards = [];
  let spotVideos = [];

  function computeSpotPos(idx, active) {
    const n = REELS_DATA.length;
    const diff = (idx - active + n) % n;
    if (diff === 0) return 0;
    if (diff === 1) return 1;
    if (diff === 2) return 2;
    if (diff === n - 1) return -1;
    if (diff === n - 2) return -2;
    return 3;
  }

  function buildDesktopSpotlight() {
    if (!spotStage) return;
    spotStage.innerHTML = REELS_DATA.map((r, i) => `
      <button type="button" class="spot-card" data-spot-idx="${i}" data-pos="0" aria-label="${getReelTitle(i)}">
        <video muted loop playsinline preload="none" poster="${r.poster}" data-src="${r.src}" style="object-position:${r.pos}"></video>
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
        if (idx !== activeReelIdx) {
          selectDesktopReel(idx);
        }
      });
    });
  }
  buildDesktopSpotlight();

  function stopSpotlightAuto() {
    clearTimeout(spotAutoTimer);
    spotAutoTimer = null;
  }

  function restartSpotlightAuto() {
    stopSpotlightAuto();
    if (!deskTheaterOpen || currentSpread !== 2 || isMobileViewport() || document.hidden) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    thSegs.forEach((seg, i) => {
      seg.classList.remove("is-current", "is-seen");
      if (i < activeReelIdx) seg.classList.add("is-seen");
    });
    const curSeg = thSegs[activeReelIdx];
    if (curSeg) {
      void curSeg.offsetWidth;
      curSeg.classList.add("is-current");
    }

    spotAutoTimer = setTimeout(() => {
      if (deskTheaterOpen && currentSpread === 2 && !isMobileViewport() && !document.hidden) {
        nextDesktopReel();
      }
    }, SPOTLIGHT_MS);
  }

  function updateDesktopTheaterUI() {
    spotCards.forEach((card, i) => {
      const pos = computeSpotPos(i, activeReelIdx);
      card.setAttribute("data-pos", String(pos));
      card.setAttribute("aria-current", pos === 0 ? "true" : "false");
      card.setAttribute("aria-label", getReelTitle(i));
      const titleEl = card.querySelector(".spot-title");
      if (titleEl) titleEl.textContent = getReelTitle(i);
    });
    if (!deskTheaterOpen) {
      thSegs.forEach((seg, i) => {
        seg.classList.toggle("is-seen", i < activeReelIdx);
        seg.classList.remove("is-current");
      });
    }
  }

  function selectDesktopReel(idx) {
    const n = REELS_DATA.length;
    activeReelIdx = ((idx % n) + n) % n;
    updateDesktopTheaterUI();

    // ONLY the centered hero plays in HD; flanking videos remain paused in cinematic shadow!
    const nextIdx = (activeReelIdx + 1) % n;
    spotVideos.forEach((v, i) => {
      if (i === activeReelIdx) {
        ensureVideoLoaded(v);
        try { v.currentTime = 0; } catch (_) {}
        v.play().catch(() => {});
      } else {
        if (!v.paused) v.pause();
        if (i === nextIdx) ensureVideoLoaded(v);
      }
    });

    restartSpotlightAuto();
  }

  function openDesktopTheater(startIdx) {
    if (!s3StageShell || !s3Theater) return;
    clearTimeout(reelsAutoTimer);
    deskTheaterOpen = true;
    pauseAllGridVideos();

    s3StageShell.classList.add("is-theater");
    s3Theater.setAttribute("aria-hidden", "false");
    selectDesktopReel(startIdx);
  }

  function closeDesktopTheater(instant) {
    if (!deskTheaterOpen) return;
    deskTheaterOpen = false;
    clearTimeout(reelsAutoTimer);
    stopSpotlightAuto();

    spotVideos.forEach(v => { if (!v.paused) v.pause(); });
    thSegs.forEach(seg => seg.classList.remove("is-current"));

    if (s3StageShell) s3StageShell.classList.remove("is-theater");
    if (s3Theater) s3Theater.setAttribute("aria-hidden", "true");

    // Mobile resumes all 6 grid loops; Desktop keeps mosaic calm (single tile hover preview)
    setTimeout(() => {
      if (!deskTheaterOpen && !reelsOpen && currentSpread >= 1 && currentSpread <= 3) {
        playAllBarVideos();
      }
    }, instant ? 20 : 180);
  }

  function nextDesktopReel() {
    if (!deskTheaterOpen) return;
    selectDesktopReel(activeReelIdx + 1);
  }

  function prevDesktopReel() {
    if (!deskTheaterOpen) return;
    selectDesktopReel(activeReelIdx - 1);
  }

  if (thPrevBtn) thPrevBtn.addEventListener("click", prevDesktopReel);
  if (thNextBtn) thNextBtn.addEventListener("click", nextDesktopReel);
  if (thCloseBtn) {
    thCloseBtn.addEventListener("click", () => {
      hasUserClosedSpotlight = true;
      closeDesktopTheater(false);
    });
  }

  // Click any of the 6 puzzle tiles -> Mobile: Vertical Reels | Desktop: Centered Cinema Spotlight!
  // On Desktop mosaic, hovering a single tile previews ONLY that video (zero multi-video clutter).
  document.querySelectorAll(".reel-tile[data-reel-idx]").forEach(tile => {
    const vid = tile.querySelector("video");
    tile.addEventListener("pointerenter", () => {
      if (isMobileViewport() || deskTheaterOpen || !vid) return;
      ensureVideoLoaded(vid);
      vid.play().catch(() => {});
    });
    tile.addEventListener("pointerleave", () => {
      if (isMobileViewport() || deskTheaterOpen || !vid) return;
      if (!vid.paused) vid.pause();
    });
    tile.addEventListener("click", () => {
      const idx = Number(tile.getAttribute("data-reel-idx"));
      if (isMobileViewport()) {
        openReels(idx, tile);
      } else {
        hasUserClosedSpotlight = false;
        openDesktopTheater(idx);
      }
    });
  });

  // Pause timers cleanly when browser tab is hidden and resume when visible
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopSpotlightAuto();
      stopDesktopCocktailShowcase();
      spotVideos.forEach(v => { if (!v.paused) v.pause(); });
    } else {
      if (deskTheaterOpen && currentSpread === 2 && !isMobileViewport()) {
        const activeVid = spotVideos[activeReelIdx];
        if (activeVid) activeVid.play().catch(() => {});
        restartSpotlightAuto();
      }
      if (currentSpread === 1 && !isMobileViewport() && !drinkHoverPaused) {
        restartDesktopCocktailCycle();
      }
    }
  });

  if (reelsCloseBtn) reelsCloseBtn.addEventListener("click", () => closeReels(false));
  if (reelPrevBtn) reelPrevBtn.addEventListener("click", prevReel);
  if (reelNextBtn) reelNextBtn.addEventListener("click", nextReel);
  if (reelsOverlay) {
    reelsOverlay.addEventListener("click", (e) => {
      if (e.target === reelsOverlay) closeReels(false);
    });
  }

  // Native-feeling vertical finger-follow touch swipe inside Mobile Reels Viewer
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

    reelsViewport.addEventListener("touchend", (e) => {
      if (!reelDragging || !reelsOpen) return;
      e.stopPropagation();
      reelDragging = false;
      reelsTrack.classList.remove("is-dragging");
      if (reelDragDy < -48) {
        nextReel(); // Swiping up on last reel automatically returns to the live puzzle grid!
      } else if (reelDragDy > 48) {
        if (activeReelIdx > 0) prevReel();
        else if (reelDragDy > 72) closeReels(false);
        else reelsTrack.style.transform = `translate3d(0, ${-activeReelIdx * 100}%, 0)`;
      } else {
        reelsTrack.style.transform = `translate3d(0, ${-activeReelIdx * 100}%, 0)`;
      }
      reelDragDy = 0;
    }, { passive: true });
  }

  // Minimal GPU Image Lightbox (Specialty Coffee Cards)
  function closeLightbox() {
    if (!lb.classList.contains("open")) return;
    lb.classList.remove("open");
    lbVid.pause();
  }

  document.querySelectorAll("[data-zoom]").forEach(card => {
    card.addEventListener("click", () => {
      lb.classList.remove("is-video");
      lbVid.pause();
      lbImg.src = card.getAttribute("data-zoom");
      lbCap.textContent = card.getAttribute("data-zoom-title") || "";
      lb.classList.add("open");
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
    updateReelsUI();
    updateDesktopTheaterUI();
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
      if (introRunning && !mosaicStage.classList.contains("is-dispersing")) {
        computeMosaicTargetFrame();
      }
    });
  }
  startIntro();
})();
