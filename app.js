(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  let currentLang = localStorage.getItem("lkn_lang") || "en";
  if (!DATA.i18n[currentLang]) currentLang = "en";

  let currentTheme = localStorage.getItem("lkn_theme3") || "dark";
  document.documentElement.setAttribute("data-theme", currentTheme);

  let expSlideIdx = 0;
  let expSlideTimer = null;
  let expSliderBound = false;
  function showExpSlide(n) {
    const imgs = document.querySelectorAll("#exp-slider-track img");
    if (!imgs.length) return;
    expSlideIdx = (n + imgs.length) % imgs.length;
    imgs.forEach((im, i) => im.classList.toggle("active", i === expSlideIdx));
    document.querySelectorAll("#exp-slider-dots button").forEach((d, i) => d.classList.toggle("active", i === expSlideIdx));
  }
  function restartExpTimer() {
    clearInterval(expSlideTimer);
    if (document.querySelectorAll("#exp-slider-track img").length > 1) {
      expSlideTimer = setInterval(() => showExpSlide(expSlideIdx + 1), 5000);
    }
  }
  function setupExpSlider(p) {
    const slider = document.getElementById("exp-slider");
    const track = document.getElementById("exp-slider-track");
    const dots = document.getElementById("exp-slider-dots");
    if (!slider || !track) return;
    let slides = p.experienceSlides && p.experienceSlides.length ? p.experienceSlides : [];
    if (!slides.length && p.illustrations && p.illustrations.experience) slides = [p.illustrations.experience];
    if (!slides.length) return;
    track.innerHTML = slides
      .map((src, i) => '<img src="' + src + '" alt="Professional experience ' + (i + 1) + '" loading="' + (i ? "lazy" : "eager") + '" />')
      .join("");
    if (dots) {
      dots.innerHTML = slides.length > 1 ? slides.map((_, i) => '<button type="button" aria-label="Image ' + (i + 1) + '"></button>').join("") : "";
    }
    slider.classList.toggle("single", slides.length < 2);
    if (!expSliderBound) {
      expSliderBound = true;
      const prev = document.getElementById("exp-slider-prev");
      const next = document.getElementById("exp-slider-next");
      if (prev) prev.addEventListener("click", () => { showExpSlide(expSlideIdx - 1); restartExpTimer(); });
      if (next) next.addEventListener("click", () => { showExpSlide(expSlideIdx + 1); restartExpTimer(); });
      if (dots) dots.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        showExpSlide(Array.prototype.indexOf.call(dots.children, b));
        restartExpTimer();
      });
      let x0 = null;
      slider.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      slider.addEventListener("touchend", (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) { showExpSlide(expSlideIdx + (dx < 0 ? 1 : -1)); restartExpTimer(); }
        x0 = null;
      });
    }
    showExpSlide(expSlideIdx);
    restartExpTimer();
  }

  let roleIdx = 0;
  let roleFlipTimeout = null;
  let scrambleTimer = null;
  let activeHonorTab = "all";
  let activeSkillIdx = 0;
  let showAllSkillContainers = false;
  let flipCardAction = null;
  let globalPointerX = 0;
  let globalPointerY = 0;

  const $ = (id) => document.getElementById(id);

  function scrambleText(el, finalText) {
    if (!el) return;
    const clean = String(finalText || "");
    el.dataset.cleanText = clean;
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !clean) {
      clearInterval(el.__scrambleTimer);
      el.textContent = clean;
      return;
    }
    clearInterval(el.__scrambleTimer);
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◈";
    let iter = 0;
    const total = clean.length;
    const timer = setInterval(() => {
      const target = el.dataset.cleanText || clean;
      el.textContent = target
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < iter) return target[idx];
          return glyphs[(idx + Math.floor(iter * 3)) % glyphs.length];
        })
        .join("");
      iter += Math.max(1.4, total / 9);
      if (iter >= target.length) {
        clearInterval(timer);
        el.textContent = target;
      }
    }, 22);
    el.__scrambleTimer = timer;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str).replace(
      /\*\*(.+?)\*\*/g,
      '<strong class="exp-stat">$1</strong>'
    );
  }

  function cornersHtml() {
    return (
      '<span class="corner c-tl"></span>' +
      '<span class="corner c-tr"></span>' +
      '<span class="corner c-bl"></span>' +
      '<span class="corner c-br"></span>'
    );
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2600);
  }

  function copyEmail() {
    const t = DATA.i18n[currentLang];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DATA.profile.email).then(() => {
        showToast(t.hero.copied + " (" + DATA.profile.email + ")");
      });
    } else {
      window.location.href = "mailto:" + DATA.profile.email;
    }
  }

  function setMode(mode) {
    if (mode !== "dark" && mode !== "light") return;
    currentTheme = mode;
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("lkn_theme3", currentTheme);
    renderModeDynamicLabels();
  }

  function renderModeDynamicLabels() {
    const t = DATA.i18n[currentLang];
    const isDark = currentTheme === "dark";

    $("mode-dark-btn").classList.toggle("active", isDark);
    $("mode-light-btn").classList.toggle("active", !isDark);

    $("style-persona-tag").textContent = isDark ? t.modes.darkTag : t.modes.lightTag;
    scrambleText($("hero-greeting"), isDark ? t.hero.greetingDark : t.hero.greetingLight);
    $("hero-name").textContent = t.hero.name;
    $("badge-name").textContent = t.hero.nameUpper;
    if ($("poster-back-name")) $("poster-back-name").textContent = t.hero.nameUpper;
    $("badge-status").textContent = "● " + (isDark ? t.hero.badgeStatusDark : t.hero.badgeStatusLight);
    $("lanyard-hint").textContent = isDark ? t.hero.lanyardHintDark : t.hero.lanyardHintLight;
    if ($("editorial-stamp")) $("editorial-stamp").textContent = t.modes.stampText;
  }

  function setLanguage(lang) {
    if (!DATA.i18n[lang]) return;
    clearTimeout(roleFlipTimeout);
    document.querySelectorAll(".section-title").forEach((el) => {
      clearInterval(el.__scrambleTimer);
      if (el.dataset.cleanText) el.textContent = el.dataset.cleanText;
    });
    currentLang = lang;
    localStorage.setItem("lkn_lang", currentLang);
    roleIdx = 0;
    const slotEl = $("role-slot-item");
    if (slotEl) slotEl.classList.remove("flip-out", "flip-in-prep");
    render();
  }

  /* ==========================================================================
     AVATAR LOADER + INSTANT LOCAL FILE PREVIEW
     ========================================================================== */
  function initAvatar() {
    const shell = $("avatar-shell");
    const img = $("avatar-img");
    if (!shell || !img) return;

    img.onload = () => shell.classList.add("has-image");
    img.onerror = () => {
      // Fallback to stored preview if assets/avatar.jpg is not present yet
      const saved = localStorage.getItem("lkn_custom_avatar");
      if (saved && img.src !== saved) {
        img.src = saved;
      } else {
        shell.classList.remove("has-image");
      }
    };

    const saved = localStorage.getItem("lkn_custom_avatar");
    if (DATA.profile.avatarUrl) {
      img.src = DATA.profile.avatarUrl;
    } else if (saved) {
      img.src = saved;
    }

    const fileInput = $("avatar-file-input");
    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const dataUrl = ev.target.result;
          try {
            localStorage.setItem("lkn_custom_avatar", dataUrl);
          } catch (_) {}
          img.src = dataUrl;
          shell.classList.add("has-image");
          showToast(DATA.i18n[currentLang].hero.avatarUpdated);
        };
        reader.readAsDataURL(file);
      });
    }
  }

  function triggerAvatarUpload() {
    const fileInput = $("avatar-file-input");
    if (fileInput) fileInput.click();
  }

  /* ==========================================================================
     LIVE HANOI CLOCK (GMT+7)
     ========================================================================== */
  function updateClock() {
    const el = $("live-clock");
    if (!el) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: DATA.profile.timezone || "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
      el.textContent = fmt.format(now);
    } catch (_) {
      el.textContent = new Date().toLocaleTimeString();
    }
  }

  /* ==========================================================================
     KINETIC SLOT-FLIPPER ROLE ROTATOR
     ========================================================================== */
  function initRoleRotator() {
    setInterval(() => {
      const el = $("role-slot-item");
      const roles = DATA.i18n[currentLang].hero.roles;
      if (!el || !roles || roles.length < 2) return;

      el.classList.add("flip-out");
      roleFlipTimeout = setTimeout(() => {
        roleIdx = (roleIdx + 1) % DATA.i18n[currentLang].hero.roles.length;
        el.classList.remove("flip-out");
        el.classList.add("flip-in-prep");
        el.textContent = DATA.i18n[currentLang].hero.roles[roleIdx];
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.classList.remove("flip-in-prep");
          });
        });
      }, 280);
    }, 2700);
  }

  /* ==========================================================================
     GRAVITY DROP-IN + GENTLE BREEZE + 360° 3D SPIN LANYARD PHYSICS
     ========================================================================== */
  window.__breezeState = { strength: 1 };

  function initLanyardPhysics() {
    const stage = $("lanyard-stage");
    const wrapper = $("lanyard-wrapper");
    const card = $("lanyard-card");
    const glare = $("card-glare");
    const strapOuter = $("lanyard-strap-outer");
    const strapInner = $("lanyard-strap-inner");
    const strapPath = $("lanyard-strap-path");
    const flipBtn = $("flip-card-btn");

    if (!stage || !wrapper || !card || !strapOuter || !strapInner) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Gravity drop-in entrance state
    let dx = prefersReducedMotion ? 0 : 32;
    let dy = prefersReducedMotion ? 0 : -175;
    let vx = 0;
    let vy = prefersReducedMotion ? 0 : 2.4;

    // True 3D Y-axis spin state (supports 180° flip & full 360° flick rotation)
    let targetSpinBase = 0;
    let spinY = prefersReducedMotion ? 0 : -28;
    let spinVelY = prefersReducedMotion ? 0 : 1.4;

    let isDragging = false;
    let isHovering = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let originDx = 0;
    let originDy = 0;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;

    function flipCard() {
      targetSpinBase += 180;
      if (!prefersReducedMotion) {
        vy -= 2.2;
        vx += 2.0;
      }
    }

    flipCardAction = flipCard;

    if (flipBtn) {
      flipBtn.addEventListener("click", flipCard);
    }

    card.addEventListener("dblclick", (e) => {
      e.preventDefault();
      flipCard();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flipCard();
      }
    });

    card.addEventListener("pointerenter", () => {
      isHovering = true;
    });

    card.addEventListener("pointerdown", (e) => {
      isDragging = true;
      card.setPointerCapture(e.pointerId);
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastPointerX = e.clientX;
      lastPointerTime = performance.now();
      originDx = dx;
      originDy = dy;
      vx = 0;
      vy = 0;
    });

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const relY = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      if (glare) {
        glare.style.setProperty("--gx", Math.max(0, Math.min(100, relX)).toFixed(1) + "%");
        glare.style.setProperty("--gy", Math.max(0, Math.min(100, relY)).toFixed(1) + "%");
      }

      if (isDragging) {
        const now = performance.now();
        const dt = Math.max(8, now - lastPointerTime);
        const deltaX = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        lastPointerTime = now;

        const rawX = originDx + (e.clientX - dragStartX);
        const rawY = originDy + (e.clientY - dragStartY);
        dx = Math.max(-145, Math.min(145, rawX));
        dy = Math.max(-46, Math.min(150, rawY));

        // Direct 3D Y-rotation while dragging horizontally + track angular flick velocity
        spinY += deltaX * 0.55;
        spinVelY = (deltaX / dt) * 15;
      } else {
        hoverTiltY = ((relX - 50) / 50) * 7;
        hoverTiltX = -((relY - 50) / 50) * 5.5;
      }
    });

    function releaseDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      try {
        card.releasePointerCapture(e.pointerId);
      } catch (_) {}

      // Snap to 180° flip or full 360° spin when flicked horizontally!
      if (Math.abs(spinVelY) > 6.8) {
        const dir = spinVelY > 0 ? 1 : -1;
        targetSpinBase = Math.round(spinY / 180) * 180 + dir * 360;
      } else if (Math.abs(spinVelY) > 2.4) {
        const dir = spinVelY > 0 ? 1 : -1;
        targetSpinBase = Math.round(spinY / 180) * 180 + dir * 180;
      } else {
        targetSpinBase = Math.round(spinY / 180) * 180;
      }
    }

    card.addEventListener("pointerup", releaseDrag);
    card.addEventListener("pointercancel", releaseDrag);
    card.addEventListener("pointerleave", () => {
      isHovering = false;
      if (!isDragging) {
        hoverTiltX = 0;
        hoverTiltY = 0;
      }
    });

    let tick = 0;
    function step() {
      tick += prefersReducedMotion ? 0 : 0.018;

      // Multi-harmonic gentle outdoor breeze (smoothly oscillates ~0.25 to ~1.75)
      const breeze = prefersReducedMotion
        ? 0.4
        : 1.0 +
          0.42 * Math.sin(tick * 0.85) +
          0.25 * Math.sin(tick * 1.95 + 1.1) +
          0.14 * Math.sin(tick * 3.35 + 2.3);
      window.__breezeState.strength = breeze;

      if (!isDragging) {
        // Gentle rightward breeze lean (kept calm ~3px–10px so text & QR are effortless to read)
        const calmFactor = isHovering ? 0.32 : 1.0;
        const windTargetX = 5.8 * breeze * calmFactor;
        const windTargetY = (-1.0 * breeze + Math.cos(tick * 1.55) * 1.5) * calmFactor;
        const k = 0.068;
        const damping = 0.87;
        vx = (vx + (windTargetX - dx) * k) * damping;
        vy = (vy + (windTargetY - dy) * k) * damping;
        dx += vx;
        dy += vy;
      }

      // Soft "phe phẩy" paper flutter in 3D without making text hard to read
      const flutterScale = prefersReducedMotion ? 0 : isHovering ? 0.22 : 1.0;
      const windFlutterY =
        (Math.sin(tick * 2.1) * 3.5 + Math.sin(tick * 3.7 + 0.8) * 1.4) * flutterScale;
      const windFlutterX =
        (1.0 + Math.cos(tick * 1.8 + 0.5) * 1.5) * flutterScale;

      if (!isDragging) {
        const desiredSpinY = targetSpinBase + hoverTiltY + windFlutterY;
        spinVelY = (spinVelY + (desiredSpinY - spinY) * 0.078) * 0.83;
        spinY += spinVelY;
      }

      if (!isDragging && !isHovering && glare) {
        glare.style.setProperty("--gx", (52 + windFlutterY * 3.2).toFixed(1) + "%");
        glare.style.setProperty("--gy", (28 + windFlutterX * 2.5).toFixed(1) + "%");
      }

      const rotZ = isDragging
        ? Math.max(-22, Math.min(22, -dx * 0.085 + vx * 0.35))
        : Math.max(-5, Math.min(5, -dx * 0.2 + Math.sin(tick * 1.4) * 0.65 * flutterScale));
      const rotX = isDragging
        ? Math.max(-16, Math.min(16, -dy * 0.075))
        : hoverTiltX + windFlutterX;

      // Apply stage-space swing & pitch on wrapper, and 360° Y-spin on card
      wrapper.style.transform =
        `translate3d(calc(-50% + ${dx.toFixed(2)}px), ${dy.toFixed(2)}px, 0) ` +
        `rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      card.style.transform = `rotateY(${spinY.toFixed(2)}deg)`;

      const stageW = stage.clientWidth || 400;
      const ax = stageW / 2;
      const isDesktopDark = currentTheme === "dark" && window.innerWidth > 900;
      const stageDocTop = stage.getBoundingClientRect().top + window.scrollY;
      const ay = isDesktopDark ? -Math.min(260, Math.max(120, stageDocTop + 6)) : 12;
      const bx = ax + dx * 0.96;
      const by = 74 + dy;
      const ribbonBillow = isDragging ? 0 : breeze * 4.4 * flutterScale;
      const cx = ax + dx * 0.45 + ribbonBillow;
      const cy = (ay + by) * 0.52 + Math.max(0, 14 - dy * 0.14);

      const dPath = `M ${ax.toFixed(1)} ${ay} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
      strapOuter.setAttribute("d", dPath);
      strapInner.setAttribute("d", dPath);
      if (strapPath) strapPath.setAttribute("d", dPath);

      requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  /* ==========================================================================
     PASSING WIND RIBBONS & FLOATING BOTANICAL LEAVES (Canvas)
     ========================================================================== */
  function initNatureWind() {
    const canvas = $("wind-canvas");
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || 600;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    // Gentle wind streamlines sweeping left -> right across the Hero & Press Card
    const ribbons = Array.from({ length: 6 }, (_, i) => ({
      x: (i / 6) * 1400,
      yRatio: 0.16 + i * 0.135,
      len: 210 + (i % 3) * 75,
      amp: 10 + (i % 3) * 6,
      speed: 1.05 + (i % 4) * 0.24,
      phase: i * 1.3
    }));

    // Delicate floating botanical leaves riding the breeze
    const leaves = Array.from({ length: 11 }, (_, i) => ({
      x: Math.random() * 1300,
      yRatio: 0.1 + Math.random() * 0.78,
      size: 4.5 + (i % 4) * 1.4,
      speed: 0.65 + (i % 5) * 0.18,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.018 + (i % 3) * 0.007,
      angle: Math.random() * Math.PI,
      warm: i % 3 === 0
    }));

    let t = 0;
    function renderWind() {
      ctx.clearRect(0, 0, w, h);
      t += 0.016;
      const gust = (window.__breezeState && window.__breezeState.strength) || 1;
      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      // 1. Draw silky wind streamlines
      ribbons.forEach((r) => {
        r.x += r.speed * (0.75 + gust * 0.42);
        if (r.x - r.len > w + 80) {
          r.x = -80;
        }

        const startX = r.x - r.len;
        const endX = r.x;
        const baseY = h * r.yRatio;

        const grad = ctx.createLinearGradient(startX, baseY, endX, baseY);
        if (isLight) {
          grad.addColorStop(0, "rgba(102, 140, 104, 0)");
          grad.addColorStop(0.45, "rgba(102, 140, 104, 0.22)");
          grad.addColorStop(0.8, "rgba(186, 152, 104, 0.16)");
          grad.addColorStop(1, "rgba(102, 140, 104, 0)");
        } else {
          grad.addColorStop(0, "rgba(148, 210, 186, 0)");
          grad.addColorStop(0.5, "rgba(148, 210, 186, 0.15)");
          grad.addColorStop(0.82, "rgba(218, 179, 78, 0.12)");
          grad.addColorStop(1, "rgba(148, 210, 186, 0)");
        }

        ctx.beginPath();
        const steps = 18;
        for (let s = 0; s <= steps; s++) {
          const px = startX + (r.len * s) / steps;
          const py =
            baseY +
            Math.sin(px * 0.011 + t * 1.4 + r.phase) * r.amp +
            Math.cos(px * 0.005 - t) * 4;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.35;
        ctx.lineCap = "round";
        ctx.stroke();
      });

      // 2. Draw delicate drifting leaves
      leaves.forEach((lf) => {
        lf.x += lf.speed * (0.7 + gust * 0.4);
        lf.wobble += lf.wobbleSpeed;
        lf.angle += 0.012 * Math.cos(lf.wobble);

        if (lf.x > w + 30) {
          lf.x = -30;
          lf.yRatio = 0.1 + Math.random() * 0.78;
        }

        const lx = lf.x;
        const ly = h * lf.yRatio + Math.sin(lf.wobble) * 14;

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(lf.angle + Math.sin(lf.wobble) * 0.35);
        ctx.scale(1, 0.62 + 0.28 * Math.sin(lf.wobble * 1.3));

        ctx.beginPath();
        ctx.moveTo(-lf.size, 0);
        ctx.quadraticCurveTo(0, -lf.size * 0.85, lf.size, 0);
        ctx.quadraticCurveTo(0, lf.size * 0.85, -lf.size, 0);
        ctx.closePath();

        if (isLight) {
          ctx.fillStyle = lf.warm
            ? "rgba(196, 146, 88, 0.26)"
            : "rgba(104, 144, 106, 0.26)";
        } else {
          ctx.fillStyle = lf.warm
            ? "rgba(218, 179, 78, 0.22)"
            : "rgba(134, 198, 170, 0.2)";
        }
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(renderWind);
    }

    requestAnimationFrame(renderWind);
  }

  /* ==========================================================================
     3D WIREFRAME / MERIDIAN GLOBE (Canvas)
     ========================================================================== */
  function initGlobeCanvas() {
    const canvas = $("globe-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rotY = 0.4;

    const hubs = [
      { lat: 21.02, lon: 105.83, primary: true },
      { lat: 1.35, lon: 103.82 },
      { lat: 35.67, lon: 139.65 },
      { lat: 51.5, lon: -0.12 },
      { lat: 37.77, lon: -122.41 },
      { lat: -33.86, lon: 151.2 },
      { lat: 25.2, lon: 55.27 }
    ];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 440;
      height = canvas.clientHeight || 520;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    resize();

    function project(latDeg, lonDeg, radius, tiltX, spinY) {
      const lat = (latDeg * Math.PI) / 180;
      const lon = (lonDeg * Math.PI) / 180 + spinY;

      const x0 = radius * Math.cos(lat) * Math.sin(lon);
      const y0 = -radius * Math.sin(lat);
      const z0 = radius * Math.cos(lat) * Math.cos(lon);

      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y1 = y0 * cosX - z0 * sinX;
      const z1 = y0 * sinX + z0 * cosX;

      const perspective = 620 / (620 - z1);
      return {
        x: width / 2 + x0 * perspective,
        y: height * 0.54 + y1 * perspective,
        z: z1
      };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const strokeColor = styles.getPropertyValue("--globe-stroke").trim() || "rgba(218,179,78,0.22)";
      const nodeColor = styles.getPropertyValue("--globe-node").trim() || "#dab34e";

      const radius = Math.min(width, height) * 0.42;
      rotY += 0.0032;
      const tiltX = 0.26 + globalPointerY * 0.14;
      const spin = rotY + globalPointerX * 0.25;

      ctx.lineWidth = 1;
      ctx.strokeStyle = strokeColor;

      for (let lon = 0; lon < 360; lon += 30) {
        ctx.beginPath();
        for (let lat = -80; lat <= 80; lat += 8) {
          const p = project(lat, lon, radius, tiltX, spin);
          if (lat === -80) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        for (let lon = 0; lon <= 360; lon += 8) {
          const p = project(lat, lon, radius, tiltX, spin);
          if (lon === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }

      hubs.forEach((h) => {
        const p = project(h.lat, h.lon, radius, tiltX, spin);
        if (p.z > -radius * 0.25) {
          ctx.beginPath();
          ctx.fillStyle = nodeColor;
          ctx.arc(p.x, p.y, h.primary ? 4.5 : 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  /* ==========================================================================
     SPOTLIGHT CARDS & 3D TILT BINDINGS
     ========================================================================== */
  function bindInteractiveCards() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
      });
    });

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (currentTheme === "light") return; // Keep crisp flat print offset in Editorial Light mode
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".lightbox-trigger").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(el.dataset.img, el.dataset.title, el.dataset.desc);
      });
    });
  }

  /* ==========================================================================
     ⌘K COMMAND PALETTE
     ========================================================================== */
  function renderCommandList(filterText) {
    const list = $("cmd-list");
    if (!list) return;
    const actions = DATA.i18n[currentLang].cmd.actions;
    const q = (filterText || "").toLowerCase().trim();
    const filtered = actions.filter((a) => a.label.toLowerCase().includes(q));

    list.innerHTML = filtered
      .map(
        (a) => `
      <li class="cmd-item" data-cmd="${escapeHtml(a.id)}">
        <span>${escapeHtml(a.label)}</span>
        <span class="cmd-shortcut">${escapeHtml(a.shortcut)}</span>
      </li>
    `
      )
      .join("");

    list.querySelectorAll(".cmd-item").forEach((item) => {
      item.addEventListener("click", () => runCommandAction(item.dataset.cmd));
    });
  }

  function openCmdModal() {
    const backdrop = $("cmd-backdrop");
    const input = $("cmd-input");
    if (!backdrop || !input) return;
    backdrop.hidden = false;
    input.value = "";
    renderCommandList("");
    setTimeout(() => input.focus(), 20);
  }

  function closeCmdModal() {
    const backdrop = $("cmd-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  function openLightbox(src, title, desc) {
    const backdrop = $("lightbox-backdrop");
    const img = $("lightbox-img");
    const titleEl = $("lightbox-title");
    const descEl = $("lightbox-desc");
    if (!backdrop || !img || !src) return;
    img.src = src;
    if (titleEl) titleEl.textContent = title || "";
    if (descEl) descEl.textContent = desc || "";
    backdrop.hidden = false;
  }

  function closeLightbox() {
    const backdrop = $("lightbox-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  function runCommandAction(id) {
    closeCmdModal();
    if (id === "flip-card" && flipCardAction) flipCardAction();
    else if (id === "switch-dark") setMode("dark");
    else if (id === "switch-light") setMode("light");
    else if (id === "upload-avatar") triggerAvatarUpload();
    else if (id === "copy-email") copyEmail();
    else if (id === "download-cv") {
      const a = document.createElement("a");
      a.href = DATA.profile.cvPdfUrl;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (id === "toggle-lang") {
      setLanguage(currentLang === "en" ? "vi" : "en");
    } else if (id === "go-bento") {
      location.hash = "#bento";
    } else if (id === "go-exp") {
      location.hash = "#experience";
    } else if (id === "go-honors") {
      location.hash = "#honors";
    } else if (id === "go-edu") {
      location.hash = "#education";
    } else if (id === "go-contact") {
      location.hash = "#contact";
    } else if (id === "open-linkedin") {
      window.open(DATA.profile.linkedinUrl, "_blank", "noopener");
    }
  }

  /* ==========================================================================
     RENDER FULL PAGE FROM DATA.JS
     ========================================================================== */
  // Portfolio view counter (Abacus - free public counter, no account needed)
  function initViewCounter() {
    const el = $("view-count");
    if (!el) return;
    const base = "https://abacus.jasoncameron.dev";
    const ns = "khoanamle-id-vn";
    const key = "portfolio-views";
    let counted = false;
    try { counted = sessionStorage.getItem("lkn_viewed") === "1"; } catch (e) {}
    const isLive = /(^|\.)khoanamle\.id\.vn$/.test(location.hostname);
    const action = isLive && !counted ? "hit" : "get";
    fetch(base + "/" + action + "/" + ns + "/" + key)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (!d || typeof d.value !== "number") return;
        el.textContent = d.value.toLocaleString("en-US");
        if (action === "hit") { try { sessionStorage.setItem("lkn_viewed", "1"); } catch (e) {} }
      })
      .catch(() => {
        if (action === "get") el.textContent = "0";
        else { const c = $("view-counter"); if (c) c.hidden = true; }
      });
  }

  function render() {
    const t = DATA.i18n[currentLang];
    const p = DATA.profile;

    document.documentElement.lang = currentLang;
    document.title = t.metaTitle;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    $("mode-dark-label").textContent = t.modes.darkLabel;
    $("mode-light-label").textContent = t.modes.lightLabel;
    if ($("view-label")) $("view-label").textContent = currentLang === "vi" ? "lượt xem" : "views";
    if ($("view-counter")) $("view-counter").title = currentLang === "vi" ? "Số lượt xem portfolio" : "Portfolio views";
    if ($("avatar-upload-btn")) {
      $("avatar-upload-btn").textContent = t.modes.uploadAvatar;
    }
    if ($("hero-linkedin-btn")) {
      $("hero-linkedin-btn").setAttribute("href", p.linkedinUrl);
    }

    // Header & Brand
    $("brand-initials").textContent = p.initials;
    const dParts = p.domain.split(".");
    $("brand-domain").innerHTML =
      escapeHtml(dParts[0]) + "<span>." + escapeHtml(dParts.slice(1).join(".")) + "</span>";

    if ($("nav-home") && t.nav.home) $("nav-home").textContent = t.nav.home;
    $("nav-bento").textContent = t.nav.bento;
    $("nav-experience").textContent = t.nav.experience;
    $("nav-honors").textContent = t.nav.honors;
    $("nav-education").textContent = t.nav.education;
    $("nav-contact").textContent = t.nav.contact;
    $("header-cv-btn").textContent = t.nav.downloadCv;
    $("header-cv-btn").setAttribute("href", p.cvPdfUrl);
    $("rail-cv").setAttribute("href", p.cvPdfUrl);
    $("rail-phone").setAttribute("href", "tel:" + p.phoneRaw);

    if ($("hero-find-me-label") && t.hero.findMe) {
      $("hero-find-me-label").textContent = t.hero.findMe;
    }
    if ($("hero-fm-linkedin")) $("hero-fm-linkedin").setAttribute("href", p.linkedinUrl);
    if ($("hero-fm-phone")) $("hero-fm-phone").setAttribute("href", "tel:" + p.phoneRaw);
    if ($("hero-fm-cv")) $("hero-fm-cv").setAttribute("href", p.cvPdfUrl);

    // Hero & Dual-Mode Dynamic Labels
    $("hero-availability").textContent = t.hero.availability;
    $("hero-role-prefix").textContent = t.hero.rolePrefix;
    $("role-slot-item").textContent = t.hero.roles[roleIdx % t.hero.roles.length];
    $("hero-summary").textContent = t.hero.summary;
    $("hero-primary-cta").textContent = t.hero.primaryCta;
    $("hero-cv-cta").textContent = t.hero.secondaryCta;
    $("hero-cv-cta").setAttribute("href", p.cvPdfUrl);

    $("badge-pass-id").textContent = p.passId;
    $("avatar-monogram").textContent = p.initials;
    $("badge-role").textContent = t.hero.badgeRole;
    $("badge-org").textContent = t.hero.badgeOrg;
    $("badge-domain").textContent = p.domain;

    if (p.strapText && $("lanyard-strap-textpath")) {
      $("lanyard-strap-textpath").textContent = p.strapText + " " + p.strapText;
    }
    if (p.qrUrl && $("card-qr-img")) {
      $("card-qr-img").setAttribute("src", p.qrUrl);
    }
    if (t.hero.cardPoster) {
      const cp = t.hero.cardPoster;
      if ($("poster-pill-top")) $("poster-pill-top").textContent = cp.pillTop;
      if ($("poster-headline-top")) $("poster-headline-top").textContent = cp.headlineTop;
      if ($("poster-school-top")) $("poster-school-top").textContent = cp.schoolTop;
      if ($("poster-school-sub")) $("poster-school-sub").textContent = cp.schoolSub;
      if ($("poster-side-vertical")) $("poster-side-vertical").textContent = cp.sideVertical;
      if ($("poster-bottom-left")) $("poster-bottom-left").textContent = cp.bottomLeft;
      if ($("poster-back-corner")) $("poster-back-corner").textContent = cp.backCorner;
      if ($("poster-back-connect")) $("poster-back-connect").textContent = cp.backConnect;
      if ($("flip-card-btn")) $("flip-card-btn").textContent = cp.flipBtn;
    }
    if ($("poster-back-domain-vert")) {
      $("poster-back-domain-vert").textContent = p.domain.toUpperCase();
    }
    if ($("poster-back-role")) {
      $("poster-back-role").textContent = t.hero.badgeRole + " · NEU";
    }

    renderModeDynamicLabels();

    // Marquee
    const marqueeBlock = t.marquee
      .map(
        (m) =>
          `<span class="marquee-item">${escapeHtml(m)} <span class="marquee-star">✦</span></span>`
      )
      .join("");
    $("marquee-track").innerHTML = marqueeBlock + marqueeBlock;

    // 01 / Bento Grid
    const b = t.bento;
    $("bento-tag").textContent = b.tag;
    $("bento-title").textContent = b.title;
    $("bento-title").dataset.cleanText = b.title;
    $("bento-desc").textContent = b.desc;

    $("bento-grid").innerHTML = `
      <article class="bento-cell span-5 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.automation.badge)}</div>
          <div class="bento-metric">${escapeHtml(b.automation.metric)}</div>
          <h3 class="bento-card-title">${escapeHtml(b.automation.title)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.automation.desc)}</p>
        </div>
        <div class="workflow-bars">
          <div class="wf-row">
            <span>${escapeHtml(b.automation.beforeLabel)} (100%)</span>
            <div class="wf-track"><div class="wf-fill-old"></div></div>
          </div>
          <div class="wf-row">
            <span>${escapeHtml(b.automation.afterLabel)} (70%)</span>
            <div class="wf-track"><div class="wf-fill-new"></div></div>
          </div>
        </div>
        ${
          b.automation.linkUrl
            ? `<a class="wf-detail-link" href="${escapeHtml(b.automation.linkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
                b.automation.linkLabel || "Details"
              )} <span aria-hidden="true">&#8599;</span></a>`
            : ""
        }
      </article>

      <article class="bento-cell span-4 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.partners.badge)}</div>
          <div class="bento-metric">${escapeHtml(b.partners.metric)}</div>
          <h3 class="bento-card-title">${escapeHtml(b.partners.title)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.partners.desc)}</p>
        </div>
        <div class="bento-pills">
          ${b.partners.pills.map((pl) => `<span class="tag-chip">${escapeHtml(pl)}</span>`).join("")}
        </div>
      </article>

      <article class="bento-cell span-3 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.clock.badge)}</div>
          <div class="live-clock-display" id="live-clock">--:--:--</div>
          <h3 class="bento-card-title">${escapeHtml(b.clock.city)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.clock.status)}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="bento-copy-btn">
          ${escapeHtml(b.clock.copyBtn)}
        </button>
      </article>

      <article class="bento-cell span-4 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.schallenge.badge)}</div>
          <div class="bento-metric">${escapeHtml(b.schallenge.metric)}<span>${escapeHtml(b.schallenge.sub)}</span></div>
          <h3 class="bento-card-title">${escapeHtml(b.schallenge.title)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.schallenge.desc)}</p>
        </div>
      </article>

      <article class="bento-cell span-4 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.logichain.badge)}</div>
          <div class="bento-metric">${escapeHtml(b.logichain.metric)}<span>${escapeHtml(b.logichain.sub)}</span></div>
          <h3 class="bento-card-title">${escapeHtml(b.logichain.title)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.logichain.desc)}</p>
        </div>
      </article>

      <article class="bento-cell span-4 spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <div>
          <div class="bento-eyebrow">${escapeHtml(b.threads.badge)}</div>
          <div class="bento-metric">${escapeHtml(b.threads.metric)}<span>${escapeHtml(b.threads.sub)}</span></div>
          <h3 class="bento-card-title">${escapeHtml(b.threads.title)}</h3>
          <p class="bento-card-desc">${escapeHtml(b.threads.desc)}</p>
        </div>
      </article>
    `;

    updateClock();
    const bentoCopy = $("bento-copy-btn");
    if (bentoCopy) bentoCopy.addEventListener("click", copyEmail);

    // 02 / Experience
    $("exp-tag").textContent = t.sections.experienceTag;
    $("exp-title").textContent = t.sections.experienceTitle;
    $("exp-title").dataset.cleanText = t.sections.experienceTitle;
    $("exp-desc").textContent = t.sections.experienceDesc;
    if ($("exp-fig-caption")) {
      $("exp-fig-caption").textContent = t.sections.experienceFigCaption;
    }
    setupExpSlider(p);

    $("experience-list").innerHTML = t.experience
      .map(
        (item) => `
      <article class="exp-card spotlight-card corner-frame reveal in-view">
        ${cornersHtml()}
        <span class="exp-node" aria-hidden="true"></span>
        <div class="exp-top">
          <div>
            <h3 class="exp-role">${escapeHtml(item.role)}</h3>
            <div class="exp-org">${escapeHtml(item.organization)} <span>· ${escapeHtml(item.location)}</span></div>
          </div>
          <div class="exp-meta-right">
            <span class="exp-period">${escapeHtml(item.period)}</span>
            ${
              item.highlightBadge
                ? item.awardPreviewImg
                  ? `<button type="button" class="exp-highlight exp-highlight-btn lightbox-trigger" data-img="${escapeHtml(
                      item.awardPreviewImg
                    )}" data-title="${escapeHtml(item.highlightBadge)}" data-desc="${escapeHtml(
                      item.organization + " · " + item.role
                    )}">${escapeHtml(item.highlightBadge)} ↗</button>`
                  : `<span class="exp-highlight">${escapeHtml(item.highlightBadge)}</span>`
                : ""
            }
          </div>
        </div>
        <div class="exp-tags">
          ${item.tags.map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <ul class="exp-bullets">
          ${item.bullets.map((bl) => `<li>${formatRichText(bl)}</li>`).join("")}
        </ul>
        ${
          item.gallery && item.gallery.length
            ? `<div class="exp-gallery-section">
                <div class="exp-gallery-label">${escapeHtml(item.galleryLabel || "")}</div>
                <div class="exp-gallery-grid">
                  ${item.gallery
                    .map(
                      (g) => `
                    <button
                      type="button"
                      class="exp-proof-card lightbox-trigger"
                      data-img="${escapeHtml(g.img)}"
                      data-title="${escapeHtml(g.title)}"
                      data-desc="${escapeHtml(g.desc)}"
                    >
                      <div class="exp-proof-thumb">
                        <img src="${escapeHtml(g.img)}" alt="${escapeHtml(g.title)}" loading="lazy" />
                        <span class="proof-zoom-pill">🔍 Zoom</span>
                      </div>
                      <div class="exp-proof-info">
                        <div class="exp-proof-tag">${escapeHtml(g.tag)}</div>
                        <div class="exp-proof-title">${escapeHtml(g.title)}</div>
                        <p class="exp-proof-desc">${escapeHtml(g.desc)}</p>
                      </div>
                    </button>
                  `
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }
      </article>
    `
      )
      .join("");

    // 03 / Certificates & Achievements + Category Filter Tabs
    $("honors-tag").textContent = t.sections.honorsTag;
    $("honors-title").textContent = t.sections.honorsTitle;
    $("honors-title").dataset.cleanText = t.sections.honorsTitle;
    $("honors-desc").textContent = t.sections.honorsDesc;

    function renderHonorsCards() {
      const tabsEl = $("honors-tabs");
      if (tabsEl && t.sections.honorsTabs) {
        const counts = {
          all: t.honors.length,
          certificate: t.honors.filter((x) => x.category === "certificate").length,
          award: t.honors.filter((x) => x.category === "award").length
        };
        const tabDefs = [
          { key: "all", label: t.sections.honorsTabs.all, count: counts.all },
          { key: "certificate", label: t.sections.honorsTabs.certificate, count: counts.certificate },
          { key: "award", label: t.sections.honorsTabs.award, count: counts.award }
        ];
        tabsEl.innerHTML = tabDefs
          .map(
            (tb) => `
          <button
            type="button"
            role="tab"
            aria-selected="${activeHonorTab === tb.key ? "true" : "false"}"
            class="honor-tab-btn ${activeHonorTab === tb.key ? "active" : ""}"
            data-honor-tab="${escapeHtml(tb.key)}"
          >
            <span>${escapeHtml(tb.label)}</span>
            <span class="honor-tab-count">(${tb.count})</span>
          </button>
        `
          )
          .join("");

        tabsEl.querySelectorAll(".honor-tab-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeHonorTab = btn.dataset.honorTab || "all";
            renderHonorsCards();
            bindInteractiveCards();
          });
        });
      }

      const filteredHonors =
        activeHonorTab === "all"
          ? t.honors
          : t.honors.filter((h) => h.category === activeHonorTab);

      $("honors-grid").innerHTML = filteredHonors
        .map((h) => {
          const imgSrc =
            p.illustrations && h.imageKey && p.illustrations[h.imageKey]
              ? p.illustrations[h.imageKey]
              : "";
          return `
        <article class="honor-card spotlight-card tilt-card corner-frame reveal in-view">
          ${cornersHtml()}
          <div>
            ${
              imgSrc
                ? `<div
                    class="honor-visual-cover lightbox-trigger"
                    role="button"
                    tabindex="0"
                    data-img="${escapeHtml(imgSrc)}"
                    data-title="${escapeHtml(h.title)}"
                    data-desc="${escapeHtml(h.issuer + " · " + h.metric)}"
                  >
                    <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(h.title)}" loading="lazy" />
                    <span class="fig-badge">${escapeHtml(h.figCode || "")}</span>
                    <span class="proof-zoom-pill">🔍</span>
                  </div>`
                : ""
            }
            <div class="honor-body">
              <div class="honor-top-bar">
                <span class="honor-rank">${escapeHtml(h.rank)}</span>
                <span class="honor-date">${escapeHtml(h.date)}</span>
              </div>
              <h3 class="honor-title">${escapeHtml(h.title)}</h3>
              <div class="honor-issuer">${escapeHtml(h.issuer)}</div>

              <div class="case-block">
                <div class="case-label">${escapeHtml(h.challengeLabel)}</div>
                <p class="case-text">${escapeHtml(h.challenge)}</p>
              </div>
              <div class="case-block">
                <div class="case-label">${escapeHtml(h.solutionLabel)}</div>
                <p class="case-text">${escapeHtml(h.solution)}</p>
              </div>
            </div>
          </div>
          <div class="honor-metric-footer">✦ ${escapeHtml(h.metric)}</div>
        </article>
      `;
        })
        .join("");
    }

    renderHonorsCards();

    // 04 / Education & Interactive Shipping-Container Toolkit Showcase
    $("edu-tag").textContent = t.sections.educationTag;
    $("edu-title").textContent = t.sections.educationTitle;
    $("edu-title").dataset.cleanText = t.sections.educationTitle;
    $("edu-desc").textContent = t.sections.educationDesc;

    const edu = t.education;
    const eduImg = p.illustrations && p.illustrations.education ? p.illustrations.education : "";
    $("edu-card").innerHTML = `
      ${cornersHtml()}
      <div class="edu-info-col">
        <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
        <div class="edu-degree">${escapeHtml(edu.degree)}</div>
        <div class="edu-program">${escapeHtml(edu.program)} · ${escapeHtml(edu.location)}</div>
        <span class="edu-period">${escapeHtml(edu.period)}</span>

        <div class="edu-coursework-block">
          <div class="coursework-label">${escapeHtml(edu.courseworkLabel)}</div>
          <div class="coursework-chips">
            ${edu.coursework.map((c) => `<span class="tag-chip">${escapeHtml(c)}</span>`).join("")}
          </div>
        </div>
      </div>
      ${
        eduImg
          ? `<figure class="edu-visual-plate">
              <div class="edu-img-frame">
                <img src="${escapeHtml(eduImg)}" alt="${escapeHtml(edu.school)}" loading="lazy" />
              </div>
              <figcaption class="visual-caption">${escapeHtml(
                t.sections.educationFigCaption || ""
              )}</figcaption>
            </figure>`
          : ""
      }
    `;

    function renderSkillsTerminal() {
      const cats = t.skillCategories || [];
      if (!cats.length) return;
      if (activeSkillIdx >= cats.length) activeSkillIdx = 0;
      const activeCat = cats[activeSkillIdx];
      const sy = t.skillYard || {
        railCode: "LKN CARGO TERMINAL · TOOLKIT YARD",
        railHint: "CLICK ANY CONTAINER BELOW TO HOIST & OPEN",
        watermark: "TOOLKIT",
        hoistedBadge: "OPEN ↑",
        showAllBtn: "Open All 3",
        craneBtn: "Crane Mode"
      };
      const trolleyShift = (activeSkillIdx - 1) * 26;

      $("skills-grid").innerHTML = `
        <div class="cargo-terminal reveal in-view" data-color="${escapeHtml(activeCat.color || "red")}">
          <div class="gantry-top-meta">
            <span class="gantry-code">${escapeHtml(sy.railCode)}</span>
            <div class="gantry-right-controls">
              <span class="gantry-hint">${escapeHtml(sy.railHint)}</span>
              <button type="button" class="cargo-mode-btn" id="cargo-mode-btn">
                ${escapeHtml(showAllSkillContainers ? sy.craneBtn : sy.showAllBtn)}
              </button>
            </div>
          </div>

          ${
            showAllSkillContainers
              ? `<div class="cargo-all-grid">
                  ${cats
                    .map(
                      (cat) => `
                    <article class="container-interior" data-c="${escapeHtml(cat.color || "red")}">
                      <div class="container-eyebrow">${escapeHtml(cat.code || cat.title)}</div>
                      <div>
                        <h3 class="container-split-title">
                          ${escapeHtml(cat.titleLead || cat.title)}
                          <span class="accent-word">${escapeHtml(cat.titleAccent || "")}</span>
                        </h3>
                        <p class="container-sub">${escapeHtml(cat.subtitle)}</p>
                      </div>
                      <div class="container-pills-row">
                        ${cat.items
                          .map(
                            (s) => `
                          <span class="capability-pill">
                            <span class="capability-pill-dot" aria-hidden="true"></span>
                            <span>${escapeHtml(s.name)}</span>
                          </span>
                        `
                          )
                          .join("")}
                      </div>
                    </article>
                  `
                    )
                    .join("")}
                </div>`
              : `<div class="gantry-rail-track" aria-hidden="true">
                  <div class="gantry-beam-line"></div>
                  <div class="gantry-spreader-assembly" style="transform: translateX(${trolleyShift}px)">
                    <div class="gantry-trolley-head"></div>
                    <div class="gantry-spreader-frame"></div>
                  </div>
                </div>

                <div class="hoisted-stage-wrap">
                  <div class="container-open-assembly" id="container-open-assembly">
                    <div class="container-door door-left" aria-hidden="true"></div>
                    <article class="container-interior">
                      <div class="container-eyebrow">${escapeHtml(activeCat.code || "")}</div>
                      <div>
                        <h3 class="container-split-title">
                          ${escapeHtml(activeCat.titleLead || activeCat.title)}
                          <span class="accent-word">${escapeHtml(activeCat.titleAccent || "")}</span>
                        </h3>
                        <p class="container-sub">${escapeHtml(activeCat.subtitle)}</p>
                      </div>
                      <div class="container-pills-row">
                        ${activeCat.items
                          .map(
                            (s) => `
                          <span class="capability-pill">
                            <span class="capability-pill-dot" aria-hidden="true"></span>
                            <span>${escapeHtml(s.name)}</span>
                          </span>
                        `
                          )
                          .join("")}
                      </div>
                    </article>
                    <div class="container-door door-right" aria-hidden="true"></div>
                  </div>
                </div>

                <div class="container-yard">
                  <div class="yard-watermark" aria-hidden="true">${escapeHtml(sy.watermark)}</div>
                  <div class="yard-containers-row" role="tablist" aria-label="Skill Containers">
                    ${cats
                      .map((cat, idx) => {
                        const yl = cat.yardLabel || [cat.title, ""];
                        const isActive = idx === activeSkillIdx;
                        return `
                        <button
                          type="button"
                          role="tab"
                          aria-selected="${isActive ? "true" : "false"}"
                          class="yard-container-btn ${isActive ? "active" : ""}"
                          data-c="${escapeHtml(cat.color || "red")}"
                          data-skill-idx="${idx}"
                        >
                          <div class="yard-c-top">
                            <div class="yard-c-label">
                              ${escapeHtml(yl[0] || "")}<br />${escapeHtml(yl[1] || "")}
                            </div>
                            ${isActive ? `<span class="yard-c-status">${escapeHtml(sy.hoistedBadge)}</span>` : ""}
                          </div>
                          <div class="yard-c-bottom">
                            <span>0${idx + 1}</span>
                            <span>${cat.items.length} ITEMS</span>
                          </div>
                        </button>
                      `;
                      })
                      .join("")}
                  </div>
                </div>`
          }
        </div>
      `;

      const modeBtn = $("cargo-mode-btn");
      if (modeBtn) {
        modeBtn.addEventListener("click", () => {
          showAllSkillContainers = !showAllSkillContainers;
          renderSkillsTerminal();
        });
      }

      document.querySelectorAll(".yard-container-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextIdx = Number(btn.dataset.skillIdx || 0);
          if (nextIdx === activeSkillIdx) return;
          const assembly = $("container-open-assembly");
          if (assembly) assembly.classList.add("switching");
          setTimeout(() => {
            activeSkillIdx = nextIdx;
            renderSkillsTerminal();
          }, 150);
        });
      });
    }

    renderSkillsTerminal();

    // 05 / Contact Me & Footer
    $("contact-tag").textContent = t.sections.contactTag;
    $("contact-title").textContent = t.sections.contactTitle;
    $("contact-title").dataset.cleanText = t.sections.contactTitle;
    $("contact-desc").textContent = t.sections.contactDesc;

    if ($("contact-form-title")) $("contact-form-title").textContent = t.contact.formTitle;
    if ($("contact-form-subtitle")) $("contact-form-subtitle").textContent = t.contact.formSubtitle;
    if ($("cf-name-label")) $("cf-name-label").textContent = t.contact.nameLabel;
    if ($("cf-name")) $("cf-name").setAttribute("placeholder", t.contact.namePlaceholder);
    if ($("cf-email-label")) $("cf-email-label").textContent = t.contact.emailInputLabel;
    if ($("cf-email")) $("cf-email").setAttribute("placeholder", t.contact.emailPlaceholder);
    if ($("cf-msg-label")) $("cf-msg-label").textContent = t.contact.msgLabel;
    if ($("cf-message")) $("cf-message").setAttribute("placeholder", t.contact.msgPlaceholder);
    if ($("cf-submit-btn")) $("cf-submit-btn").textContent = t.contact.sendBtn;
    if ($("contact-channels-title")) $("contact-channels-title").textContent = t.contact.channelsTitle;
    if ($("contact-channels-subtitle")) $("contact-channels-subtitle").textContent = t.contact.channelsSubtitle;
    if ($("back-to-top-btn")) $("back-to-top-btn").textContent = t.contact.backToTop;

    $("contact-email-label").textContent = t.contact.emailLabel;
    $("contact-email-val").textContent = p.email;
    $("contact-phone-label").textContent = t.contact.phoneLabel;
    $("contact-phone-val").textContent = p.phone;
    $("contact-phone-card").setAttribute("href", "tel:" + p.phoneRaw);
    $("contact-linkedin-label").textContent = t.contact.linkedinLabel;
    $("contact-linkedin-val").textContent = p.linkedinHandle;
    $("contact-linkedin-card").setAttribute("href", p.linkedinUrl);
    $("contact-cv-label").textContent = t.contact.cvLabel;
    $("contact-cv-val").textContent = t.contact.cvAction;
    $("contact-cv-card").setAttribute("href", p.cvPdfUrl);

    $("footer-copy").textContent =
      "© " + new Date().getFullYear() + " " + t.hero.name + ". All rights reserved.";
    $("footer-note").textContent = t.contact.footerNote;

    $("cmd-input").setAttribute("placeholder", t.cmd.placeholder);

    bindInteractiveCards();
  }

  /* ==========================================================================
     GLOBAL SCROLL, CURSOR & KEYBOARD LISTENERS
     ========================================================================== */
  function setupGlobalInteractions() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    $("mode-dark-btn").addEventListener("click", () => setMode("dark"));
    $("mode-light-btn").addEventListener("click", () => setMode("light"));
    if ($("avatar-upload-btn")) {
      $("avatar-upload-btn").addEventListener("click", triggerAvatarUpload);
    }

    $("rail-email").addEventListener("click", copyEmail);
    if ($("hero-fm-email")) {
      $("hero-fm-email").addEventListener("click", copyEmail);
    }
    $("contact-email-card").addEventListener("click", (e) => {
      e.preventDefault();
      copyEmail();
    });

    const contactForm = $("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const t = DATA.i18n[currentLang];
        const senderName = ($("cf-name") && $("cf-name").value.trim()) || "";
        const senderEmail = ($("cf-email") && $("cf-email").value.trim()) || "";
        const msgBody = ($("cf-message") && $("cf-message").value.trim()) || "";
        const subject = encodeURIComponent(
          (currentLang === "vi" ? "Liên hệ từ Portfolio — " : "Portfolio Inquiry — ") +
            (senderName || senderEmail)
        );
        const body = encodeURIComponent(
          msgBody +
            "\n\n---\n" +
            (currentLang === "vi" ? "Người gửi: " : "From: ") +
            senderName +
            (senderEmail ? " (" + senderEmail + ")" : "")
        );
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(DATA.profile.email).catch(() => {});
        }
        showToast(t.contact.sentToast + " (" + DATA.profile.email + ")");
        window.location.href = "mailto:" + DATA.profile.email + "?subject=" + subject + "&body=" + body;
        contactForm.reset();
      });
    }

    const backToTopBtn = $("back-to-top-btn");
    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Command Palette & Lightbox
    $("cmd-open-btn").addEventListener("click", openCmdModal);
    $("cmd-close-btn").addEventListener("click", closeCmdModal);
    $("cmd-backdrop").addEventListener("click", (e) => {
      if (e.target === $("cmd-backdrop")) closeCmdModal();
    });
    $("cmd-input").addEventListener("input", (e) => renderCommandList(e.target.value));

    if ($("lightbox-close")) {
      $("lightbox-close").addEventListener("click", closeLightbox);
    }
    if ($("lightbox-backdrop")) {
      $("lightbox-backdrop").addEventListener("click", (e) => {
        if (e.target === $("lightbox-backdrop")) closeLightbox();
      });
    }

    window.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const isHidden = $("cmd-backdrop").hidden;
        if (isHidden) openCmdModal();
        else closeCmdModal();
      } else if (e.key === "Escape") {
        if ($("lightbox-backdrop") && !$("lightbox-backdrop").hidden) closeLightbox();
        if (!$("cmd-backdrop").hidden) closeCmdModal();
      }
    });

    // Mobile Menu
    const menuBtn = $("mobile-menu-btn");
    const navLinks = $("nav-links");
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        a.blur();
      });
    });

    // Cursor Glow
    const cursorGlow = $("cursor-glow");
    window.addEventListener("pointermove", (e) => {
      globalPointerX = e.clientX / window.innerWidth - 0.5;
      globalPointerY = e.clientY / window.innerHeight - 0.5;
      if (cursorGlow) {
        cursorGlow.style.opacity = "1";
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
      }
    });

    // Scroll Progress, Scrolled Header Frost & Timeline Beam
    const scrollProgress = $("scroll-progress");
    const siteHeader = document.querySelector(".site-header");
    const timelineWrap = $("timeline-wrap");
    const timelineBeam = $("timeline-beam");

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
      if (scrollProgress) scrollProgress.style.width = pct.toFixed(1) + "%";
      if (siteHeader) siteHeader.classList.toggle("scrolled", window.scrollY > 20);

      if (timelineWrap && timelineBeam) {
        const rect = timelineWrap.getBoundingClientRect();
        const viewMid = window.innerHeight * 0.65;
        const raw = ((viewMid - rect.top) / Math.max(1, rect.height)) * 100;
        const beamPct = Math.min(100, Math.max(12, raw));
        timelineBeam.style.height = beamPct.toFixed(1) + "%";
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("in-view");
          });
        },
        { threshold: 0.08 }
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    }

    setInterval(updateClock, 1000);
  }


  /* ==========================================================================
     STARFIELD + METEORS (dark space theme)
     ========================================================================== */
  function initSpaceCanvas() {
    const canvas = $("space-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let stars = [];
    let meteors = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((w * h) / 4200);
      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.45,
        a: Math.random() * 0.55 + 0.4,
        tw: Math.random() * Math.PI * 2,
        sp: 0.014 + Math.random() * 0.028,
        drift: 0.03 + Math.random() * 0.08,
        tint: idx % 5 === 0
      }));
    }
    window.addEventListener("resize", resize);
    resize();

    function spawnMeteor() {
      meteors.push({
        x: Math.random() * w * 0.85 + w * 0.2,
        y: -20,
        len: 115 + Math.random() * 110,
        speed: 8 + Math.random() * 5,
        life: 1
      });
    }

    let last = 0;
    function frame(ts) {
      if (document.documentElement.getAttribute("data-theme") !== "dark") {
        requestAnimationFrame(frame);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const scrollShift = window.scrollY * 0.04;
      stars.forEach((s) => {
        s.tw += s.sp;
        if (!reduced) s.x -= s.drift;
        if (s.x < 0) s.x = w;
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.tw));
        const y = (s.y - scrollShift + h) % h;
        ctx.beginPath();
        ctx.fillStyle = s.tint
          ? `rgba(147, 197, 253, ${alpha.toFixed(3)})`
          : `rgba(241, 245, 249, ${alpha.toFixed(3)})`;
        ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduced && ts - last > 2100 + Math.random() * 1800) {
        spawnMeteor();
        last = ts;
      }
      meteors = meteors.filter((m) => m.life > 0 && m.y < h + 60);
      meteors.forEach((m) => {
        m.x -= m.speed * 0.82;
        m.y += m.speed * 0.56;
        m.life -= 0.011;
        const tx = m.x + m.len * 0.82;
        const ty = m.y - m.len * 0.56;
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(224, 242, 254, ${(0.95 * m.life).toFixed(3)})`);
        g.addColorStop(0.35, `rgba(96, 165, 250, ${(0.55 * m.life).toFixed(3)})`);
        g.addColorStop(1, "rgba(96, 165, 250, 0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.85;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.9 * m.life).toFixed(3)})`;
        ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ==========================================================================
     PRELOADER (percentage counter) -> then start lanyard drop-in
     ========================================================================== */
  function runPreloader(done) {
    const el = $("preloader");
    const countEl = $("preloader-count");
    const bar = $("preloader-bar");
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced) {
      if (el) el.classList.add("done");
      done();
      return;
    }
    let pct = 0;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + 11 + Math.floor(Math.random() * 8));
      if (countEl) countEl.textContent = pct + "%";
      if (bar) bar.style.width = pct + "%";
      if (pct >= 100) {
        clearInterval(timer);
        el.classList.add("done");
        setTimeout(() => {
          done();
        }, 120);
      }
    }, 28);
  }

  /* ==========================================================================
     SECTION TITLE SCRAMBLE ON SCROLL + NAV SCROLL-SPY
     ========================================================================== */
  function initSectionFx() {
    if ("IntersectionObserver" in window) {
      const titleObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.__scrambled) {
              entry.target.__scrambled = true;
              const clean = entry.target.dataset.cleanText || entry.target.textContent;
              scrambleText(entry.target, clean);
            }
          });
        },
        { threshold: 0.45 }
      );
      document.querySelectorAll(".section-title").forEach((el) => titleObs.observe(el));
    }

    const navItems = Array.from(document.querySelectorAll("#nav-links a"))
      .map((a) => ({
        link: a,
        href: a.getAttribute("href"),
        sec: document.querySelector(a.getAttribute("href"))
      }))
      .filter((x) => x.sec);

    function spy() {
      const scrollY = window.scrollY;
      const bentoEl = $("bento");
      if (bentoEl && scrollY < bentoEl.offsetTop - 220) {
        navItems.forEach((it) => it.link.classList.toggle("active", it.href === "#top"));
        return;
      }
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48) {
        navItems.forEach((it) => it.link.classList.toggle("active", it.href === "#contact"));
        return;
      }
      const probeY = scrollY + window.innerHeight * 0.36;
      let activeHref = "#top";
      navItems.forEach((it) => {
        if (it.href !== "#top" && it.sec.offsetTop <= probeY) {
          activeHref = it.href;
        }
      });
      navItems.forEach((it) => it.link.classList.toggle("active", it.href === activeHref));
    }
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAvatar();
    render();
    initViewCounter();
    setupGlobalInteractions();
    initRoleRotator();
    initSpaceCanvas();
    initNatureWind();
    initGlobeCanvas();
    initSectionFx();
    runPreloader(() => {
      initLanyardPhysics();
      renderModeDynamicLabels();
    });
  });
})();
