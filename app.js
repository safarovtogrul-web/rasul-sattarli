(function () {
  "use strict";

  const I18N = {
    es: {
      topSub: "BARTENDER · BARISTA",
      skip: "Saltar →",
      s1Kicker: "GANDIA · COMUNITAT VALENCIANA · PERMISO LABORAL 13 ENERO",
      s1Sub: "Bartender, Bar Manager y Barista de Especialidad.",
      s1Lead: "Cinco años detrás de la barra uniendo coctelería de autor, dirección operativa y café de especialidad. Certificado oficialmente en Coctelería para Eventos por Turisme Comunitat Valenciana.",
      m1: "Años en barra",
      m3: "Coctelería · Dic 2026",
      s1Cue: "Pasar a la carta de coctelería",
      s1CapL: "FIG. 01 — SERVICIO DE BARRA",
      s1CapR: "BOSTON SHAKER",
      s2Kicker: "CARTA VISUAL · 09 ELABORACIONES",
      s2Title: "Coctelería de Autor",
      s3Kicker: "EN MOVIMIENTO · SERVICIO REAL",
      s3Title: "Detrás de la Barra",
      r1Title: "Ritmo & Precisión",
      r1Desc: "Preparación en barra con Boston shaker y medidor.",
      r2Title: "Extracción V60",
      r2Desc: "Vertido controlado en balanza para café de especialidad.",
      r3Title: "Estación La Marzocco",
      r3Desc: "Flujo limpio en máquina profesional de tres grupos.",
      s4Kicker: "TURNO MAÑANA & BRUNCH",
      s4Title: "Café de Especialidad & Latte Art",
      s4Text: "Formado en Baristica Roastery y Eastcaf Roastery. Listo para sostener desayunos y sobremesa con calibración de molino, textura sedosa y vertido libre.",
      s4Sp1: "La Marzocco · Calibración de receta",
      s4Sp2: "Cisne doble ala & tulipa en capas",
      s4Sp3: "V60 pour-over & carta de brunch",
      s5TabExp: "Trayectoria",
      s5TabCert: "Certificado & Idiomas",
      s5Kicker: "TRAYECTORIA · 2020 — 2026",
      s5Title: "Experiencia en Barra",
      certTitle: "Coctelería para Eventos",
      certMeta: "CdT Gandia · 25 horas lectivas · Noviembre – Diciembre 2026",
      certRef: "Certificado oficial CdTG-2026-279 · Verificable en entrevista",
      eduHead: "FORMACIÓN",
      langHead: "IDIOMAS",
      langVal: "Español · Turco · Azerí · Inglés · Ruso",
      opsHead: "ESTÁNDAR OPERATIVO",
      opsVal: "Mise en place · Control de stock y mermas · Ritmo en alto volumen · Estación limpia y trato en sala",
      s6Kicker: "DISPONIBLE DESDE EL 13 DE ENERO · GANDIA Y VALENCIA",
      s6Title: "Hablemos sobre una prueba de barra.",
      s6Note: "Disponible para entrevista presencial o jornada de prueba en coctelerías, hoteles y restauración de la Comunitat Valenciana.",
      ctaWa: "Escribir por WhatsApp",
      ctaCv: "Descargar CV en PDF (con QR)",
      waUrl: "https://wa.me/34631441188?text=Hola%20Rasul%2C%20he%20visto%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.",
      nav: ["Portada", "Coctelería", "En Barra", "Café", "Trayectoria", "Contacto"],
      nextHint: "Pasar",
      drinks: [
        { img: "./assets/img/cocktail-berry-icebowl.webp", cat: "Coctelería", t: "Frutos Rojos & Copa de Hielo", n: "Highball acanalado · Copa tallada en hielo, arándanos frescos y menta" },
        { img: "./assets/img/cocktail-botanical-coupe.webp", cat: "Autor", t: "Copa Botánica de Autor", n: "Copa tulipán · Cono de hoja natural con kiwi deshidratado y toque especiado" },
        { img: "./assets/img/cocktail-golden-pineapple.webp", cat: "Tropical", t: "Tropical Dorado", n: "Highball · Piña deshidratada, hoja de palma y corona de hielo picado" },
        { img: "./assets/img/cocktail-physalis-tiki.webp", cat: "Tiki", t: "Tiki Physalis & Cítricos", n: "Vaso Tiki tallado · Naranja deshidratada, physalis fresco y frutos rojos" },
        { img: "./assets/img/cocktail-colada.webp", cat: "Clásico", t: "Colada Artesanal", n: "Copa Hurricane · Coco caramelizado en brocheta, piña seca y menta fresca" },
        { img: "./assets/img/cocktail-redcurrant-tiki.webp", cat: "Tiki", t: "Tiki Grosella & Lima", n: "Vaso Tiki · Barquilla de lima natural con grosellas rojas y frutos del bosque" },
        { img: "./assets/img/cocktail-affair-in-bloom.webp", cat: "Servicio", t: "Affair in Bloom", n: "Servicio real en barra · Copa Martini, espuma sedosa y oblea botánica" },
        { img: "./assets/img/cocktail-spritz-lineup.webp", cat: "Spritz", t: "Carta Spritz & Botánicos", n: "Servicio simultáneo · Lavanda, romero fresco, pomelo y cítricos" },
        { img: "./assets/img/cocktail-fresh-trio.webp", cat: "Sin Alcohol", t: "Trío Fresco & Brunch", n: "Borde de coco y lima, frambuesa-menta y aguacate-pepino" }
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
      topSub: "BARTENDER · BARISTA",
      skip: "Skip →",
      s1Kicker: "GANDIA · VALENCIA, SPAIN · WORK PERMIT JAN 13",
      s1Sub: "Bartender, Bar Manager & Specialty Barista.",
      s1Lead: "Five years behind the bar bridging signature mixology, bar management, and specialty coffee. Officially certified in Event Mixology by Turisme Comunitat Valenciana.",
      m1: "Years in bar",
      m3: "Mixology · Dec 2026",
      s1Cue: "Turn to the cocktail menu",
      s1CapL: "FIG. 01 — BAR SERVICE",
      s1CapR: "BOSTON SHAKER",
      s2Kicker: "VISUAL MENU · 09 SERVES",
      s2Title: "Signature Cocktails",
      s3Kicker: "IN MOTION · LIVE SERVICE",
      s3Title: "Behind the Bar",
      r1Title: "Rhythm & Pace",
      r1Desc: "Live bar preparation with Boston shaker and jigger.",
      r2Title: "V60 Pour-Over",
      r2Desc: "Controlled manual brew on digital scale.",
      r3Title: "La Marzocco Station",
      r3Desc: "Clean 3-group espresso bar workflow.",
      s4Kicker: "MORNING & BRUNCH SHIFT",
      s4Title: "Specialty Coffee & Latte Art",
      s4Text: "Trained at Baristica Roastery and Eastcaf Roastery. Ready to lead morning espresso service with grinder dial-in, silky microfoam, and free-pour latte art.",
      s4Sp1: "La Marzocco · Recipe dial-in",
      s4Sp2: "Double-wing swan & stacked tulips",
      s4Sp3: "V60 pour-over & brunch drinks",
      s5TabExp: "Experience",
      s5TabCert: "Certificate & Languages",
      s5Kicker: "TRACK RECORD · 2020 — 2026",
      s5Title: "Bar Experience",
      certTitle: "Event Mixology (Coctelería para Eventos)",
      certMeta: "CdT Gandia · 25 training hours · Nov – Dec 2026",
      certRef: "Official Certificate CdTG-2026-279 · Verifiable at interview",
      eduHead: "TRAINING & EDUCATION",
      langHead: "LANGUAGES",
      langVal: "Spanish · Turkish · Azerbaijani · English · Russian",
      opsHead: "BAR OPERATIONS",
      opsVal: "Mise en place · Stock & waste control · High-volume pace · Clean station & guest care",
      s6Kicker: "AVAILABLE FROM JANUARY 13 · GANDIA & VALENCIA",
      s6Title: "Let's schedule a bar trial.",
      s6Note: "Available for in-person interviews or trial shifts across cocktail bars, boutique hotels, and restaurants in the Valencia region.",
      ctaWa: "Message on WhatsApp",
      ctaCv: "Download PDF CV (with QR)",
      waUrl: "https://wa.me/34631441188?text=Hi%20Rasul%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect.",
      nav: ["Cover", "Cocktails", "In Motion", "Coffee", "Experience", "Contact"],
      nextHint: "Next",
      drinks: [
        { img: "./assets/img/cocktail-berry-icebowl.webp", cat: "Signature", t: "Berry Velvet & Ice Bowl", n: "Fluted highball · Sculpted ice bowl, fresh blueberries & garden mint" },
        { img: "./assets/img/cocktail-botanical-coupe.webp", cat: "Signature", t: "Botanical Signature Coupe", n: "Tulip coupe · Hand-rolled leaf cone with dehydrated kiwi & spice accent" },
        { img: "./assets/img/cocktail-golden-pineapple.webp", cat: "Tropical", t: "Golden Tropical Highball", n: "Fluted highball · Dehydrated pineapple, palm spear & crushed ice crown" },
        { img: "./assets/img/cocktail-physalis-tiki.webp", cat: "Tiki", t: "Physalis & Citrus Tiki", n: "Carved Tiki glass · Dehydrated orange wheel, fresh physalis & berries" },
        { img: "./assets/img/cocktail-colada.webp", cat: "Classic", t: "Artisanal Colada", n: "Hurricane glass · Skewered toasted coconut bite, dried pineapple & mint" },
        { img: "./assets/img/cocktail-redcurrant-tiki.webp", cat: "Tiki", t: "Red Currant & Lime Tiki", n: "Carved Tiki glass · Hollowed lime boat filled with red currants & berries" },
        { img: "./assets/img/cocktail-affair-in-bloom.webp", cat: "Live Bar", t: "Affair in Bloom", n: "Live evening service · Martini coupe, silky foam & custom edible stencil" },
        { img: "./assets/img/cocktail-spritz-lineup.webp", cat: "Spritz", t: "Botanical Spritz Flight", n: "Simultaneous service · Lavender, fresh rosemary, grapefruit & citrus" },
        { img: "./assets/img/cocktail-fresh-trio.webp", cat: "Zero-Proof", t: "Fresh & Brunch Trio", n: "Coconut-rim citrus sour, raspberry-mint & avocado-cucumber" }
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
  const spineDots = Array.from(document.querySelectorAll("#spineDots .dot"));
  const pageNumEl = document.getElementById("pageNum");
  const pageTitleEl = document.getElementById("pageTitle");
  const prevBtn = document.getElementById("prevSpread");
  const nextBtn = document.getElementById("nextSpread");
  const nextHint = document.getElementById("nextHint");

  /* =====================================================================
     1. 3-SECOND PUZZLE MOSAIC OPENING -> CHOREOGRAPHED RADIAL DISPERSION
     ===================================================================== */
  function computeTileDispersionVectors() {
    const rectBox = mosaicRect.getBoundingClientRect();
    const cx = rectBox.left + rectBox.width / 2;
    const cy = rectBox.top + rectBox.height / 2;
    const tiles = mosaicRect.querySelectorAll(".m-tile");

    tiles.forEach((tile, idx) => {
      const b = tile.getBoundingClientRect();
      const tx = b.left + b.width / 2;
      const ty = b.top + b.height / 2;
      let vx = tx - cx;
      let vy = ty - cy;
      const dist = Math.hypot(vx, vy) || 1;
      // Push outward beyond viewport edges smoothly along architectural radial vector
      const factor = tile.classList.contains("is-anchor") ? 0.35 : (1.55 + (idx % 3) * 0.22);
      const dx = Math.round((vx / dist) * Math.max(dist * factor, 240));
      const dy = Math.round((vy / dist) * Math.max(dist * factor, 180));
      const rot = ((vx >= 0 ? 1 : -1) * (2.5 + (idx % 4) * 1.4)).toFixed(1);
      const delay = tile.classList.contains("is-anchor") ? 40 : Math.min(idx * 18, 160);

      tile.style.setProperty("--dx", dx + "px");
      tile.style.setProperty("--dy", dy + "px");
      tile.style.setProperty("--rot", rot + "deg");
      tile.style.setProperty("--delay", delay + "ms");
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
    mosaicStage.classList.remove("is-done", "is-dispersing", "is-assembled");
    mosaicProgress.classList.remove("running");

    // Ensure intro videos play
    mosaicStage.querySelectorAll("video").forEach(v => {
      v.currentTime = 0;
      v.play().catch(() => {});
    });

    // Staggered lock-in of puzzle tiles into crisp rectangle
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        mosaicStage.classList.add("is-assembled");
        mosaicProgress.classList.add("running");
      });
    });

    // After exactly 3.0 seconds, disperse puzzle tiles into the single-viewport folio
    introTimer = setTimeout(disperseIntro, 3000);
  }

  function disperseIntro() {
    if (!introRunning) return;
    clearTimeout(introTimer);
    computeTileDispersionVectors();
    mosaicStage.classList.add("is-dispersing");

    setTimeout(() => {
      document.body.classList.remove("intro-active");
      goToSpread(0, true);
    }, 200);

    cleanupTimer = setTimeout(() => {
      mosaicStage.classList.add("is-done");
      mosaicStage.querySelectorAll("video").forEach(v => v.pause());
      introRunning = false;
    }, 980);
  }

  function finishIntroImmediate() {
    introRunning = false;
    document.body.classList.remove("intro-active");
    mosaicStage.classList.add("is-done");
    mosaicStage.querySelectorAll("video").forEach(v => v.pause());
  }

  skipIntroBtn.addEventListener("click", disperseIntro);
  document.getElementById("replayIntro").addEventListener("click", startIntro);

  /* =====================================================================
     2. SINGLE-VIEWPORT SPREAD NAVIGATION (ZERO ENDLESS SCROLL)
     ===================================================================== */
  function goToSpread(idx, silent) {
    const clamped = Math.max(0, Math.min(spreads.length - 1, idx));
    currentSpread = clamped;

    spreads.forEach((sp, i) => {
      sp.classList.toggle("is-active", i === clamped);
      sp.classList.toggle("is-prev", i < clamped);
    });

    const theme = spreads[clamped].getAttribute("data-theme") || "paper";
    document.body.setAttribute("data-theme", theme);

    const t = I18N[lang];
    pageNumEl.textContent = "0" + (clamped + 1);
    pageTitleEl.textContent = t.nav[clamped];

    spineDots.forEach((d, i) => d.classList.toggle("is-active", i === clamped));
    prevBtn.disabled = clamped === 0;
    nextBtn.disabled = clamped === spreads.length - 1;
    nextHint.style.display = clamped === spreads.length - 1 ? "none" : "inline";

    // Play Spread 03 reels only when Spread 03 is active
    const s3Videos = document.querySelectorAll("#s3Reels video");
    s3Videos.forEach((v, i) => {
      if (clamped === 2) {
        const col = v.closest(".reel-col");
        const isMobile = window.innerWidth <= 860;
        if (!isMobile || (col && col.classList.contains("is-mobile-active"))) {
          v.play().catch(() => {});
          const btn = col && col.querySelector(".reel-btn");
          if (btn) btn.textContent = "❚❚";
        }
      } else {
        v.pause();
      }
    });
  }

  prevBtn.addEventListener("click", () => goToSpread(currentSpread - 1));
  nextBtn.addEventListener("click", () => goToSpread(currentSpread + 1));
  document.getElementById("brandHome").addEventListener("click", () => goToSpread(0));
  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => goToSpread(Number(el.getAttribute("data-go"))));
  });

  // Gentle debounced wheel / trackpad page turning
  window.addEventListener("wheel", (e) => {
    if (introRunning || document.getElementById("lb").classList.contains("open")) return;
    if (e.target.closest(".s2-thumbs")) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18) return;
    if (wheelLocked) return;
    wheelLocked = true;
    if (delta > 0) goToSpread(currentSpread + 1);
    else goToSpread(currentSpread - 1);
    setTimeout(() => { wheelLocked = false; }, 680);
  }, { passive: true });

  // Mobile touch swipe left/right
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;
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
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) goToSpread(currentSpread + 1);
      else goToSpread(currentSpread - 1);
    }
  }, { passive: true });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lb");
    if (e.key === "Escape") {
      if (lb.classList.contains("open")) { lb.classList.remove("open"); return; }
      if (introRunning) { disperseIntro(); return; }
    }
    if (introRunning || lb.classList.contains("open")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") goToSpread(currentSpread + 1);
    else if (e.key === "ArrowLeft" || e.key === "PageUp") goToSpread(currentSpread - 1);
  });

  /* =====================================================================
     3. SPREAD 02 — INTERACTIVE COCKTAIL DECK
     ===================================================================== */
  const s2Thumbs = document.getElementById("s2Thumbs");
  const s2Wrap = document.getElementById("s2FeaturedWrap");
  const s2MainImg = document.getElementById("s2MainImg");
  const s2MainCode = document.getElementById("s2MainCode");
  const s2MainTitle = document.getElementById("s2MainTitle");
  const s2MainNote = document.getElementById("s2MainNote");

  function renderCocktailThumbs() {
    const drinks = I18N[lang].drinks;
    s2Thumbs.innerHTML = drinks.map((d, i) => `
      <button type="button" class="s2-thumb ${i === currentDrink ? 'is-selected' : ''}" data-drink="${i}" role="option" aria-selected="${i === currentDrink}">
        <img src="${d.img}" alt="${d.t}" loading="lazy">
        <span class="mono">0${i + 1}</span>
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
      s2MainCode.textContent = `N.º 0${currentDrink + 1} / 09 · ${d.cat.toUpperCase()}`;
      s2MainTitle.textContent = d.t;
      s2MainNote.textContent = d.n;
      s2Wrap.classList.remove("is-swapping");
    };
    if (instant) {
      apply();
    } else {
      s2Wrap.classList.add("is-swapping");
      setTimeout(apply, 140);
    }
  }

  document.getElementById("drinkPrev").addEventListener("click", () => selectDrink(currentDrink - 1));
  document.getElementById("drinkNext").addEventListener("click", () => selectDrink(currentDrink + 1));

  /* =====================================================================
     4. SPREAD 03 — VIDEO PLAY/PAUSE & MOBILE TABS
     ===================================================================== */
  document.querySelectorAll("[data-video-toggle]").forEach(box => {
    box.addEventListener("click", () => {
      const v = box.querySelector("video");
      const btn = box.querySelector(".reel-btn");
      if (!v) return;
      if (v.paused) { v.play().catch(() => {}); if (btn) btn.textContent = "❚❚"; }
      else { v.pause(); if (btn) btn.textContent = "▶"; }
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
        if (v) { if (active) v.play().catch(() => {}); else v.pause(); }
      });
    });
  });

  /* =====================================================================
     5. SPREAD 04 LIGHTBOX & SPREAD 05 LEDGER / MOBILE SWITCH
     ===================================================================== */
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

  function renderLedger() {
    const exp = I18N[lang].experience;
    document.getElementById("s5Ledger").innerHTML = exp.map(e => `
      <div class="ledger-row">
        <span class="ledger-date mono">${e.d}</span>
        <span class="ledger-role">${e.r}</span>
        <span class="ledger-venue mono">${e.v}</span>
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

  /* =====================================================================
     6. BILINGUAL ES / EN ENGINE
     ===================================================================== */
  function applyLanguage(newLang) {
    lang = newLang;
    const t = I18N[lang];
    document.documentElement.lang = lang;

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
    pageTitleEl.textContent = t.nav[currentSpread];

    renderCocktailThumbs();
    renderLedger();
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b === btn));
      applyLanguage(next);
    });
  });

  // Boot
  applyLanguage("es");
  startIntro();
})();
