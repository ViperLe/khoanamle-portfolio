/**
 * ============================================================================
 * 3D SHIPPING CONTAINER PORT & OVERHEAD GANTRY CRANE (Three.js + GSAP)
 * Built for Le Khoa Nam's Skills & Quantitative Toolkit Showcase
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
  function createSplitDoorTextures(hexColor, lines, indexNum) {
    const full = document.createElement("canvas");
    full.width = 1024;
    full.height = 540;
    const ctx = full.getContext("2d");

    // Base container color
    ctx.fillStyle = hexColor;
    ctx.fillRect(0, 0, full.width, full.height);

    // Corrugated vertical rib shading
    const ribs = 22;
    const step = full.width / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * step;
      ctx.fillStyle = "rgba(255, 255, 255, 0.11)";
      ctx.fillRect(x + step * 0.12, 18, step * 0.34, full.height - 36);
      ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(x + step * 0.56, 18, step * 0.28, full.height - 36);
    }

    // Outer steel frame border + center door gasket seam
    ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
    ctx.lineWidth = 18;
    ctx.strokeRect(9, 9, full.width - 18, full.height - 18);

    ctx.fillStyle = "rgba(10, 14, 24, 0.55)";
    ctx.fillRect(full.width / 2 - 4, 0, 8, full.height);

    // ISO Container serial markings (top-right)
    const isLightPaint = hexColor.toUpperCase() === "#EAB308" || hexColor.toUpperCase() === "#9CA3AF";
    const textMain = isLightPaint ? "#FFFFFF" : "#FFFFFF";
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.32)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.textAlign = "right";
    ctx.fillText("LKNU 260" + (indexNum + 1) + "0 · 40HC", full.width - 48, 66);

    // Bold uppercase container label (top-left, stacked 2 lines like reference)
    ctx.fillStyle = textMain;
    ctx.textAlign = "left";
    ctx.font = "800 104px 'Space Grotesk', 'Inter', sans-serif";
    const l1 = (lines && lines[0]) || "";
    const l2 = (lines && lines[1]) || "";
    ctx.fillText(l1, 54, 168);
    if (l2) {
      ctx.fillText(l2, 54, 272);
    }

    // Bottom corner index badge
    ctx.font = "700 26px 'JetBrains Mono', monospace";
    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    ctx.fillText("0" + (indexNum + 1), 56, full.height - 44);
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

  /* Soft radial blob shadow texture for ground contact */
  function createSoftShadowTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
    g.addColorStop(0, "rgba(4, 12, 42, 0.52)");
    g.addColorStop(0.55, "rgba(4, 12, 42, 0.22)");
    g.addColorStop(1, "rgba(4, 12, 42, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function renderInteriorHtml(containerData, yardData) {
    let bodyHtml = "";
    if (containerData.layout === "cards") {
      const cols = containerData.items.length === 3 ? "cols-3" : "cols-2";
      bodyHtml = `
        <div class="p3d-cards-grid ${cols}">
          ${containerData.items
            .map(
              (it) => `
            <div class="p3d-mini-card">
              <div class="p3d-mini-top">
                <span class="p3d-mini-title">${escapeHtml(it.title)}</span>
                <span class="p3d-mini-tag">${escapeHtml(it.meta)}</span>
              </div>
              <p class="p3d-mini-desc">${escapeHtml(it.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (containerData.layout === "steps") {
      bodyHtml = `
        <div class="p3d-steps-grid">
          ${containerData.items
            .map(
              (st) => `
            <div class="p3d-step-item">
              <span class="p3d-step-num">${escapeHtml(st.num)}</span>
              <div>
                <div class="p3d-mini-title">${escapeHtml(st.title)}</div>
                <p class="p3d-mini-desc">${escapeHtml(st.desc)}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else if (containerData.layout === "badges") {
      bodyHtml = `
        <div class="p3d-badges-wrap">
          ${containerData.items
            .map(
              (b) => `
            <span class="p3d-tech-pill">
              <span class="p3d-pill-dot" style="background:${escapeHtml(containerData.color)}"></span>
              ${escapeHtml(b)}
            </span>
          `
            )
            .join("")}
        </div>
      `;
    } else if (containerData.layout === "cta") {
      bodyHtml = `
        <div class="p3d-cta-row">
          <a href="#contact" class="p3d-cta-btn" id="p3d-inner-cta">
            ${escapeHtml(containerData.ctaButton || yardData.ctaLabel)}
          </a>
        </div>
      `;
    }

    return `
      <div class="p3d-card-head">
        <div>
          <div class="p3d-eyebrow" style="color:${escapeHtml(containerData.color)}">${escapeHtml(containerData.code)}</div>
          <h3 class="p3d-heading">${escapeHtml(containerData.heading)}</h3>
          <p class="p3d-subtitle">${escapeHtml(containerData.subtitle)}</p>
        </div>
        <button type="button" class="p3d-close-btn" id="p3d-close-btn" aria-label="Close container">✕</button>
      </div>
      <div class="p3d-card-body">
        ${bodyHtml}
      </div>
    `;
  }

  function initSkillsPort3D() {
    const mount = document.getElementById("skills-grid");
    if (!mount) return;

    const lang = getLang();
    const yard = getYardData(lang);
    if (!yard || !yard.containers || !yard.containers.length) return;

    // If already initialized, just update language UI labels & active card
    if (portInstance && portInstance.mount === mount && document.getElementById("port3d-stage")) {
      portInstance.updateLanguage(lang);
      return;
    }

    // Build Stage DOM
    mount.innerHTML = `
      <div class="port3d-stage" id="port3d-stage">
        <!-- Top Minimal Port Navbar -->
        <div class="port3d-topbar">
          <span class="port3d-brand" id="port3d-brand">${escapeHtml(yard.brand)}</span>
          <nav class="port3d-nav" id="port3d-nav" aria-label="Container Port Sections">
            ${yard.containers
              .map(
                (c, i) => `
              <button type="button" class="port3d-nav-btn" data-cidx="${i}">
                ${escapeHtml(c.navLabel)}
              </button>
            `
              )
              .join("")}
          </nav>
          <a href="#contact" class="port3d-talk-btn" id="port3d-talk-btn">${escapeHtml(yard.ctaLabel)}</a>
        </div>

        <!-- Giant Background Display Word -->
        <div class="port3d-giant-type" id="port3d-giant-type" aria-hidden="true">${escapeHtml(yard.watermark)}</div>

        <!-- Three.js WebGL Scene -->
        <canvas class="port3d-canvas" id="port3d-canvas"></canvas>

        <!-- Synchronized Dark Interior Card Overlay -->
        <div class="port3d-interior-card" id="port3d-interior-card" hidden></div>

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
    const bottomHint = document.getElementById("port3d-bottom-hint");

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(41, 16 / 9, 0.1, 80);
    camera.position.set(0, 0.08, 9.7);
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
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // 2. Studio Lighting + Contact Shadows
    const hemiLight = new THREE.HemisphereLight(0xe0ecff, 0x102a7a, 0.92);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e6, 1.28);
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

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.72);
    rimLight.position.set(-7, 4.5, -4);
    scene.add(rimLight);

    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 12),
      new THREE.ShadowMaterial({ opacity: 0.24 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -3.22;
    shadowFloor.receiveShadow = true;
    scene.add(shadowFloor);

    // 3. Container Constants & 2-Row Staggered Home Slots
    const CW = 2.52;
    const CH = 1.32;
    const CD = 1.3;
    const WT = 0.055;

    const HOIST_POS = { x: 0, y: 0.24, z: 4.55 };
    const HOIST_SCALE = { x: 1.12, y: 1.24, z: 1.06 };
    const RAIL_Y = 1.44;
    const RAIL_Z = 4.55;

    const HOME_SLOTS = [
      // Bottom Row (4 containers, playfully tilted)
      { pos: [-4.02, -2.54, 0.32], rot: [0.02, 0.16, 0.03] },
      { pos: [-1.34, -2.56, 0.52], rot: [0.0, -0.1, -0.02] },
      { pos: [1.34, -2.55, 0.42], rot: [0.02, 0.12, 0.025] },
      { pos: [4.02, -2.54, 0.26], rot: [0.01, -0.17, -0.03] },
      // Upper Row (3 containers resting staggered above)
      { pos: [-2.68, -1.19, 0.1], rot: [0.01, 0.11, -0.024] },
      { pos: [0.02, -1.18, 0.2], rot: [0.02, -0.08, 0.018] },
      { pos: [2.72, -1.19, 0.08], rot: [0.01, -0.13, -0.02] }
    ];

    const bumpSide = createCorrugatedBumpTexture(18);
    const bumpEnd = createCorrugatedBumpTexture(9);
    const darkInteriorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      roughness: 0.92,
      metalness: 0.05
    });
    const darkBackSideMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      roughness: 0.92,
      metalness: 0.05,
      side: THREE.BackSide
    });
    const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });
    const silverMetalMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      roughness: 0.24,
      metalness: 0.78
    });
    const castingMat = new THREE.MeshStandardMaterial({
      color: 0xdbe2ec,
      roughness: 0.45,
      metalness: 0.45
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

      // Dark Matte Interior Cavity Liner (open +Z front)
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

      // 8 Corner Castings
      const cs = 0.11;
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

      // Split High-DPI Front Doors with Hinge Pivots & Silver Locking Bars
      const { leftTex, rightTex } = createSplitDoorTextures(cData.color, cData.doorLines, idx);
      const doorW = CW / 2 - 0.012;
      const doorH = CH - 0.04;
      const doorT = 0.048;

      const leftDoorPivot = new THREE.Group();
      leftDoorPivot.position.set(-CW / 2 + 0.01, 0, CD / 2 - doorT / 2);
      const leftDoorMats = [
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        new THREE.MeshStandardMaterial({
          map: leftTex,
          roughness: 0.4,
          metalness: 0.24,
          bumpMap: bumpEnd,
          bumpScale: 0.018
        }),
        paintMatEnd
      ];
      const leftDoorMesh = new THREE.Mesh(
        new THREE.BoxGeometry(doorW, doorH, doorT),
        leftDoorMats
      );
      leftDoorMesh.position.set(doorW / 2, 0, 0);
      leftDoorMesh.castShadow = true;
      leftDoorMesh.receiveShadow = true;
      leftDoorMesh.userData.containerIdx = idx;
      pickableMeshes.push(leftDoorMesh);
      leftDoorPivot.add(leftDoorMesh);

      // Left door 2 silver locking bars
      [doorW * 0.62, doorW * 0.86].forEach((bx) => {
        const bar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, doorH * 0.94, 10),
          silverMetalMat
        );
        bar.position.set(bx, 0, doorT / 2 + 0.016);
        bar.userData.containerIdx = idx;
        pickableMeshes.push(bar);
        leftDoorPivot.add(bar);
      });
      group.add(leftDoorPivot);

      const rightDoorPivot = new THREE.Group();
      rightDoorPivot.position.set(CW / 2 - 0.01, 0, CD / 2 - doorT / 2);
      const rightDoorMats = [
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        paintFlatMat,
        new THREE.MeshStandardMaterial({
          map: rightTex,
          roughness: 0.4,
          metalness: 0.24,
          bumpMap: bumpEnd,
          bumpScale: 0.018
        }),
        paintMatEnd
      ];
      const rightDoorMesh = new THREE.Mesh(
        new THREE.BoxGeometry(doorW, doorH, doorT),
        rightDoorMats
      );
      rightDoorMesh.position.set(-doorW / 2, 0, 0);
      rightDoorMesh.castShadow = true;
      rightDoorMesh.receiveShadow = true;
      rightDoorMesh.userData.containerIdx = idx;
      pickableMeshes.push(rightDoorMesh);
      rightDoorPivot.add(rightDoorMesh);

      // Right door 2 silver locking bars
      [-doorW * 0.62, -doorW * 0.86].forEach((bx) => {
        const bar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.015, doorH * 0.94, 10),
          silverMetalMat
        );
        bar.position.set(bx, 0, doorT / 2 + 0.016);
        bar.userData.containerIdx = idx;
        pickableMeshes.push(bar);
        rightDoorPivot.add(bar);
      });
      group.add(rightDoorPivot);

      // Soft contact shadow blob on ground under bottom-row containers
      if (idx < 4) {
        const blob = new THREE.Mesh(
          new THREE.PlaneGeometry(CW * 1.28, CD * 1.45),
          new THREE.MeshBasicMaterial({
            map: blobShadowTex,
            transparent: true,
            depthWrite: false
          })
        );
        blob.rotation.x = -Math.PI / 2;
        blob.position.set(slot.pos[0], -3.2, slot.pos[2]);
        scene.add(blob);
      }

      scene.add(group);
      containers.push({
        idx,
        group,
        leftDoorPivot,
        rightDoorPivot,
        homePos: { x: slot.pos[0], y: slot.pos[1], z: slot.pos[2] },
        homeRot: { x: slot.rot[0], y: slot.rot[1], z: slot.rot[2] }
      });
    });

    // 4. Overhead White Gantry Crane (Rail + Sliding Trolley + Cables + Spreader Claw)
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

    // Full-width sleek white rail beam
    const railBeam = new THREE.Mesh(new THREE.BoxGeometry(26, 0.085, 0.18), whiteCraneMat);
    railBeam.position.set(0, RAIL_Y, RAIL_Z);
    scene.add(railBeam);

    // Sliding trolley carriage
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
      wheel.position.set(wx, 0.0, 0);
      trolleyGroup.add(wheel);
    });
    scene.add(trolleyGroup);

    // Spreader claw with 4 corner twist-lock clamps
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

    // 2 Extendable hoist cables linking trolley -> spreader claw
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

      // Pendulum sway proportional to horizontal velocity
      const vx = craneState.clawX - craneState.prevClawX;
      craneState.prevClawX = craneState.clawX;
      const targetSway = Math.max(-0.14, Math.min(0.14, -vx * 1.45));
      craneState.swayZ += (targetSway - craneState.swayZ) * 0.22;
      clawGroup.rotation.z = craneState.swayZ;

      // Stretch & orient twin hoist cables between trolley and claw
      [-0.16, 0.16].forEach((offsetX, i) => {
        const pTop = new THREE.Vector3(craneState.trolleyX + offsetX, RAIL_Y - 0.08, RAIL_Z);
        const pBot = new THREE.Vector3(
          craneState.clawX + offsetX * 2.2,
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

    // 5. Sizing & Projecting 3D Cavity -> Crisp 2D Interior Card Bounds
    let stageW = 1140;
    let stageH = 670;

    function updateSize() {
      if (!stage) return;
      stageW = stage.clientWidth || 960;
      stageH = stage.clientHeight || 640;
      const aspect = stageW / Math.max(1, stageH);
      camera.aspect = aspect;

      // Adapt camera distance smoothly on narrower screens so all 7 containers & swung doors fit!
      if (aspect < 1.32) {
        const zoomOut = Math.min(1.62, 1.32 / Math.max(0.58, aspect));
        camera.position.z = 9.7 * zoomOut;
      } else {
        camera.position.z = 9.7;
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

      let cardW = Math.max(290, x2 - x1);
      let cardH = Math.max(220, y2 - y1);
      if (stageW < 640) {
        cardW = Math.min(stageW - 24, Math.max(cardW, stageW - 32));
        interiorCard.style.width = cardW.toFixed(1) + "px";
        interiorCard.style.height = "auto";
        interiorCard.style.minHeight = cardH.toFixed(1) + "px";
        interiorCard.style.left = ((stageW - cardW) * 0.5).toFixed(1) + "px";
        interiorCard.style.top = Math.max(60, y1).toFixed(1) + "px";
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
    let pointerNDC = new THREE.Vector2(0, 0);
    let hasPointer = false;
    const raycaster = new THREE.Raycaster();

    function syncNavHighlight() {
      stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.cidx) === activeIdx);
      });
      const yData = getYardData(getLang());
      if (bottomHint && yData) {
        bottomHint.textContent = activeIdx >= 0 ? yData.closeHint : yData.hintIdle;
      }
    }

    function populateInteriorCard(idx) {
      const yData = getYardData(getLang());
      if (!yData || !yData.containers[idx]) return;
      interiorCard.innerHTML = renderInteriorHtml(yData.containers[idx], yData);
      const closeBtn = document.getElementById("p3d-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          closeOpenContainer();
        });
      }
      positionInteriorCard();
    }

    function appendPutBackSteps(tl, cObj) {
      // Step A: Fade out interior UI, shut doors, lower back to home slot, release claw
      tl.to(
        interiorCard,
        {
          opacity: 0,
          y: 8,
          duration: 0.18,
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
          duration: 0.38,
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
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.38
      );
      tl.to(
        cObj.group.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.38
      );
      tl.to(
        clawGroup.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.38
      );
      tl.to(
        cObj.group.rotation,
        {
          x: cObj.homeRot.x,
          y: cObj.homeRot.y,
          z: cObj.homeRot.z,
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.38
      );
      tl.to(
        craneState,
        {
          trolleyX: cObj.homePos.x,
          clawX: cObj.homePos.x,
          clawY: cObj.homePos.y + CH / 2 + 0.1,
          clawZ: cObj.homePos.z,
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.38
      );
      tl.to(
        craneState,
        {
          clawY: RAIL_Y - 0.42,
          clawZ: RAIL_Z,
          duration: 0.28,
          ease: "power2.out"
        },
        1.0
      );
    }

    function selectContainer(targetIdx) {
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
        tCursor = 1.24;
      }

      const target = containers[targetIdx];
      const grabY = target.homePos.y + CH / 2 + 0.1;

      // Reset any hover lift on target
      gsap.killTweensOf(target.group.position);

      // Step B: Travel crane trolley along rail & lower claw to grab container
      tl.to(
        craneState,
        {
          trolleyX: target.homePos.x,
          clawX: target.homePos.x,
          clawY: RAIL_Y - 0.35,
          clawZ: target.homePos.z,
          duration: 0.46,
          ease: "power2.inOut"
        },
        tCursor
      );
      tCursor += 0.44;

      tl.to(
        craneState,
        {
          clawY: grabY,
          duration: 0.32,
          ease: "power2.in"
        },
        tCursor
      );
      tCursor += 0.32;

      // Clamp-latch micro-bounce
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

      // Step C: Hoist container + claw to Hero Center stage facing camera
      tl.to(
        craneState,
        {
          trolleyX: HOIST_POS.x,
          clawX: HOIST_POS.x,
          clawY: HOIST_POS.y + (CH * HOIST_SCALE.y) / 2 + 0.09,
          clawZ: HOIST_POS.z,
          duration: 0.74,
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
          duration: 0.74,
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
          duration: 0.74,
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
          duration: 0.74,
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
          duration: 0.74,
          ease: "power3.out"
        },
        tCursor
      );
      tCursor += 0.62;

      // Step D: Swing both corrugated doors outward 115deg
      tl.to(
        target.leftDoorPivot.rotation,
        {
          y: -2.02,
          duration: 0.58,
          ease: "back.out(1.35)"
        },
        tCursor
      );
      tl.to(
        target.rightDoorPivot.rotation,
        {
          y: 2.02,
          duration: 0.58,
          ease: "back.out(1.35)"
        },
        tCursor
      );

      // Step E: Reveal dark interior card cleanly inside open cavity
      tl.call(
        () => {
          populateInteriorCard(targetIdx);
          interiorCard.hidden = false;
          gsap.set(interiorCard, { opacity: 0, y: 10 });
          positionInteriorCard();
        },
        null,
        tCursor + 0.22
      );
      tl.to(
        interiorCard,
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        },
        tCursor + 0.24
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

    // 7. Pointer Raycasting (Hover Lift + Idle Crane Drift + Click to Hoist / Click Outside to Close)
    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      hasPointer = true;

      if (isAnimating) return;

      // Subtle idle crane drift toward pointer X when no container is held
      if (activeIdx < 0) {
        const driftX = pointerNDC.x * 2.8;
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
            duration: 0.25,
            ease: "power2.out"
          });
        }
        hoveredIdx = hitIdx;
        if (hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
          const nextC = containers[hoveredIdx];
          gsap.to(nextC.group.position, {
            y: nextC.homePos.y + 0.11,
            duration: 0.25,
            ease: "power2.out"
          });
          canvas.style.cursor = "pointer";
        } else {
          canvas.style.cursor = activeIdx >= 0 ? "pointer" : "default";
        }
      }
    });

    canvas.addEventListener("pointerleave", () => {
      hasPointer = false;
      if (!isAnimating && hoveredIdx >= 0 && hoveredIdx !== activeIdx) {
        const prevC = containers[hoveredIdx];
        gsap.to(prevC.group.position, {
          y: prevC.homePos.y,
          duration: 0.25,
          ease: "power2.out"
        });
      }
      hoveredIdx = -1;
      canvas.style.cursor = "default";
    });

    canvas.addEventListener("click", (e) => {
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
        if (hitIdx !== activeIdx) {
          selectContainer(hitIdx);
        }
      } else if (activeIdx >= 0) {
        closeOpenContainer();
      }
    });

    // Top Navbar Links inside Stage
    stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cidx);
        selectContainer(idx);
      });
    });

    // ESC key closes open container
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && activeIdx >= 0) {
        const lb = document.getElementById("lightbox-backdrop");
        const cmd = document.getElementById("cmd-backdrop");
        if ((lb && !lb.hidden) || (cmd && !cmd.hidden)) return;
        closeOpenContainer();
      }
    });

    window.addEventListener("resize", updateSize);
    updateSize();
    syncCraneVisuals();

    // 8. 60fps Render Loop (Visibility-Aware + First-View Auto Demo Hoist)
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
                if (activeIdx < 0 && !isAnimating) {
                  selectContainer(0);
                }
              }, 380);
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
        const talkEl = document.getElementById("port3d-talk-btn");
        const giantEl = document.getElementById("port3d-giant-type");
        if (brandEl) brandEl.textContent = y.brand;
        if (talkEl) talkEl.textContent = y.ctaLabel;
        if (giantEl) giantEl.textContent = y.watermark;

        stage.querySelectorAll(".port3d-nav-btn").forEach((btn) => {
          const idx = Number(btn.dataset.cidx);
          if (y.containers[idx]) {
            btn.textContent = y.containers[idx].navLabel;
          }
        });
        syncNavHighlight();
        if (activeIdx >= 0) {
          populateInteriorCard(activeIdx);
        }
      }
    };
  }

  window.initSkillsPort3D = initSkillsPort3D;
})();
