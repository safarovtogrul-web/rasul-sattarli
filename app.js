(function () {
  "use strict";

  const I18N = {
    es: {
      replay: "Intro",
      skip: "Saltar →",
      s1Loc: "Gandia, Valencia · España",
      s1Role: "Bartender · Bar Manager · Barista",
      s1Cue: "Explorar portfolio",
      s2Title: "Coctelería",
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
      langVal: "Español · Turco · Azerí · Inglés · Ruso",
      eduHead: "Formación",
      s6Title: "Contacto",
      s6Note: "Disponible para entrevistas y pruebas de barra en Gandia y Valencia.",
      ctaWa: "Escribir por WhatsApp",
      lblPhone: "Teléfono",
      ctaCv: "Descargar CV en PDF",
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
      s1Loc: "Gandia, Valencia · Spain",
      s1Role: "Bartender · Bar Manager · Barista",
      s1Cue: "Explore portfolio",
      s2Title: "Cocktails",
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
      langVal: "Spanish · Turkish · Azerbaijani · English · Russian",
      eduHead: "Training",
      s6Title: "Contact",
      s6Note: "Available for interviews and trial shifts in Gandia and Valencia.",
      ctaWa: "Message on WhatsApp",
      lblPhone: "Phone",
      ctaCv: "Download CV (PDF)",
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
  const skipIntroBtn = document.getElementById("skipIntro");
  const spreads = Array.from(document.querySelectorAll(".spread"));
  const dockTrack = document.getElementById("dockTrack");
  const dockItems = Array.from(document.querySelectorAll("#dockTrack .dock-item"));
  const dockIndicator = document.getElementById("dockIndicator");
  const dockHover = document.getElementById("dockHover");
  const prevBtn = document.getElementById("prevSpread");
  const nextBtn = document.getElementById("nextSpread");
  const langSwitch = document.getElementById("langSwitch");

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
  window.addEventListener("resize", () => syncDockIndicator(true));

  /* =====================================================================
     3-SECOND LIVING PUZZLE MOSAIC -> 60FPS DISPERSION
     ===================================================================== */
  function computeTileDispersionVectors() {
    const rectBox = mosaicRect.getBoundingClientRect();
    const cx = rectBox.left + rectBox.width / 2;
    const cy = rectBox.top + rectBox.height / 2;
    mosaicRect.querySelectorAll(".m-tile").forEach((tile, idx) => {
      const b = tile.getBoundingClientRect();
      const vx = (b.left + b.width / 2) - cx;
      const vy = (b.top + b.height / 2) - cy;
      const dist = Math.hypot(vx, vy) || 1;
      const factor = 1.4 + (idx % 3) * 0.16;
      tile.style.setProperty("--dx", Math.round((vx / dist) * Math.max(dist * factor, 210)) + "px");
      tile.style.setProperty("--dy", Math.round((vy / dist) * Math.max(dist * factor, 160)) + "px");
      tile.style.setProperty("--delay", Math.min(idx * 12, 100) + "ms");
    });
  }

  function startIntro() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishIntroImmediate();
      return;
    }
    clearTimeout(introTimer);
    clearTimeout(cleanupTimer);
    introRunning = true;

    document.body.classList.add("intro-active");
    mosaicStage.classList.remove("is-done", "is-dispersing");
    mosaicProgress.classList.remove("running");

    mosaicStage.querySelectorAll("video").forEach(v => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mosaicProgress.classList.add("running");
      });
    });

    introTimer = setTimeout(disperseIntro, 3000);
  }

  let barVideosWarmed = false;
  function bindVideoState(v) {
    if (v.dataset.bound) return;
    v.dataset.bound = "1";
    const col = v.closest(".reel-col");
    const btn = col && col.querySelector(".reel-btn");
    v.addEventListener("playing", () => { if (btn) btn.textContent = "❚❚"; });
    v.addEventListener("pause", () => { if (btn) btn.textContent = "▶"; });
  }

  function ensureVideoLoaded(v) {
    bindVideoState(v);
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
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());
    computeTileDispersionVectors();
    mosaicStage.classList.add("is-dispersing");

    setTimeout(() => {
      document.body.classList.remove("intro-active");
      goToSpread(0, true);
    }, 180);

    cleanupTimer = setTimeout(() => {
      mosaicStage.classList.add("is-done");
      introRunning = false;
      // Silently pre-buffer En Barra videos once intro is complete so entering En Barra is instant
      warmUpBarVideos();
    }, 780);
  }

  function finishIntroImmediate() {
    introRunning = false;
    document.body.classList.remove("intro-active");
    mosaicStage.classList.add("is-done");
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());
    syncDockIndicator(true);
    warmUpBarVideos();
  }

  skipIntroBtn.addEventListener("click", disperseIntro);
  document.getElementById("replayIntro").addEventListener("click", startIntro);

  /* =====================================================================
     SPREAD NAVIGATION (Wheel, Swipe, Dock Click, Keyboard 1-6 & Arrows)
     ===================================================================== */
  function goToSpread(idx, instantDock) {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    currentSpread = clamped;

    spreads.forEach((sp, i) => {
      sp.classList.toggle("is-active", i === clamped);
      sp.classList.toggle("is-prev", i < clamped);
      sp.inert = (i !== clamped);
    });

    dockItems.forEach((el, i) => el.classList.toggle("is-active", i === clamped));
    dockHover.classList.remove("is-visible");
    requestAnimationFrame(() => syncDockIndicator(!!instantDock));

    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === spreads.length - 1;

    // Pre-roll En Barra videos silently while on Coctelería (idx 1) OR actively on En Barra (idx 2).
    // Because .spread-videos stays compositor-visible (opacity: 0), frames are already moving
    // the exact millisecond the user enters En Barra — zero frozen start frame!
    const shouldPreRoll = (clamped === 1 || clamped === 2);
    if (shouldPreRoll) warmUpBarVideos();

    document.querySelectorAll("#s3Reels video").forEach(v => {
      const col = v.closest(".reel-col");
      const isMobile = window.innerWidth <= 860;
      const isActiveCol = !isMobile || clamped === 2 || (col && col.classList.contains("is-mobile-active"));
      if (shouldPreRoll && isActiveCol) {
        ensureVideoLoaded(v);
        if (v.paused) v.play().catch(() => {});
      } else {
        if (!v.paused) v.pause();
      }
    });
  }

  prevBtn.addEventListener("click", () => goToSpread(currentSpread - 1));
  nextBtn.addEventListener("click", () => goToSpread(currentSpread + 1));
  document.getElementById("brandHome").addEventListener("click", () => goToSpread(0));
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToSpread(Number(el.getAttribute("data-go"))));
  });

  window.addEventListener("wheel", (e) => {
    if (introRunning || document.getElementById("lb").classList.contains("open")) return;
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
    const lb = document.getElementById("lb");
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) { lb.classList.remove("open"); return; }
      if (introRunning) { disperseIntro(); return; }
    }
    if (introRunning || lb.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") goToSpread(currentSpread + 1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") goToSpread(currentSpread - 1);
    else if (e.key >= "1" && e.key <= "6") goToSpread(Number(e.key) - 1);
  });

  // Spread 2: Cocktail Showcase
  const s2Thumbs = document.getElementById("s2Thumbs");
  const s2Wrap = document.getElementById("s2FeaturedWrap");
  const s2MainImg = document.getElementById("s2MainImg");
  const s2MainTitle = document.getElementById("s2MainTitle");

  function renderCocktailThumbs() {
    const drinks = I18N[lang].drinks;
    s2Thumbs.innerHTML = drinks.map((d, i) => `
      <button type="button" class="s2-thumb ${i === currentDrink ? 'is-selected' : ''}" data-drink="${i}" role="option" aria-selected="${i === currentDrink}" aria-label="${d.t}">
        <img src="${d.img}" alt="${d.t}" loading="lazy" decoding="async">
      </button>
    `).join("");

    s2Thumbs.querySelectorAll(".s2-thumb").forEach(btn => {
      btn.addEventListener("click", () => selectDrink(Number(btn.getAttribute("data-drink"))));
    });
    updateFeaturedDrink(true);
  }

  function selectDrink(idx) {
    const drinks = I18N[lang].drinks;
    currentDrink = (idx + drinks.length) % drinks.length;
    s2Thumbs.querySelectorAll(".s2-thumb").forEach((b, i) => {
      b.classList.toggle("is-selected", i === currentDrink);
      b.setAttribute("aria-selected", i === currentDrink ? "true" : "false");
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

  // Spread 3: Videos
  document.querySelectorAll("[data-video-toggle]").forEach(box => {
    box.addEventListener("click", () => {
      const v = box.querySelector("video");
      if (!v) return;
      ensureVideoLoaded(v);
      if (v.paused) v.play().catch(() => {});
      else v.pause();
    });
  });

  document.querySelectorAll("[data-reel-idx]").forEach(tab => {
    tab.addEventListener("click", () => {
      const idx = tab.getAttribute("data-reel-idx");
      document.querySelectorAll("[data-reel-idx]").forEach(b => b.classList.toggle("active", b === tab));
      document.querySelectorAll("[data-reel-col]").forEach(col => {
        const active = col.getAttribute("data-reel-col") === idx;
        col.classList.toggle("is-mobile-active", active);
        const v = col.querySelector("video");
        if (v && active) {
          ensureVideoLoaded(v);
          if (v.paused) v.play().catch(() => {});
        }
      });
    });
  });

  // Spread 4 Lightbox
  const lb = document.getElementById("lb");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  document.querySelectorAll("[data-zoom]").forEach(card => {
    card.addEventListener("click", () => {
      lbImg.src = card.getAttribute("data-zoom");
      lbCap.textContent = card.getAttribute("data-zoom-title") || "";
      lb.classList.add("open");
    });
  });
  document.getElementById("lbX").addEventListener("click", () => lb.classList.remove("open"));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });

  // Spread 5 Ledger & Mobile Switch
  function renderLedger() {
    document.getElementById("s5Ledger").innerHTML = I18N[lang].experience.map(e => `
      <div class="ledger-row">
        <span class="ledger-role">${e.r}</span>
        <span class="ledger-venue">${e.v}</span>
        <span class="ledger-date">${e.d}</span>
      </div>
    `).join("");
  }

  document.querySelectorAll("[data-s5-pane]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-s5-pane");
      document.querySelectorAll("[data-s5-pane]").forEach(b => b.classList.toggle("active", b === btn));
      document.querySelectorAll("[data-s5-col]").forEach(col => {
        col.classList.toggle("is-mobile-active", col.getAttribute("data-s5-col") === target);
      });
    });
  });

  // Language Engine (re-measures sliding dock widths cleanly!)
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
    skipIntroBtn.textContent = t.skip;
    document.getElementById("ctaWa").href = t.waUrl;
    renderCocktailThumbs();
    renderLedger();
    requestAnimationFrame(() => syncDockIndicator(true));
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
    document.fonts.ready.then(() => syncDockIndicator(true));
  }
  startIntro();
})();
