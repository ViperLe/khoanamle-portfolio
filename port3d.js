/**
 * ============================================================================
 * 3-CONTAINER 3D SHIPPING PORT & CARGO PACKAGE ("KIỆN HÀNG") SHOWCASE
 * Three.js + GSAP — Built for Le Khoa Nam's 3 Core Skill & Toolkit Pillars
 * ============================================================================
 */
(function () {
  let portInstance = null;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Điện thoại dùng nhãn ngắn để ba nút vừa một hàng */
  function navText(c) {
    return window.matchMedia("(max-width: 700px)").matches ? c.shortNav || c.navLabel : c.navLabel;
  }

  function getLang() {
    return document.documentElement.lang === "vi" ? "vi" : "en";
  }

  function getYardData(lang) {
    const d = window.PORTFOLIO_DATA;
    if (!d || !d.i18n) return null;
    const block = d.i18n[lang] || d.i18n.en;
    return block && block.skillYard ? block.skillYard : null;
  }

  /* Procedural corrugated steel bump map */
  function createCorrugatedBumpTexture(repeats) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 64;
    const ctx = c.getContext("2d");
    const ribs = repeats || 18;
    const step = c.width / ribs;
    for (let i = 0; i < ribs; i++) {
      const x0 = i * step;
      const g = ctx.createLinearGradient(x0, 0, x0 + step, 0);
      g.addColorStop(0.0, "#3a3a3a");
      g.addColorStop(0.18, "#ececec");
      g.addColorStop(0.5, "#ffffff");
      g.addColorStop(0.68, "#dadada");
      g.addColorStop(0.85, "#2b2b2b");
      g.addColorStop(1.0, "#3a3a3a");
      ctx.fillStyle = g;
      ctx.fillRect(x0, 0, step + 1, c.height);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /* High-DPI split front door textures (left half & right half) */
  function createSplitDoorTextures(hexColor, lines, indexNum, pkgCount, pkgUnit) {
    const full = document.createElement("canvas");
    full.width = 1024;
    full.height = 540;
    const ctx = full.getContext("2d");

    ctx.fillStyle = hexColor;
    ctx.fillRect(0, 0, full.width, full.height);

    const ribs = 22;
    const step = full.width / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * step;
      ctx.fillStyle = "rgba(255, 255, 255, 0.11)";
      ctx.fillRect(x + step * 0.12, 18, step * 0.34, full.height - 36);
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(x + step * 0.56, 18, step * 0.28, full.height - 36);
    }

    ctx.strokeStyle = "rgba(0, 0, 0, 0.3)";
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, full.width - 18, full.height - 18);

    ctx.fillStyle = "rgba(10, 14, 24, 0.55)";
    ctx.fillRect(full.width / 2 - 4, 0, 8, full.height);

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    // Top-right ISO & Cargo package count
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = "700 22px Archivo, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(
      "LKNU 0" + (indexNum + 1) + " · " + pkgCount + " " + (pkgUnit || "PKGS"),
      full.width - 46,
      64
    );

    // Bold uppercase container title across front doors
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "left";
    ctx.font = "800 expanded 74px Archivo, sans-serif";
    const l1 = (lines && lines[0]) || "";
    const l2 = (lines && lines[1]) || "";
    ctx.fillText(l1, 52, 178);
    if (l2) {
      ctx.fillText(l2, 52, 272);
    }

    // Bottom corner index badge + hazard ticks
    ctx.font = "700 28px Archivo, sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fillText("0" + (indexNum + 1) + " / 03", 52, full.height - 44);
    ctx.fillText("///", full.width - 104, full.height - 44);
    ctx.restore();

    function cropHalf(offsetX) {
      const half = document.createElement("canvas");
      half.width = 512;
      half.height = 540;
      const hCtx = half.getContext("2d");
      hCtx.drawImage(full, offsetX, 0, 512, 540, 0, 0, 512, 540);
      const tex = new THREE.CanvasTexture(half);
      tex.encoding = THREE.sRGBEncoding;
      tex.anisotropy = 4;
      return tex;
    }

    return {
      leftTex: cropHalf(0),
      rightTex: cropHalf(512)
    };
  }

  /* 3D Kraft Cargo Box Front Sticker Texture (visible inside 3D cavity during door swing) */
  function create3DCargoCrateTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 160;
    const ctx = c.getContext("2d");

    ctx.fillStyle = "#E4BE8B";
    ctx.fillRect(0, 0, 256, 160);

    // Corrugated cardboard subtle lines
    ctx.fillStyle = "rgba(120, 78, 32, 0.08)";
    for (let x = 0; x < 256; x += 8) {
      ctx.fillRect(x, 0, 3, 160);
    }

    // Packing tape top strip
    ctx.fillStyle = "#C29256";
    ctx.fillRect(88, 0, 80, 26);

    // White shipping manifest sticker
    ctx.fillStyle = "#FFFDF9";
    ctx.fillRect(22, 36, 212, 96);
    ctx.strokeStyle = "#1E293B";
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 36, 212, 96);

    // Barcode stripes on sticker
    ctx.fillStyle = "#1E293B";
    for (let bx = 36; bx < 118; bx += 7) {
      ctx.fillRect(bx, 50, bx % 2 === 0 ? 4 : 2, 18);
    }
    ctx.fillStyle = "#DC2626";
    ctx.fillRect(166, 50, 54, 16);

    ctx.fillStyle = "#334155";
    ctx.fillRect(36, 82, 168, 12);
    ctx.fillRect(36, 102, 120, 10);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createSoftShadowTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
    g.addColorStop(0, "rgba(4, 12, 42, 0.54)");
    g.addColorStop(0.55, "rgba(4, 12, 42, 0.24)");
    g.addColorStop(1, "rgba(4, 12, 42, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function boxIconSvg() {
    return `<svg class="pkg-cube-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`;
  }

  function renderPackagesGridHtml(packages, colorHex) {
    return `
      <div class="cargo-pkgs-grid" style="--pkg-accent:${escapeHtml(colorHex)}">
        ${(packages || [])
          .map(
            (pkg) => `
          <div class="cargo-pkg-card">
            <span class="pkg-tape-strip" aria-hidden="true"></span>
            <div class="pkg-manifest-top">
              <span class="pkg-serial">
                ${boxIconSvg()}
                <span>${escapeHtml(pkg.code)}</span>
                <span class="pkg-mini-barcode" aria-hidden="true"></span>
              </span>
              <span class="pkg-tier-stamp">${escapeHtml(pkg.tag)}</span>
            </div>
            <div class="pkg-skill-name">${escapeHtml(pkg.name)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderInteriorHtml(containerData, idx, total) {
    return `
      <div class="p3d-card-head">
        <div class="p3d-head-copy">
          <div class="p3d-eyebrow" style="color:${escapeHtml(containerData.accent || "#93C5FD")}">
            ${escapeHtml(containerData.code)}
          </div>
          <h3 class="p3d-heading">${escapeHtml(containerData.heading)}</h3>
          <p class="p3d-subtitle">${escapeHtml(containerData.subtitle)}</p>
        </div>
        <div class="p3d-head-actions">
          <button type="button" class="p3d-step-nav-btn" id="p3d-prev-btn" title="Previous container" aria-label="Previous container">‹</button>
          <span class="p3d-counter-pill">0${idx + 1} / 0${total}</span>
          <button type="button" class="p3d-step-nav-btn" id="p3d-next-btn" title="Next container" aria-label="Next container">›</button>
          <button type="button" class="p3d-close-btn" id="p3d-close-btn" title="Lower container" aria-label="Close container">✕</button>
        </div>
      </div>
      <div class="p3d-card-body">
        ${renderPackagesGridHtml(containerData.packages, containerData.color)}
      </div>
    `;
  }

  function renderAllOverviewHtml(yardData) {
    return `
      <div class="port3d-all-inner">
        ${yardData.containers
          .map(
            (c) => `
          <article class="port3d-all-col" style="--col-accent:${escapeHtml(c.color)}">
            <div class="port3d-all-col-head">
              <div class="p3d-eyebrow" style="color:${escapeHtml(c.accent || "#93C5FD")}">${escapeHtml(c.code)}</div>
              <h3 class="p3d-heading">${escapeHtml(c.heading)}</h3>
              <p class="p3d-subtitle">${escapeHtml(c.subtitle)}</p>
            </div>
            ${renderPackagesGridHtml(c.packages, c.color)}
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function initSkillsPort3D() {
    const mount = document.getElementById("skills-grid");
    if (!mount) return;

    const lang = getLang();
    const yard = getYardData(lang);
    if (!yard || !yard.containers || !yard.containers.length) return;

    if (portInstance && portInstance.mount === mount && document.getElementById("port3d-stage")) {
      portInstance.updateLanguage(lang);
      return;
    }

    mount.innerHTML = `
      <div class="port3d-stage" id="port3d-stage">
        <!-- Top Minimal Port Navbar (Only the 3 Core Containers + View All Toggle) -->
        <div class="port3d-topbar">
          <span class="port3d-brand" id="port3d-brand">${escapeHtml(yard.brand)}</span>
          <nav class="port3d-nav" id="port3d-nav" aria-label="3 Skill Containers">
            ${yard.containers
              .map(
                (c, i) => `
              <button type="button" class="port3d-nav-btn" data-cidx="${i}">
                <span class="port3d-nav-dot" style="background:${escapeHtml(c.color)}"></span>
                <span class="port3d-nav-text">${escapeHtml(navText(c))}</span>
              </button>
            `
              )
              .join("")}
          </nav>
          <button type="button" class="port3d-talk-btn" id="port3d-viewall-btn">
            ${escapeHtml(yard.viewAllLabel)}
          </button>
        </div>

        <!-- Giant Background Display Word -->
        <div class="port3d-giant-type" id="port3d-giant-type" aria-hidden="true">${escapeHtml(yard.watermark)}</div>

        <!-- Three.js WebGL Scene -->
        <canvas class="port3d-canvas" id="port3d-canvas"></canvas>

        <!-- Synchronized Dark Interior Cargo Manifest Overlay -->
        <div class="port3d-interior-card" id="port3d-interior-card" hidden></div>

        <!-- Optional "View All 3 Containers" Side-by-Side Cargo Manifest Drawer -->
        <div class="port3d-all-drawer" id="port3d-all-drawer" hidden></div>

        <!-- Subtle Bottom Instruction Hint -->
        <div class="port3d-bottom-hint" id="port3d-bottom-hint">${escapeHtml(yard.hintIdle)}</div>
      </div>
    `;

    if (typeof THREE === "undefined" || typeof gsap === "undefined") {
      return;
    }

    const stage = document.getElementById("port3d-stage");
    const canvas = document.getElementById("port3d-canvas");
    const interiorCard = document.getElementById("port3d-interior-card");
    const allDrawer = document.getElementById("port3d-all-drawer");
    const viewAllBtn = document.getElementById("port3d-viewall-btn");
    const bottomHint = document.getElementById("port3d-bottom-hint");

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 80);
    camera.position.set(0, 0.08, 9.5);
    camera.lookAt(0, -0.22, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. Studio Lighting + Contact Shadows
    const hemiLight = new THREE.HemisphereLight(0xe6f0ff, 0x102a7a, 0.96);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.32);
    keyLight.position.set(5.5, 9.5, 8.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0012;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.75);
    rimLight.position.set(-7, 4.5, -4);
    scene.add(rimLight);

    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 12),
      new THREE.ShadowMaterial({ opacity: 0.25 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -3.12;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // 3. 3 Large Hero Containers + Real 3D Cargo Packages Inside Each Cavity
    const CW = 2.86;
    const CH = 1.48;
    const CD = 1.44;
    const WT = 0.06;

    const HOIST_POS = { x: 0, y: 0.24, z: 4.32 };
    const HOIST_SCALE = { x: 1.08, y: 1.16, z: 1.04 };
    const RAIL_Y = 1.42;
    const RAIL_Z = 4.32;

    const HOME_SLOTS = [
      // Container 01 (Left — Crimson Red)
      { pos: [-3.28, -2.26, 0.22], rot: [0.015, 0.17, 0.024] },
      // Container 02 (Center — Cobalt Blue, slightly forward)
      { pos: [0.0, -2.3, 0.56], rot: [0.01, -0.04, -0.014] },
      // Container 03 (Right — Amber Gold)
      { pos: [3.28, -2.26, 0.22], rot: [0.015, -0.17, -0.024] }
    ];

    const bumpSide = createCorrugatedBumpTexture(18);
    const bumpEnd = createCorrugatedBumpTexture(9);
    const darkBackSideMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      roughness: 0.92,
      metalness: 0.05,
      side: THREE.BackSide
    });
    const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });
    const silverMetalMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.22,
      metalness: 0.8
    });
    const castingMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.42,
      metalness: 0.45
    });
    const kraftSideMat = new THREE.MeshStandardMaterial({
      color: 0xd9b079,
      roughness: 0.78,
      metalness: 0.04
    });
    const kraftFrontMat = new THREE.MeshStandardMaterial({
      map: create3DCargoCrateTexture(),
      roughness: 0.72,
      metalness: 0.04
    });
    const palletMat = new THREE.MeshStandardMaterial({
      color: 0x8b5a2b,
      roughness: 0.85,
      metalness: 0.05
    });
    const blobShadowTex = createSoftShadowTexture();

    const containers = [];
    const pickableMeshes = [];

    yard.containers.forEach((cData, idx) => {
      const slot = HOME_SLOTS[idx % HOME_SLOTS.length];
      const group = new THREE.Group();
      group.position.set(slot.pos[0], slot.pos[1], slot.pos[2]);
      group.rotation.set(slot.rot[0], slot.rot[1], slot.rot[2]);

      const paintMatSide = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cData.color),
        roughness: 0.42,
        metalness: 0.3,
        bumpMap: bumpSide,
        bumpScale: 0.045
      });
      const paintMatEnd = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cData.color),
        roughness: 0.42,
        metalness: 0.3,
        bumpMap: bumpEnd,
        bumpScale: 0.04
      });
      const paintFlatMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(cData.color),
        roughness: 0.44,
        metalness: 0.28
      });

      function addPart(mesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData.containerIdx = idx;
        pickableMeshes.push(mesh);
        group.add(mesh);
        return mesh;
      }

      // 5 Hollow Outer Walls
      const topWall = new THREE.Mesh(new THREE.BoxGeometry(CW, WT, CD), paintMatSide);
      topWall.position.set(0, CH / 2 - WT / 2, 0);
      addPart(topWall);

      const bottomWall = new THREE.Mesh(new THREE.BoxGeometry(CW, WT, CD), paintFlatMat);
      bottomWall.position.set(0, -CH / 2 + WT / 2, 0);
      addPart(bottomWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(WT, CH - WT * 2, CD), paintMatEnd);
      leftWall.position.set(-CW / 2 + WT / 2, 0, 0);
      addPart(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(WT, CH - WT * 2, CD), paintMatEnd);
      rightWall.position.set(CW / 2 - WT / 2, 0, 0);
      addPart(rightWall);

      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(CW - WT * 2, CH - WT * 2, WT),
        paintMatSide
      );
      backWall.position.set(0, 0, -CD / 2 + WT / 2);
      addPart(backWall);

      // Dark Matte Interior Cavity Liner
      const linerMats = [
        darkBackSideMat,
        darkBackSideMat,
        darkBackSideMat,
        darkBackSideMat,
        invisibleMat,
        darkBackSideMat
      ];
      const cavityLiner = new THREE.Mesh(
        new THREE.BoxGeometry(CW - WT * 1.9, CH - WT * 1.9, CD - WT * 1.4),
        linerMats
      );
      cavityLiner.position.set(0, 0, WT * 0.2);
      group.add(cavityLiner);

      // Physical 3D Cargo Packages ("Kiện hàng") stacked inside the cavity (matches item count!)
      const pkgCount = (cData.packages && cData.packages.length) || 4;
      const pallet = new THREE.Mesh(new THREE.BoxGeometry(CW * 0.82, 0.06, CD * 0.68), palletMat);
      pallet.position.set(0, -CH / 2 + WT + 0.03, -0.05);
      group.add(pallet);

      const crateMats = [
        kraftSideMat,
        kraftSideMat,
        kraftSideMat,
        kraftSideMat,
        kraftFrontMat,
        kraftSideMat
      ];
      for (let p = 0; p < pkgCount; p++) {
        const col = p % 2;
        const row = Math.floor(p / 2);
        const boxW = CW * 0.37;
        const boxH = CH * 0.34;
        const boxD = CD * 0.56;
        const crate = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxH, boxD), crateMats);
        crate.position.set(
          (col === 0 ? -1 : 1) * (boxW * 0.54),
          -CH / 2 + WT + 0.08 + boxH * 0.5 + row * (boxH + 0.04),
          -0.04
        );
        group.add(crate);
      }

      // 8 Industrial Corner Castings
      const cs = 0.12;
      [-1, 1].forEach((sx) => {
        [-1, 1].forEach((sy) => {
          [-1, 1].forEach((sz) => {
            const corner = new THREE.Mesh(new THREE.BoxGeometry(cs, cs, cs), castingMat);
            corner.position.set(
              sx * (CW / 2 - cs / 2 + 0.006),
              sy * (CH / 2 - cs / 2 + 0.006),
              sz * (CD / 2 - cs / 2 + 0.006)
            );
            corner.userData.containerIdx = idx;
            pickableMeshes.push(corner);
            group.add(corner);
          });
        });
      });

      // Split Front Doors with Silver Locking Rods
      const { leftTex, rightTex } = createSplitDoorTextures(
        cData.color,
        cData.doorLines,
        idx,
        pkgCount,
        yard.pkgUnit
      );
      const doorW = CW / 2 - 0.012;
      const doorH = CH - 0.04;
      const doorT = 0.05;

      const leftFrontMat = new THREE.MeshStandardMaterial({
        map: leftTex,
        roughness: 0.4,
        metalness: 0.24,
        bumpMap: bumpEnd,
        bumpScale: 0.018
      });
      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(-CW / 2 + 0.01, 0, CD / 2 - doorT / 2);
      const leftDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, doorT), [
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        leftFrontMat,
        paintMatEnd
      ]);
      leftDoorMesh.position.set(doorW / 2, 0, 0);
      leftDoorMesh.castShadow = true;
      leftDoorMesh.receiveShadow = true;
      leftDoorMesh.userData.containerIdx = idx;
      pickableMeshes.push(leftDoorMesh);
      leftDoorPivot.add(leftDoorMesh);

      [doorW * 0.62, doorW * 0.86].forEach((bx) => {
        const bar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, doorH * 0.94, 10),
          silverMetalMat
        );
        bar.position.set(bx, 0, doorT / 2 + 0.016);
        bar.userData.containerIdx = idx;
        pickableMeshes.push(bar);
        leftDoorPivot.add(bar);
      });
      group.add(leftDoorPivot);

      const rightFrontMat = new THREE.MeshStandardMaterial({
        map: rightTex,
        roughness: 0.4,
        metalness: 0.24,
        bumpMap: bumpEnd,
        bumpScale: 0.018
      });
      const rightDoorPivot = new THREE.Group();
      rightDoorPivot.position.set(CW / 2 - 0.01, 0, CD / 2 - doorT / 2);
      const rightDoorMesh = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, doorT), [
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        rightFrontMat,
        paintMatEnd
      ]);
      rightDoorMesh.position.set(-doorW / 2, 0, 0);
      rightDoorMesh.castShadow = true;
      rightDoorMesh.receiveShadow = true;
      rightDoorMesh.userData.containerIdx = idx;
      pickableMeshes.push(rightDoorMesh);
      rightDoorPivot.add(rightDoorMesh);

      [-doorW * 0.62, -doorW * 0.86].forEach((bx) => {
        const bar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.016, 0.016, doorH * 0.94, 10),
          silverMetalMat
        );
        bar.position.set(bx, 0, doorT / 2 + 0.016);
        bar.userData.containerIdx = idx;
        pickableMeshes.push(bar);
        rightDoorPivot.add(bar);
      });
      group.add(rightDoorPivot);

      const blob = new THREE.Mesh(
        new THREE.PlaneGeometry(CW * 1.3, CD * 1.5),
        new THREE.MeshBasicMaterial({
          map: blobShadowTex,
          transparent: true,
          depthWrite: false
        })
      );
      blob.rotation.x = -Math.PI / 2;
      blob.position.set(slot.pos[0], -3.1, slot.pos[2]);
      scene.add(blob);

      scene.add(group);
      containers.push({
        idx,
        group,
        leftDoorPivot,
        rightDoorPivot,
        leftFrontMat,
        rightFrontMat,
        homePos: { x: slot.pos[0], y: slot.pos[1], z: slot.pos[2] },
        homeRot: { x: slot.rot[0], y: slot.rot[1], z: slot.rot[2] }
      });
    });

    // 4. Overhead White Gantry Crane
    const whiteCraneMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.28,
      metalness: 0.18
    });
    const darkRollerMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.5,
      metalness: 0.5
    });
    const cableMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.35,
      metalness: 0.72
    });

    const railBeam = new THREE.Mesh(new THREE.BoxGeometry(26, 0.085, 0.18), whiteCraneMat);
    railBeam.position.set(0, RAIL_Y, RAIL_Z);
    scene.add(railBeam);

    const trolleyGroup = new THREE.Group();
    trolleyGroup.position.set(0, RAIL_Y - 0.01, RAIL_Z);
    const trolleyBody = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.26), whiteCraneMat);
    trolleyGroup.add(trolleyBody);
    [-0.12, 0.12].forEach((wx) => {
      const wheel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.28, 16),
        darkRollerMat
      );
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0, 0);
      trolleyGroup.add(wheel);
    });
    scene.add(trolleyGroup);

    const clawGroup = new THREE.Group();
    const spreaderW = CW + 0.08;
    const spreaderD = CD * 0.72;
    const mainBar = new THREE.Mesh(new THREE.BoxGeometry(spreaderW, 0.075, 0.12), whiteCraneMat);
    clawGroup.add(mainBar);

    [-1, 1].forEach((sx) => {
      const sideArm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.07, spreaderD), whiteCraneMat);
      sideArm.position.set(sx * (spreaderW / 2 - 0.035), -0.02, 0);
      clawGroup.add(sideArm);

      [-1, 1].forEach((sz) => {
        const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.16, 0.09), whiteCraneMat);
        clamp.position.set(
          sx * (spreaderW / 2 - 0.035),
          -0.1,
          sz * (spreaderD / 2 - 0.04)
        );
        clawGroup.add(clamp);
      });
    });
    scene.add(clawGroup);

    const cables = [-0.2, 0.2].map(() => {
      const geo = new THREE.CylinderGeometry(0.014, 0.014, 1, 8);
      const mesh = new THREE.Mesh(geo, cableMat);
      scene.add(mesh);
      return mesh;
    });

    const craneState = {
      trolleyX: 0,
      clawX: 0,
      clawY: RAIL_Y - 0.42,
      clawZ: RAIL_Z,
      prevClawX: 0,
      swayZ: 0
    };

    function syncCraneVisuals() {
      trolleyGroup.position.x = craneState.trolleyX;
      clawGroup.position.set(craneState.clawX, craneState.clawY, craneState.clawZ);

      const vx = craneState.clawX - craneState.prevClawX;
      craneState.prevClawX = craneState.clawX;
      const targetSway = Math.max(-0.14, Math.min(0.14, -vx * 1.45));
      craneState.swayZ += (targetSway - craneState.swayZ) * 0.22;
      clawGroup.rotation.z = craneState.swayZ;

      [-0.18, 0.18].forEach((offsetX, i) => {
        const pTop = new THREE.Vector3(craneState.trolleyX + offsetX, RAIL_Y - 0.08, RAIL_Z);
        const pBot = new THREE.Vector3(
          craneState.clawX + offsetX * 2.3,
          craneState.clawY + 0.04,
          craneState.clawZ
        );
        const diff = new THREE.Vector3().subVectors(pBot, pTop);
        const len = Math.max(0.05, diff.length());
        const mid = new THREE.Vector3().addVectors(pTop, pBot).multiplyScalar(0.5);
        cables[i].position.copy(mid);
        cables[i].scale.set(1, len, 1);
        cables[i].quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), diff.normalize());
      });
    }

    // 5. Sizing & Projecting 3D Cavity -> Crisp 2D Cargo Manifest Bounds
    let stageW = 1140;
    let stageH = 660;
    let isAllViewOpen = false;

    function updateSize() {
      if (!stage) return;
      stageW = stage.clientWidth || 960;
      stageH = stage.clientHeight || 640;
      const aspect = stageW / Math.max(1, stageH);
      camera.aspect = aspect;

      if (aspect < 1.3) {
        const zoomOut = Math.min(1.58, 1.3 / Math.max(0.58, aspect));
        camera.position.z = 9.5 * zoomOut;
      } else {
        camera.position.z = 9.5;
      }
      camera.lookAt(0, -0.22, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      renderer.setSize(stageW, stageH, false);
      positionInteriorCard();
    }

    function positionInteriorCard() {
      if (!interiorCard || interiorCard.hidden) return;
      const halfW = (CW * HOIST_SCALE.x) / 2 - 0.08;
      const halfH = (CH * HOIST_SCALE.y) / 2 - 0.07;
      const frontZ = HOIST_POS.z + (CD * HOIST_SCALE.z) / 2;
      const tl = new THREE.Vector3(-halfW, HOIST_POS.y + halfH, frontZ).project(camera);
      const br = new THREE.Vector3(halfW, HOIST_POS.y - halfH, frontZ).project(camera);

      const x1 = ((tl.x + 1) * 0.5) * stageW;
      const y1 = ((-tl.y + 1) * 0.5) * stageH;
      const x2 = ((br.x + 1) * 0.5) * stageW;
      const y2 = ((-br.y + 1) * 0.5) * stageH;

      let cardW = Math.max(300, x2 - x1);
      let cardH = Math.max(225, y2 - y1);
      if (stageW < 640) {
        cardW = Math.min(stageW - 24, Math.max(cardW, stageW - 32));
        interiorCard.style.width = cardW.toFixed(1) + "px";
        interiorCard.style.height = "auto";
        interiorCard.style.minHeight = cardH.toFixed(1) + "px";
        interiorCard.style.left = ((stageW - cardW) * 0.5).toFixed(1) + "px";
        /* Giữ trọn thẻ trong khung, không để đáy thẻ bị cắt trên điện thoại */
        const fitTop = stageH - interiorCard.offsetHeight - 22;
        interiorCard.style.top = Math.max(76, Math.min(y1, fitTop)).toFixed(1) + "px";
        return;
      }

      const centerX = (x1 + x2) * 0.5;
      const centerY = (y1 + y2) * 0.5;
      interiorCard.style.width = cardW.toFixed(1) + "px";
      interiorCard.style.height = cardH.toFixed(1) + "px";
      interiorCard.style.minHeight = "0px";
      interiorCard.style.left = (centerX - cardW * 0.5).toFixed(1) + "px";
      interiorCard.style.top = Math.max(60, centerY - cardH * 0.5).toFixed(1) + "px";
    }

    // 6. Interactive GSAP Crane & Door Choreography
    let activeIdx = -1;
    let hoveredIdx = -1;
    let isAnimating = false;
    let queuedAction = null;
    const pointerNDC = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();

    function syncNavHighlight() {
      const yData = getYardData(getLang());
      stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
        btn.classList.toggle(
          "active",
          !isAllViewOpen && Number(btn.dataset.cidx) === activeIdx
        );
      });
      if (viewAllBtn && yData) {
        viewAllBtn.textContent = isAllViewOpen ? yData.craneViewLabel : yData.viewAllLabel;
        viewAllBtn.classList.toggle("active", isAllViewOpen);
      }
      if (bottomHint && yData) {
        bottomHint.hidden = isAllViewOpen;
        bottomHint.textContent = activeIdx >= 0 ? yData.closeHint : yData.hintIdle;
      }
    }

    function populateInteriorCard(idx) {
      const yData = getYardData(getLang());
      if (!yData || !yData.containers[idx]) return;
      interiorCard.innerHTML = renderInteriorHtml(
        yData.containers[idx],
        idx,
        yData.containers.length
      );
      const closeBtn = document.getElementById("p3d-close-btn");
      const prevBtn = document.getElementById("p3d-prev-btn");
      const nextBtn = document.getElementById("p3d-next-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          closeOpenContainer();
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const n = yData.containers.length;
          selectContainer((idx - 1 + n) % n);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const n = yData.containers.length;
          selectContainer((idx + 1) % n);
        });
      }
      positionInteriorCard();
    }

    function setAllView(open) {
      isAllViewOpen = open;
      const yData = getYardData(getLang());
      if (allDrawer && yData) {
        if (open) {
          allDrawer.innerHTML = renderAllOverviewHtml(yData);
          allDrawer.hidden = false;
          gsap.fromTo(
            allDrawer,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
          );
        } else {
          allDrawer.hidden = true;
        }
      }
      syncNavHighlight();
    }

    function appendPutBackSteps(tl, cObj) {
      tl.to(
        interiorCard,
        {
          opacity: 0,
          y: 8,
          duration: 0.16,
          ease: "power2.in",
          onComplete: () => {
            interiorCard.hidden = true;
          }
        },
        0
      );
      tl.to(
        [cObj.leftDoorPivot.rotation, cObj.rightDoorPivot.rotation],
        {
          y: 0,
          duration: 0.36,
          ease: "power2.inOut"
        },
        0.08
      );
      tl.to(
        cObj.group.position,
        {
          x: cObj.homePos.x,
          y: cObj.homePos.y,
          z: cObj.homePos.z,
          duration: 0.6,
          ease: "power3.inOut"
        },
        0.36
      );
      tl.to(
        cObj.group.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.6,
          ease: "power3.inOut"
        },
        0.36
      );
      tl.to(
        clawGroup.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.6,
          ease: "power3.inOut"
        },
        0.36
      );
      tl.to(
        cObj.group.rotation,
        {
          x: cObj.homeRot.x,
          y: cObj.homeRot.y,
          z: cObj.homeRot.z,
          duration: 0.6,
          ease: "power3.inOut"
        },
        0.36
      );
      tl.to(
        craneState,
        {
          trolleyX: cObj.homePos.x,
          clawX: cObj.homePos.x,
          clawY: cObj.homePos.y + CH / 2 + 0.1,
          clawZ: cObj.homePos.z,
          duration: 0.6,
          ease: "power3.inOut"
        },
        0.36
      );
      tl.to(
        craneState,
        {
          clawY: RAIL_Y - 0.42,
          clawZ: RAIL_Z,
          duration: 0.26,
          ease: "power2.out"
        },
        0.96
      );
    }

    function selectContainer(targetIdx) {
      if (isAllViewOpen) {
        setAllView(false);
      }
      if (targetIdx < 0 || targetIdx >= containers.length) return;
      if (isAnimating) {
        queuedAction = { type: "select", idx: targetIdx };
        return;
      }
      if (activeIdx === targetIdx) {
        closeOpenContainer();
        return;
      }

      isAnimating = true;
      hoveredIdx = -1;
      stage.style.cursor = "default";

      const prevIdx = activeIdx;
      activeIdx = targetIdx;
      syncNavHighlight();

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
          if (queuedAction) {
            const next = queuedAction;
            queuedAction = null;
            if (next.type === "close") closeOpenContainer();
            else selectContainer(next.idx);
          }
        }
      });

      let tCursor = 0;
      if (prevIdx >= 0) {
        appendPutBackSteps(tl, containers[prevIdx]);
        tCursor = 1.18;
      }

      const target = containers[targetIdx];
      const grabY = target.homePos.y + CH / 2 + 0.1;
      gsap.killTweensOf(target.group.position);

      // Step B: Travel & Grab
      tl.to(
        craneState,
        {
          trolleyX: target.homePos.x,
          clawX: target.homePos.x,
          clawY: RAIL_Y - 0.35,
          clawZ: target.homePos.z,
          duration: 0.44,
          ease: "power2.inOut"
        },
        tCursor
      );
      tCursor += 0.42;

      tl.to(
        craneState,
        {
          clawY: grabY,
          duration: 0.3,
          ease: "power2.in"
        },
        tCursor
      );
      tCursor += 0.3;

      tl.to(
        craneState,
        {
          clawY: grabY - 0.05,
          duration: 0.07,
          yoyo: true,
          repeat: 1,
          ease: "power1.inOut"
        },
        tCursor
      );
      tl.to(
        target.group.position,
        {
          y: target.homePos.y - 0.04,
          duration: 0.07,
          yoyo: true,
          repeat: 1,
          ease: "power1.inOut"
        },
        tCursor
      );
      tCursor += 0.14;

      // Step C: Hoist to Hero Center
      tl.to(
        craneState,
        {
          trolleyX: HOIST_POS.x,
          clawX: HOIST_POS.x,
          clawY: HOIST_POS.y + (CH * HOIST_SCALE.y) / 2 + 0.09,
          clawZ: HOIST_POS.z,
          duration: 0.72,
          ease: "power3.out"
        },
        tCursor
      );
      tl.to(
        target.group.position,
        {
          x: HOIST_POS.x,
          y: HOIST_POS.y,
          z: HOIST_POS.z,
          duration: 0.72,
          ease: "power3.out"
        },
        tCursor
      );
      tl.to(
        target.group.scale,
        {
          x: HOIST_SCALE.x,
          y: HOIST_SCALE.y,
          z: HOIST_SCALE.z,
          duration: 0.72,
          ease: "power3.out"
        },
        tCursor
      );
      tl.to(
        clawGroup.scale,
        {
          x: HOIST_SCALE.x,
          y: 1,
          z: HOIST_SCALE.z,
          duration: 0.72,
          ease: "power3.out"
        },
        tCursor
      );
      tl.to(
        target.group.rotation,
        {
          x: 0,
          y: 0,
          z: 0,
          duration: 0.72,
          ease: "power3.out"
        },
        tCursor
      );
      tCursor += 0.6;

      // Step D: Swing Doors Open 115deg (revealing 3D crates inside!)
      tl.to(
        target.leftDoorPivot.rotation,
        {
          y: -2.02,
          duration: 0.56,
          ease: "back.out(1.35)"
        },
        tCursor
      );
      tl.to(
        target.rightDoorPivot.rotation,
        {
          y: 2.02,
          duration: 0.56,
          ease: "back.out(1.35)"
        },
        tCursor
      );

      // Step E: Reveal Tactile Cargo Packages UI + Stagger Each Crate
      tl.call(
        () => {
          populateInteriorCard(targetIdx);
          interiorCard.hidden = false;
          gsap.set(interiorCard, { opacity: 0, y: 10 });
          positionInteriorCard();
          const pkgCards = interiorCard.querySelectorAll(".cargo-pkg-card");
          gsap.fromTo(
            pkgCards,
            { opacity: 0, y: 10, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.28,
              stagger: 0.05,
              ease: "back.out(1.4)"
            }
          );
        },
        null,
        tCursor + 0.22
      );
      tl.to(
        interiorCard,
        {
          opacity: 1,
          y: 0,
          duration: 0.28,
          ease: "power2.out"
        },
        tCursor + 0.22
      );
    }

    function closeOpenContainer() {
      if (activeIdx < 0) return;
      if (isAnimating) {
        queuedAction = { type: "close" };
        return;
      }
      isAnimating = true;
      const cObj = containers[activeIdx];
      activeIdx = -1;
      syncNavHighlight();

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
          if (queuedAction) {
            const next = queuedAction;
            queuedAction = null;
            if (next.type === "select") selectContainer(next.idx);
          }
        }
      });
      appendPutBackSteps(tl, cObj);
    }

    // 7. Pointer Raycasting & Controls
    canvas.addEventListener("pointermove", (e) => {
      if (isAllViewOpen) return;
      const rect = canvas.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

      if (isAnimating) return;

      if (activeIdx < 0) {
        const driftX = pointerNDC.x * 2.6;
        gsap.to(craneState, {
          trolleyX: driftX,
          clawX: driftX,
          duration: 0.65,
          ease: "power2.out",
          overwrite: "auto"
        });
      }

      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      const hitIdx =
        hits.length > 0 && typeof hits[0].object.userData.containerIdx === "number"
          ? hits[0].object.userData.containerIdx
          : -1;

      if (hitIdx !== hoveredIdx) {
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const prevC = containers[hoveredIdx];
          gsap.to(prevC.group.position, {
            y: prevC.homePos.y,
            duration: 0.24,
            ease: "power2.out"
          });
        }
        hoveredIdx = hitIdx;
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const nextC = containers[hoveredIdx];
          gsap.to(nextC.group.position, {
            y: nextC.homePos.y + 0.12,
            duration: 0.24,
            ease: "power2.out"
          });
          canvas.style.cursor = "pointer";
        } else {
          canvas.style.cursor = activeIdx >= 0 ? "pointer" : "default";
        }
      }
    });

    canvas.addEventListener("pointerleave", () => {
      if (!isAnimating && hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
        const prevC = containers[hoveredIdx];
        gsap.to(prevC.group.position, {
          y: prevC.homePos.y,
          duration: 0.24,
          ease: "power2.out"
        });
      }
      hoveredIdx = -1;
      canvas.style.cursor = "default";
    });

    canvas.addEventListener("click", (e) => {
      if (isAllViewOpen) return;
      const rect = canvas.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      const hitIdx =
        hits.length > 0 && typeof hits[0].object.userData.containerIdx === "number"
          ? hits[0].object.userData.containerIdx
          : -1;

      if (hitIdx >= 0) {
        if (hitIdx !== activeIdx) selectContainer(hitIdx);
      } else if (activeIdx >= 0) {
        closeOpenContainer();
      }
    });

    stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectContainer(Number(btn.dataset.cidx));
      });
    });

    if (viewAllBtn) {
      viewAllBtn.addEventListener("click", () => {
        setAllView(!isAllViewOpen);
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const lb = document.getElementById("lightbox-backdrop");
        const cmd = document.getElementById("cmd-backdrop");
        if ((lb && !lb.hidden) || (cmd && !cmd.hidden)) return;
        if (isAllViewOpen) setAllView(false);
        else if (activeIdx >= 0) closeOpenContainer();
      }
    });

    window.addEventListener("resize", updateSize);
    updateSize();
    syncCraneVisuals();

    let isVisible = true;
    let demoTriggered = false;

    if ("IntersectionObserver" in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (entry.isIntersecting && !demoTriggered) {
              demoTriggered = true;
              setTimeout(() => {
                if (activeIdx < 0 && !isAnimating && !isAllViewOpen) {
                  selectContainer(0);
                }
              }, 350);
            }
          });
        },
        { threshold: 0.18 }
      );
      visObs.observe(stage);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!isVisible && !isAnimating) return;
      syncCraneVisuals();
      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);

    portInstance = {
      mount,
      selectContainer,
      closeOpenContainer,
      updateLanguage(newLang) {
        const y = getYardData(newLang);
        if (!y) return;
        const brandEl = document.getElementById("port3d-brand");
        const giantEl = document.getElementById("port3d-giant-type");
        if (brandEl) brandEl.textContent = y.brand;
        if (giantEl) giantEl.textContent = y.watermark;

        stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
          const idx = Number(btn.dataset.cidx);
          const txt = btn.querySelector(".port3d-nav-text");
          if (txt && y.containers[idx]) {
            txt.textContent = navText(y.containers[idx]);
          }
        });

        // Repaint 3D container front doors in the selected language!
        containers.forEach((cObj, idx) => {
          const cData = y.containers[idx];
          if (!cData) return;
          const pkgCount = (cData.packages && cData.packages.length) || 4;
          const { leftTex, rightTex } = createSplitDoorTextures(
            cData.color,
            cData.doorLines,
            idx,
            pkgCount,
            y.pkgUnit
          );
          if (cObj.leftFrontMat.map) cObj.leftFrontMat.map.dispose();
          if (cObj.rightFrontMat.map) cObj.rightFrontMat.map.dispose();
          cObj.leftFrontMat.map = leftTex;
          cObj.rightFrontMat.map = rightTex;
          cObj.leftFrontMat.needsUpdate = true;
          cObj.rightFrontMat.needsUpdate = true;
        });

        syncNavHighlight();
        if (activeIdx >= 0) {
          populateInteriorCard(activeIdx);
        }
        if (isAllViewOpen && allDrawer) {
          allDrawer.innerHTML = renderAllOverviewHtml(y);
        }
      }
    };
  }

  window.initSkillsPort3D = initSkillsPort3D;
})();
