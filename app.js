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
      r1Title: "Coctelería",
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
        { img: "./assets/img/cocktail-berry-icebowl.webp", t: "Frutos Rojos" },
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
      r1Title: "Cocktails",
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
        { img: "./assets/img/cocktail-berry-icebowl.webp", t: "Berry Ice Bowl" },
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

  let lang = "es";
  let currentSpread = 0;
  let currentDrink = 0;
  let introTimer = null;
  let cleanupTimer = null;
  let wheelLocked = false;
  let introRunning = true;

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
    if (introRunning) computeTileConvergenceVectors();
  });

  /* =====================================================================
     3.5-SECOND LIVING PUZZLE MOSAIC -> UNIFIED INWARD CONVERGENCE MORPH
     ===================================================================== */
  const spreadStageEl = document.getElementById("spreadStage");

  function computeTileConvergenceVectors() {
    const stageBox = spreadStageEl
      ? spreadStageEl.getBoundingClientRect()
      : mosaicRect.getBoundingClientRect();
    const cx = stageBox.left + stageBox.width / 2;
    const cy = stageBox.top + stageBox.height / 2;
    const tiles = Array.from(mosaicRect.querySelectorAll(".m-tile"));

    const metrics = tiles.map(tile => {
      const b = tile.getBoundingClientRect();
      const tx = b.left + b.width / 2;
      const ty = b.top + b.height / 2;
      const dx = cx - tx;
      const dy = cy - ty;
      return { tile, dx, dy, dist: Math.hypot(dx, dy) };
    });

    const maxDist = Math.max(...metrics.map(m => m.dist), 1);

    metrics.forEach(({ tile, dx, dy, dist }) => {
      const isAnchor = tile.classList.contains("is-anchor");
      tile.style.setProperty("--dx", Math.round(dx) + "px");
      tile.style.setProperty("--dy", Math.round(dy) + "px");
      // Outer tiles lead inward so the puzzle folds smoothly like a closing shutter into the center stack
      const delay = isAnchor ? 40 : Math.round((1 - dist / maxDist) * 75);
      tile.style.setProperty("--delay", delay + "ms");
      // Subtle curated stack angle for non-anchor tiles as they compact
      const rot = isAnchor ? 0 : Math.max(-4, Math.min(4, Math.round((dx * dy) / 24000)));
      tile.style.setProperty("--rot", rot + "deg");
    });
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

    // Reset to spread 0 BEFORE convergence so ZERO layout/DOM writes happen mid-morph
    goToSpread(0, true);
    document.body.classList.add("intro-active");
    mosaicStage.classList.remove("is-done", "is-dispersing");
    mosaicProgress.classList.remove("running");

    mosaicStage.querySelectorAll("video").forEach(v => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });

    runWelcomeReveal();

    // Pre-compute convergence vectors and dock coordinates 3.5s BEFORE morph starts!
    requestAnimationFrame(() => {
      computeTileConvergenceVectors();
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
    document.querySelectorAll("#s3Reels video").forEach(v => {
      ensureVideoLoaded(v);
    });
  }

  function disperseIntro() {
    if (!introRunning) return;
    clearTimeout(introTimer);
    clearTimeout(welcomeRevealTimer);

    // Freeze decoded video frames 2 frames BEFORE converging tiles so GPU uploads zero video textures mid-morph!
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!introRunning) return;
        mosaicStage.classList.add("is-dispersing");

        // Unfold unified Portada right at the peak moment the puzzle compacts in the center
        revealTimer = setTimeout(() => {
          document.body.classList.remove("intro-active");
        }, 320);

        cleanupTimer = setTimeout(() => {
          mosaicStage.classList.add("is-done");
          introRunning = false;
          // Delay video pre-buffer until after GPU layers settle
          warmTimer = setTimeout(warmUpBarVideos, 180);
        }, 1160);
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
    warmUpBarVideos();
    document.querySelectorAll("#s3Reels video").forEach(v => {
      ensureVideoLoaded(v);
      if (v.paused) v.play().catch(() => {});
    });
  }

  function goToSpread(idx, instantDock) {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    const wasCover = document.body.classList.contains("is-cover");
    const isCover = clamped === 0;
    currentSpread = clamped;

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

    // Mobile slow infinite leftward marquee ONLY on Coctelería (idx 1)
    updateCocktailMarqueeState();

    // Keep lightweight fastdecode En Barra videos warm across Coctelería (1), En Barra (2), AND Café (3)
    // so entering, leaving, AND returning to En Barra has ZERO pause-stall or frozen frame!
    // When moving far away (0, 4, 5), defer pausing until AFTER the spread transition finishes (460ms).
    clearTimeout(videoPauseTimer);
    const inVideoZone = (clamped >= 1 && clamped <= 3);
    if (inVideoZone) {
      if (!lb.classList.contains("open")) {
        playAllBarVideos();
      }
    } else {
      videoPauseTimer = setTimeout(() => {
        if (currentSpread < 1 || currentSpread > 3) {
          document.querySelectorAll("#s3Reels video").forEach(v => {
            if (!v.paused) v.pause();
          });
        }
      }, 460);
    }
  }

  prevBtn.addEventListener("click", () => goToSpread(currentSpread - 1));
  nextBtn.addEventListener("click", () => goToSpread(currentSpread + 1));
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToSpread(Number(el.getAttribute("data-go"))));
  });

  window.addEventListener("wheel", (e) => {
    if (introRunning || lb.classList.contains("open")) return;
    if (e.target.closest(".s2-thumbs")) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18 || wheelLocked) return;
    wheelLocked = true;
    goToSpread(delta > 0 ? currentSpread + 1 : currentSpread - 1);
    setTimeout(() => { wheelLocked = false; }, 520);
  }, { passive: true });

  let touchStartX = 0, touchStartY = 0, touchIgnore = false;
  document.getElementById("spreadStage").addEventListener("touchstart", (e) => {
    if (introRunning || e.touches.length !== 1) return;
    touchIgnore = !!e.target.closest(".s2-thumbs");
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.getElementById("spreadStage").addEventListener("touchend", (e) => {
    if (introRunning || touchIgnore || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      goToSpread(dx < 0 ? currentSpread + 1 : currentSpread - 1);
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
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

  // Shared GPU Lightbox (Zero-Stutter Video Zoom-In & Zoom-Out — Never Unloads Pipeline!)
  let lbLoadedSrc = "";
  let lbSourceVid = null;

  function closeLightbox() {
    if (!lb.classList.contains("open")) return;
    const wasVideo = lb.classList.contains("is-video");
    const sourceVid = lbSourceVid;
    const resumeAt = wasVideo ? (lbVid.currentTime || 0) : 0;

    lb.classList.remove("open");
    lbVid.pause();
    lbSourceVid = null;

    // Defer time-sync + background reel resume by 1 frame so GPU close animation starts immediately with zero contention
    if (wasVideo && currentSpread >= 1 && currentSpread <= 3) {
      requestAnimationFrame(() => {
        if (lb.classList.contains("open")) return;
        if (sourceVid && resumeAt > 0 && Math.abs((sourceVid.currentTime || 0) - resumeAt) > 0.35) {
          try { sourceVid.currentTime = resumeAt; } catch (_) {}
        }
        playAllBarVideos();
      });
    }
  }

  document.querySelectorAll("[data-video-zoom]").forEach(box => {
    box.addEventListener("click", () => {
      const v = box.querySelector("video");
      const titleEl = box.closest(".reel-col") && box.closest(".reel-col").querySelector(".reel-title");
      if (!v) return;
      ensureVideoLoaded(v);
      const src = v.getAttribute("src") || v.dataset.src;
      const startAt = v.currentTime || 0;
      lbSourceVid = v;

      // Free mobile hardware decoder slots by pausing the 2 non-selected background reels
      document.querySelectorAll("#s3Reels video").forEach(other => {
        if (other !== v && !other.paused) other.pause();
      });

      lbVid.poster = v.getAttribute("poster") || "";
      lbCap.textContent = titleEl ? titleEl.textContent : "";
      lb.classList.add("is-video", "open");

      const syncAndPlay = () => {
        if (!lb.classList.contains("open") || lbLoadedSrc !== src) return;
        try {
          if (startAt > 0 && lbVid.duration && startAt < lbVid.duration && Math.abs((lbVid.currentTime || 0) - startAt) > 0.35) {
            lbVid.currentTime = startAt;
          }
        } catch (_) {}
        lbVid.play().then(() => {
          // Pause the source thumbnail reel once lightbox video is actively playing (max 1 decoder!)
          if (lb.classList.contains("open") && !v.paused) v.pause();
        }).catch(() => {});
      };

      if (lbLoadedSrc !== src) {
        lbLoadedSrc = src;
        lbVid.src = src;
        lbVid.addEventListener("loadedmetadata", syncAndPlay, { once: true });
      } else {
        syncAndPlay();
      }
    });
  });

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
