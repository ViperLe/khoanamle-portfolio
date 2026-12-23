/* KHOANAMLE.ID.VN — dựng nội dung từ data.js, điều khiển phim mở đầu và các tương tác */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const P = DATA.profile;
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* trình duyệt chặn lưu trữ */ } }
  };

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  let lang = store.get("lkn_lang") === "vi" ? "vi" : "en";
  let T = DATA.i18n[lang];
  const pick = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), T);

  /* ================= Nội dung ================= */
  function render() {
    T = DATA.i18n[lang];
    document.documentElement.lang = lang;
    document.title = T.metaTitle;
    document.querySelectorAll("[data-t]").forEach((el) => { const v = pick(el.dataset.t); if (v != null) el.textContent = v; });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelectorAll("[data-cv]").forEach((a) => { a.href = P.cvPdfUrl; });
    $("avatar").src = P.avatarUrl;

    $("proofs").innerHTML = T.proofs.map((x, i) => `
      <div class="cap cap-proof" data-from="${0.312 + i * 0.1}" data-to="${0.408 + i * 0.1}">
        <div class="proof-body">
          <div class="proof-num">${esc(x.metric)}</div>
          <h3>${esc(x.title)}</h3>
          <p>${esc(x.desc)}</p>
        </div>
      </div>`).join("");

    $("reel").setAttribute("aria-label", T.work.photos);
    $("reel").innerHTML = P.photos.map((src, i) => `<img src="${esc(src)}" alt="${esc(T.work.photos)} ${i + 1}" loading="lazy" />`).join("");
    $("reel-prev").setAttribute("aria-label", T.work.prev);
    $("reel-next").setAttribute("aria-label", T.work.next);

    $("roles").innerHTML = T.experience.map((r, i) => `
      <article class="role">
        <div class="role-main">
        <div class="role-head">
          <h3>${esc(r.role)}</h3>
          <p>${esc(r.organization)}<br />${esc(r.location)}</p>
          <p class="when">${esc(r.period)}</p>
          ${i === 0 && P.dashboardUrl ? `<a class="btn" href="${esc(P.dashboardUrl)}" target="_blank" rel="noopener noreferrer">${esc(T.work.dashboard)}</a>` : ""}
        </div>
        <div class="points">
          <ul>${r.bullets.map((b, k) => `<li${k > 2 ? ' class="rest"' : ""}>${rich(b)}</li>`).join("")}</ul>
          ${r.bullets.length > 3 ? `<button type="button" class="more" aria-expanded="false">${esc(T.work.more)}</button>` : ""}
        </div>
        </div>
        ${r.gallery ? `<div class="shots"><h4>${esc(T.work.proof)}</h4><div class="shots-row">${r.gallery.map((g) => `
          <button type="button" class="shot" data-zoom="${esc(g.img)}" data-cap="${esc(g.title)}">
            <img src="${esc(g.img)}" width="1920" height="1080" alt="" loading="lazy" />
            <b>${esc(g.title)}</b><span>${esc(g.desc)}</span>
          </button>`).join("")}</div></div>` : ""}
      </article>`).join("");

    $("award-list").innerHTML = T.honors.map((h, i) => `
      <article class="award">
        <div class="award-num">${esc(T.awards.metrics[i] || "")}</div>
        <div>
          <h3>${esc(h.title)}</h3>
          <p class="by">${esc(h.issuer)}, ${esc(h.date)}</p>
          <dl><dt>${esc(T.awards.challenge)}</dt><dd>${esc(h.challenge)}</dd><dt>${esc(T.awards.solution)}</dt><dd>${esc(h.solution)}</dd></dl>
        </div>
        <button type="button" class="award-pic" data-zoom="${esc(P.images[h.imageKey])}" data-cap="${esc(h.title)}">
          <img src="${esc(P.images[h.imageKey])}" alt="" loading="lazy" />
          <span>${esc(h.imageKey === "bdAward" ? T.awards.viewAward : T.awards.view)}</span>
        </button>
      </article>`).join("");

    const e = T.education;
    $("edu").innerHTML = `
      <h2>${esc(T.educationTitle)}</h2>
      <figure><img src="${esc(P.images.education)}" alt="${esc(e.school)}" loading="lazy" referrerpolicy="no-referrer" /></figure>
      <div class="edu-body">
        <div><h3>${esc(e.school)}</h3><p class="deg">${esc(e.degree)}<br />${esc(e.program)}<br />${esc(e.period)}</p></div>
        <div><h4>${esc(e.courseworkLabel)}</h4><ul>${e.coursework.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>
      </div>`;
    const pic = $("edu").querySelector("figure img");
    pic.addEventListener("error", () => pic.closest("figure").remove());

    $("c-email").textContent = P.email; $("c-email").href = "mailto:" + P.email;
    $("c-phone").textContent = P.phone; $("c-phone").href = "tel:" + P.phoneRaw;
    $("c-in").textContent = P.linkedinHandle; $("c-in").href = P.linkedinUrl;
    $("d-call").href = "tel:" + P.phoneRaw; $("d-mail").href = "mailto:" + P.email;
    $("d-zalo").href = $("c-zalo").href = "https://zalo.me/" + P.phoneRaw.replace(/\D/g, "");

    caps = [...document.querySelectorAll(".cap")];
    skills();
    if (voyage) voyage.setContent({ name: T.name, proofs: T.proofs });
    onScroll();
  }

  /* Bãi container kỹ năng: có 3D thì dùng cần cẩu, không thì liệt kê */
  function skills() {
    try {
      if (window.THREE && window.gsap && webgl()) { window.initSkillsPort3D(); return; }
    } catch (err) { console.warn("Không dựng được bãi container 3D:", err); }
    $("skills-grid").innerHTML = `<div class="wrap port3d-all-inner" style="padding-block:32px 96px">${T.skillYard.containers.map((c) => `
      <article><h3 class="p3d-heading">${esc(c.heading)}</h3><ul>${c.packages.map((k) => `<li>${esc(k.name)} (${esc(k.tag)})</li>`).join("")}</ul></article>`).join("")}</div>`;
  }

  let glOk;
  function webgl() {
    if (glOk === undefined) {
      try { const c = document.createElement("canvas"); glOk = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { glOk = false; }
    }
    return glOk;
  }

  /* ================= Phim mở đầu ================= */
  let voyage = null, film = null, arrival = null, caps = [], seen = "";

  function useVideo() {
    const src = (innerWidth / innerHeight < 0.85 && DATA.film.heroMobile) || DATA.film.hero;
    if (!src) return false;
    const make = (url, loop) => {
      const v = document.createElement("video");
      v.muted = true; v.playsInline = true; v.preload = "auto"; v.loop = loop; v.src = url;
      v.addEventListener("loadeddata", () => v.classList.add("ready"));
      $("sea").appendChild(v);
      return v;
    };
    film = make(src, false);
    film.addEventListener("error", () => { film.remove(); film = null; document.body.classList.remove("flat"); use3d(); onScroll(); });
    if (DATA.film.arrival) arrival = make(DATA.film.arrival, true);
    document.body.classList.add("flat");
    $("voyage").hidden = true;
    /* Tua mượt: đuổi dần tới thời điểm cần xem thay vì nhảy thẳng */
    let at = 0;
    (function tick() {
      requestAnimationFrame(tick);
      if (!film || !film.duration || seen !== "film") return;
      const want = clamp(progress(), 0, 1) * (film.duration - 0.05);
      at += (want - at) * (calm ? 1 : 0.16);
      if (!film.seeking && Math.abs(film.currentTime - at) > 0.012) film.currentTime = at;
    })();
    return true;
  }

  function use3d() {
    const flat = () => { voyage = null; document.body.classList.add("flat"); $("voyage").hidden = true; };
    if (!window.THREE || !window.Voyage || !webgl()) return flat();
    $("voyage").hidden = false;
    voyage = window.Voyage.create($("voyage"), { reducedMotion: calm, onLost: flat });
    if (!voyage) return flat();
    voyage.setContent({ name: T.name, proofs: T.proofs });
    /* Chờ phông chữ tải xong rồi vẽ lại chữ trên bảng tên và container */
    const text = T.name + T.proofs.map((x) => x.metric + x.plate).join("");
    if (document.fonts) Promise.all(["860 100px Archivo", "700 100px Archivo"].map((f) => document.fonts.load(f, text + "LÊ KHOA NAM")))
      .then(() => voyage && voyage.setContent({ name: T.name, proofs: T.proofs })).catch(() => {});
  }

  const progress = () => {
    const f = $("film"), run = f.offsetHeight - innerHeight;
    return run > 0 ? (scrollY - f.offsetTop) / run : 0;
  };

  function onScroll() {
    const p = progress();
    caps.forEach((c) => c.classList.toggle("on", p >= +c.dataset.from && p < +c.dataset.to));

    /* Lớp nền chỉ chạy khi đang nhìn thấy: đoạn phim hoặc phần Liên hệ */
    const box = $("contact").getBoundingClientRect();
    const now = p < 1 + innerHeight / Math.max(1, $("film").offsetHeight - innerHeight) ? "film" : box.top < innerHeight ? "contact" : "";
    const far = 1.5 + 0.5 * clamp((innerHeight - box.top) / box.height, 0, 1);
    if (voyage) {
      if (now === "film") { if (seen !== "film") voyage.jump(clamp(p, 0, 1)); voyage.progress(clamp(p, 0, 1)); }
      if (now === "contact") { if (seen !== "contact") voyage.jump(far); voyage.progress(far); }
      voyage.run(!!now && !document.hidden);
    }
    if (film) {
      film.classList.toggle("on", now === "film" || !arrival);
      if (arrival) { arrival.classList.toggle("on", now === "contact"); if (now === "contact" && !calm) arrival.play().catch(() => {}); else arrival.pause(); }
    }
    seen = now;
    beat(p);

    /* Thanh liên hệ nhanh: hiện sau đoạn phim, ẩn khi đã tới phần Liên hệ */
    $("dock").classList.toggle("on", $("work").getBoundingClientRect().top < innerHeight * 0.5 && box.top > innerHeight * 0.7);

    /* Màu thanh trên cùng theo phần đang nằm dưới nó */
    let under = null, current = "";
    document.querySelectorAll("main > section").forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= 40 && r.bottom > 40) under = s;
      if (r.top <= innerHeight * 0.4) current = s.id;
    });
    const light = !!under && under.hasAttribute("data-light");
    $("bar").classList.toggle("light", light || (!!under && under.id === "film" && p > 0.86));
    $("bar").style.setProperty("--ground", !under || under.id === "film" ? "transparent" : under.id === "contact" ? (box.top < -8 ? "rgba(10, 68, 80, 0.97)" : "transparent") : getComputedStyle(under).backgroundColor);
    document.querySelectorAll("#nav a").forEach((a) => {
      if (a.hash === "#" + current) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  /* ================= Điện thoại: xem phim kiểu story ================= */
  const phone = matchMedia("(max-width: 700px)");
  const STOPS = [0, 0.2, 0.36, 0.46, 0.56, 0.66, 1];
  let beatNow = 0;

  function beat(p) {
    beatNow = STOPS.reduce((best, s, i) => (Math.abs(s - p) < Math.abs(STOPS[best] - p) ? i : best), 0);
    const bars = $("beats");
    bars.classList.toggle("dark", p > 0.86);
    [...bars.children].forEach((b, i) => b.classList.toggle("on", i <= beatNow));
  }

  function story() {
    $("film").addEventListener("click", (e) => {
      if (!phone.matches || e.target.closest("a, button, .card")) return;
      const next = beatNow + (e.clientX > innerWidth * 0.33 ? 1 : -1);
      const f = $("film"), run = f.offsetHeight - innerHeight;
      const y = next >= STOPS.length ? $("work").offsetTop - $("bar").offsetHeight + 2 : f.offsetTop + Math.max(0, STOPS[Math.max(0, next)]) * run;
      scrollTo({ top: y, behavior: calm ? "auto" : "smooth" });
    });
  }

  /* Vuốt ngang trên thẻ kiện hàng để đổi container */
  function swipeSkills() {
    const box = $("skills-grid");
    let x = 0, y = 0;
    box.addEventListener("touchstart", (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (!e.target.closest(".port3d-interior-card") || Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const b = $(dx < 0 ? "p3d-next-btn" : "p3d-prev-btn");
      if (b) b.click();
    }, { passive: true });
  }

  /* ================= Thẻ treo trên cáp ================= */
  function hangingCard() {
    const hang = $("hang"), card = $("card");
    let a = 0, v = 0, drag = null, moved = 0, raf = 0, last = 0;
    const flip = () => card.classList.toggle("flipped");
    $("flip").addEventListener("click", flip);
    if (calm) return;
    const step = (now) => {
      const dt = Math.min(0.04, (now - last) / 1000); last = now;
      if (!drag) { v += (-a * 26 - v * 1.5) * dt; a += v * dt; }
      hang.style.transform = `rotate(${a.toFixed(3)}deg)`;
      if (drag || Math.abs(a) > 0.03 || Math.abs(v) > 0.05) raf = requestAnimationFrame(step);
      else { raf = 0; hang.style.transform = ""; }
    };
    const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    card.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, a }; moved = 0; card.setPointerCapture(e.pointerId); wake(); });
    card.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
      const next = clamp(drag.a - dx * 0.11, -38, 38); v = (next - a) * 22; a = next;
    });
    const end = () => { if (drag && moved < 5) flip(); drag = null; };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", () => { drag = null; });
    new MutationObserver(() => {
      if (hang.closest(".cap").classList.contains("on") && !raf && !hang.dataset.in) { hang.dataset.in = "1"; a = 9; v = 0; wake(); }
      if (!hang.closest(".cap").classList.contains("on")) delete hang.dataset.in;
    }).observe(hang.closest(".cap"), { attributes: true, attributeFilter: ["class"] });
  }

  /* ================= Liên hệ ================= */
  function contact() {
    const note = $("form-note"), btn = $("cf-send");
    $("copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(P.email); $("copy").textContent = T.contact.copied; }
      catch (e) { getSelection().selectAllChildren($("c-email")); return; }
      setTimeout(() => { $("copy").textContent = T.contact.copy; }, 2400);
    });
    $("form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      if (f.botcheck.value) return;
      if (!f.reportValidity()) return;
      const name = f.elements.name.value.trim(), email = f.elements.email.value.trim(), message = f.elements.message.value.trim();
      const subject = (lang === "vi" ? "Liên hệ từ portfolio: " : "Portfolio inquiry: ") + (name || email);
      btn.disabled = true; btn.textContent = T.contact.sending; note.textContent = "";
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: P.web3formsKey, subject, from_name: "khoanamle.id.vn", name, email, replyto: email, message })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || String(out.success) !== "true") throw new Error(out.message || "send_failed");
        note.textContent = T.contact.sent; f.reset();
      } catch (err) {
        /* Giữ nguyên chữ người gửi đã gõ, kèm đường dẫn mở sẵn email */
        const a = document.createElement("a");
        a.href = `mailto:${P.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message + "\n\n" + name + " " + email)}`;
        a.textContent = P.email;
        note.replaceChildren(T.contact.fail + " ", a, ".");
      } finally { btn.disabled = false; btn.textContent = T.contact.send; }
    });
  }

  function clock() {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
    const tick = () => { $("clock").textContent = f.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  /* Bộ đếm lượt xem Abacus: dùng tiếp số cũ của trang */
  function views() {
    const live = /(^|\.)khoanamle\.id\.vn$/.test(location.hostname);
    let counted = false;
    try { counted = sessionStorage.getItem("lkn_viewed") === "1"; } catch (e) { /* bỏ qua */ }
    fetch(`https://abacus.jasoncameron.dev/${live && !counted ? "hit" : "get"}/khoanamle-id-vn/portfolio-views`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => {
        if (typeof d.value !== "number") return;
        $("view-count").textContent = d.value.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
        $("views").hidden = false;
        try { if (live) sessionStorage.setItem("lkn_viewed", "1"); } catch (e) { /* bỏ qua */ }
      }).catch(() => {});
  }

  /* ================= Khởi động ================= */
  function start() {
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
      lang = b.dataset.lang; store.set("lkn_lang", lang); render();
    }));
    phone.addEventListener("change", render);
    const bar = $("bar"), menu = $("menu-btn");
    const setMenu = (open) => {
      bar.classList.toggle("open", open); document.body.classList.toggle("locked", open);
      menu.setAttribute("aria-expanded", String(open)); menu.textContent = open ? T.nav.close : T.nav.menu;
    };
    menu.addEventListener("click", () => setMenu(!bar.classList.contains("open")));
    $("nav").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && bar.classList.contains("open")) { setMenu(false); menu.focus(); } });

    const reel = $("reel");
    const slide = (d) => reel.scrollBy({ left: d * reel.clientWidth * 0.7, behavior: calm ? "auto" : "smooth" });
    $("reel-prev").addEventListener("click", () => slide(-1));
    $("reel-next").addEventListener("click", () => slide(1));
    reel.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); slide(e.key === "ArrowRight" ? 1 : -1); } });

    document.addEventListener("click", (e) => {
      const more = e.target.closest(".more");
      if (more) {
        const open = more.parentElement.classList.toggle("open");
        more.setAttribute("aria-expanded", String(open)); more.textContent = open ? T.work.less : T.work.more;
        return;
      }
      const b = e.target.closest("[data-zoom]");
      if (!b) return;
      $("zoom-img").classList.remove("big");
      $("zoom-img").src = b.dataset.zoom; $("zoom-img").alt = b.dataset.cap; $("zoom-cap").textContent = b.dataset.cap;
      $("zoom").showModal();
    });
    /* Trên điện thoại, chạm vào ảnh để phóng lớn rồi kéo xem từng góc */
    $("zoom-img").addEventListener("click", (e) => {
      if (!phone.matches) return;
      const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
      if (e.target.classList.toggle("big")) {
        const n = e.target.getBoundingClientRect();
        $("zoom").scrollTo(fx * n.width - innerWidth / 2, fy * n.height - innerHeight / 2);
      }
    });
    $("zoom").addEventListener("click", (e) => { if (e.target === $("zoom")) $("zoom").close(); });

    render();
    if (!useVideo()) use3d();
    hangingCard(); story(); swipeSkills(); contact(); clock(); views();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    document.addEventListener("visibilitychange", onScroll);
    onScroll();
    window.__voyage = () => voyage;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
