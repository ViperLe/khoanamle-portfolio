/**
 * HẢI TRÌNH — cảnh 3D chạy theo thao tác cuộn (Three.js r128)
 *
 * p = 0     tàu neo ở cảng ban đêm, tên bạn là bảng đèn trên cầu cảng
 * p = 0.2   máy quay áp sát mũi tàu
 * p = 0.36  0.46  0.56  0.66   bốn container thành tích
 * p = 1     tàu chạy về phía bình minh
 * p = 1..2  nhìn từ trên cao (phần Liên hệ)
 *
 * Nếu data.js có khai báo film.hero thì app.js dùng video thay cho cảnh này.
 */
(function () {
  "use strict";

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => t * t * (3 - 2 * t);
  const ramp = (p, a, b) => ease(clamp((p - a) / (b - a), 0, 1));

  const C = {
    red: "#d8402f", cobalt: "#1f56d6", teal: "#0f7f86", white: "#e9eef0",
    pink: "#f07ba0", coral: "#ff6b57", hull: "#0d3d47", boot: "#b5342a"
  };

  /* Vị trí bốn container có chữ, dọc theo mạn tàu */
  const PROOF_X = [14.4, 7.6, 0.8, -6];
  const PROOF_Z = 3.95;
  const PROOF_Y = 3.85;

  /* ---------- Bầu trời: dùng chung cho vòm trời và mặt nước ---------- */
  const SKY = `
    uniform vec3 uTop, uMid, uHor, uSun, uSunCol, uPort;
    uniform float uDisc, uPortAmt;
    vec3 skyCol(vec3 d){
      float h = clamp(d.y, 0.0, 1.0);
      vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.2, h));
      c = mix(c, uTop, smoothstep(0.12, 0.75, h));
      float s = max(dot(d, uSun), 0.0);
      vec3 sg = uSunCol * (pow(s, 5.0) * 0.34 + pow(s, 48.0) * 0.42) * uDisc;
      c = c + sg * (1.0 - clamp(c, 0.0, 1.0));
      c = mix(c, vec3(1.0, 0.97, 0.9), smoothstep(0.99905, 0.9993, s) * smoothstep(0.25, 0.6, uDisc));
      c += uPort * exp(-h * 8.0) * uPortAmt * (0.55 - 0.45 * d.z);
      return c;
    }`;

  const NOISE = `
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    vec3 noised(vec2 x){
      vec2 i = floor(x), f = fract(x);
      vec2 u = f*f*(3.0-2.0*f), du = 6.0*f*(1.0-f);
      float a = hash(i), b = hash(i+vec2(1,0)), c = hash(i+vec2(0,1)), d = hash(i+vec2(1,1));
      return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y, du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));
    }`;

  /* ---------- Bảng màu theo thời gian trong ngày ---------- */
  const TIMES = [
    { p: 0,    top: "#04142a", mid: "#0a3444", hor: "#1f6a70", sun: "#9fe0e6", port: "#ff7a5c", disc: 0.12, portAmt: 0.55, stars: 1, hemi: 0.55, key: 0.55, keyCol: "#a9dfe6", body: "#03222b", sunDir: [-0.45, 0.42, -0.8] },
    { p: 0.6,  top: "#071a38", mid: "#123a55", hor: "#2c6f80", sun: "#9fe0e6", port: "#ff7a5c", disc: 0.12, portAmt: 0.25, stars: 1, hemi: 0.6, key: 0.6, keyCol: "#b5dfe8", body: "#052a34", sunDir: [-0.2, 0.3, -0.8] },
    { p: 0.82, top: "#24346f", mid: "#a95a86", hor: "#ff9d84", sun: "#ffb38a", port: "#ff7a5c", disc: 0.6, portAmt: 0, stars: 0.35, hemi: 0.75, key: 0.8, keyCol: "#ffb091", body: "#1b3350", sunDir: [0.86, 0.03, -0.52] },
    { p: 1,    top: "#4a64b0", mid: "#e78799", hor: "#ffc79c", sun: "#ffd9a0", port: "#ff7a5c", disc: 1, portAmt: 0, stars: 0, hemi: 0.85, key: 1.15, keyCol: "#ffcaa0", body: "#274a66", sunDir: [0.86, 0.075, -0.52] },
    { p: 1.5,  top: "#5fb4cf", mid: "#a8dce2", hor: "#dff3ee", sun: "#fff2d8", port: "#ff7a5c", disc: 0.5, portAmt: 0, stars: 0, hemi: 0.95, key: 1.1, keyCol: "#fff0dc", body: "#0b6070", sunDir: [0.6, 0.55, -0.4] }
  ];

  /* ---------- Đường đi của máy quay ---------- */
  const shots = (tall) => {
    const proof = PROOF_X.map((x, i) => ({
      p: 0.36 + i * 0.1,
      pos: tall ? [x + 1.4, 4.9, PROOF_Z + 21] : [x + 1.8, 4.5, PROOF_Z + 10.4],
      tgt: tall ? [x, 1.6, PROOF_Z] : [x + 0.1, 2.75, PROOF_Z]
    }));
    return tall
      ? [
          { p: 0, pos: [2, 4.2, 58], tgt: [0, 12.2, 0] },
          { p: 0.2, pos: [38, 6, 40], tgt: [12, 9.5, 0] },
          ...proof,
          { p: 0.82, pos: [-34, 9, 46], tgt: [0, 6, 0] },
          { p: 1, pos: [-60, 11, 27], tgt: [30, 14, -16] },
          { p: 1.5, pos: [-4, 104, 26], tgt: [0, 0, 2] },
          { p: 1.8, pos: [2, 104, 46], tgt: [4, 0, 22] },
          { p: 2, pos: [-76, 104, 46], tgt: [-74, 0, 22] }
        ]
      : [
          { p: 0, pos: [0, 3.4, 48], tgt: [0, 7.4, 0] },
          { p: 0.2, pos: [40, 4.4, 23], tgt: [21, 4.6, 0] },
          ...proof,
          { p: 0.82, pos: [-26, 8, 33], tgt: [0, 4.5, 0] },
          { p: 1, pos: [-52, 8.8, 21], tgt: [16, 9.6, -28] },
          { p: 1.5, pos: [-4, 74, 14], tgt: [-4, 0, -6] },
          { p: 2, pos: [22, 94, 10], tgt: [22, 0, -21] }
        ];
  };

  function between(list, p) {
    let i = 0;
    while (i < list.length - 2 && p > list[i + 1].p) i++;
    const a = list[i], b = list[i + 1];
    return [a, b, ease(clamp((p - a.p) / (b.p - a.p), 0, 1))];
  }

  /* ---------- Hoạ tiết vẽ bằng canvas ---------- */
  function canvasTex(w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 8;
    return t;
  }

  const ribTex = () => canvasTex(256, 104, (g, w, h) => {
    g.fillStyle = "#cfcfcf"; g.fillRect(0, 0, w, h);
    const n = 20, s = w / n;
    for (let i = 0; i < n; i++) {
      g.fillStyle = "#ffffff"; g.fillRect(i * s, 0, s * 0.42, h);
      g.fillStyle = "#8b8b8b"; g.fillRect(i * s + s * 0.42, 0, s * 0.12, h);
    }
    g.fillStyle = "rgba(0,0,0,.42)";
    g.fillRect(0, 0, w, 4); g.fillRect(0, h - 5, w, 5); g.fillRect(0, 0, 4, h); g.fillRect(w - 4, 0, 4, h);
  });

  const dotTex = () => canvasTex(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.1, "rgba(255,255,255,.95)");
    r.addColorStop(0.2, "rgba(255,255,255,.45)");
    r.addColorStop(0.48, "rgba(255,255,255,.14)");
    r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  });

  const FONT = (w, px, wide) => `${w} ${wide ? "expanded " : ""}${px}px Archivo, "Arial Black", sans-serif`;

  function fit(g, text, weight, wide, maxW, maxPx) {
    let px = maxPx;
    g.font = FONT(weight, px, wide);
    const m = g.measureText(text).width;
    if (m > maxW) px = Math.floor(px * maxW / m);
    g.font = FONT(weight, px, wide);
    return px;
  }

  function proofTex(item, bg, ink) {
    return canvasTex(2048, 832, (g, w, h) => {
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        g.fillStyle = `rgba(0,0,0,${(0.02 + ((i * 37) % 10) / 260).toFixed(3)})`;
        const x = (i * 211) % w;
        g.fillRect(x, 0, 2 + (i % 5) * 3, h * (0.25 + ((i * 53) % 70) / 100));
      }
      g.fillStyle = ink;
      g.textBaseline = "alphabetic";
      const px = fit(g, item.metric, 850, true, w - 230, 520);
      g.fillText(item.metric, 104, 120 + px * 0.8);
      fit(g, item.plate, 700, false, w - 230, 116);
      g.fillText(item.plate, 116, h - 96);
    });
  }

  function corrugated(w, h, ribs, depth) {
    const s = w / ribs, prof = [];
    for (let i = 0; i < ribs; i++) {
      const x = -w / 2 + i * s;
      prof.push([x, 0], [x + s * 0.42, 0], [x + s * 0.56, -depth], [x + s * 0.86, -depth]);
    }
    prof.push([w / 2, 0]);
    const pos = [], uv = [];
    for (let i = 0; i < prof.length - 1; i++) {
      const [x0, z0] = prof[i], [x1, z1] = prof[i + 1];
      const u0 = x0 / w + 0.5, u1 = x1 / w + 0.5, b = -h / 2, t = h / 2;
      pos.push(x0, b, z0, x1, b, z1, x1, t, z1, x0, b, z0, x1, t, z1, x0, t, z0);
      uv.push(u0, 0, u1, 0, u1, 1, u0, 0, u1, 1, u0, 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    return geo;
  }

  /* ================================================================== */
  function create(canvas, opts) {
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    } catch (e) { return null; }

    const calm = !!opts.reducedMotion;
    const clip = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1000);
    renderer.clippingPlanes = [clip];
    renderer.autoClear = true;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog("#1f6a70", 60, 420);
    const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 1200);
    const mirrorCam = new THREE.PerspectiveCamera();
    const mirrorRT = new THREE.WebGLRenderTarget(1024, 512, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const texMat = new THREE.Matrix4();

    const skyU = {
      uTop: { value: new THREE.Color() }, uMid: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
      uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() }, uPort: { value: new THREE.Color() },
      uDisc: { value: 0 }, uPortAmt: { value: 0 }, uStars: { value: 1 }, uTime: { value: 0 }
    };

    /* Vòm trời */
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(900, 32, 20),
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
        vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `${SKY}${NOISE} uniform float uStars, uTime; varying vec3 vD;
          void main(){
            vec3 d = normalize(vD); vec3 c = skyCol(d);
            if(uStars > 0.01 && d.y > 0.02){
              vec2 q = vec2(atan(d.x, -d.z) * 70.0, d.y * 110.0), id = floor(q), f = fract(q) - 0.5;
              float r = hash(id);
              float tw = 0.65 + 0.35 * sin(uTime * (1.0 + r * 2.0) + r * 40.0);
              c += step(0.93, r) * smoothstep(0.22, 0.0, length(f + (vec2(hash(id+3.1), hash(id+7.7)) - 0.5) * 0.5)) * tw * uStars * smoothstep(0.02, 0.35, d.y) * vec3(0.8, 0.95, 1.0);
            }
            gl_FragColor = vec4(c, 1.0);
          }`
      })
    );
    scene.add(dome);

    /* Mặt nước */
    const waterU = Object.assign({
      tMirror: { value: mirrorRT.texture }, uTex: { value: texMat }, uBody: { value: new THREE.Color() },
      uDrift: { value: 0 }, uWake: { value: 0 }
    }, skyU);
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(1600, 1600),
      new THREE.ShaderMaterial({
        uniforms: waterU, fog: false,
        vertexShader: `uniform mat4 uTex; varying vec4 vM; varying vec3 vW;
          void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vM = uTex * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `${SKY}${NOISE}
          uniform sampler2D tMirror; uniform vec3 uBody; uniform float uTime, uDrift, uWake;
          varying vec4 vM; varying vec3 vW;
          vec2 slope(vec2 p, float t){
            vec2 g = vec2(0.0);
            g += noised(p*0.16 + vec2(t*0.22, t*0.10)).yz * 0.55;
            g += noised(p*0.42 + vec2(-t*0.30, t*0.24)).yz * 0.42;
            g += noised(p*1.10 + vec2(t*0.55, -t*0.42)).yz * 0.26;
            g += noised(p*2.70 + vec2(-t*0.9, -t*0.7)).yz * 0.13;
            return g;
          }
          void main(){
            vec3 toEye = cameraPosition - vW; float dist = length(toEye); vec3 v = toEye / dist;
            vec2 p = vW.xz + vec2(uDrift, 0.0);
            vec2 g = slope(p, uTime) / (1.0 + dist * 0.018);
            vec3 n = normalize(vec3(-g.x * 0.30, 1.0, -g.y * 0.30));
            vec2 uv = vM.xy / vM.w;
            vec3 refl = vec3(0.0);
            for(int i = 0; i < 6; i++){
              float k = float(i);
              refl += texture2D(tMirror, clamp(uv + vec2(n.x * 0.10, n.z * 0.20) * (0.35 + k * 0.32) - vec2(0.0, (k - 2.5) * 0.0045), 0.002, 0.998)).rgb;
            }
            refl /= 6.0;
            float fr = 0.05 + 0.95 * pow(1.0 - clamp(dot(v, n), 0.0, 1.0), 4.0);
            vec3 body = uBody * (0.75 + 0.5 * noised(p * 0.05).x) + uHor * 0.06;
            vec3 c = mix(body, refl, clamp(fr, 0.05, 0.92));
            float sp = pow(max(dot(reflect(-v, n), uSun), 0.0), 180.0);
            c += uSunCol * sp * (0.35 + 1.3 * uDisc);

            /* Bọt nước hai bên mạn và vệt sau đuôi tàu */
            if(uWake > 0.01){
              float bow = 23.5 - vW.x;
              float az = abs(vW.z);
              float fo = noised(p * vec2(0.55, 1.5)).x * 0.6 + noised(p * vec2(1.6, 3.4)).x * 0.4;
              float vee = smoothstep(1.7, 0.0, abs(az - (1.0 + bow * 0.30))) * step(0.0, bow) * exp(-bow * 0.018);
              float side = smoothstep(1.5, 0.0, abs(az - 4.2)) * step(0.0, bow) * step(-22.0, vW.x);
              float aft = -22.0 - vW.x;
              float trail = step(0.0, aft) * smoothstep(3.6 + aft * 0.05, 0.6, az) * exp(-aft * 0.011);
              float foam = max(max(vee * 0.75, side * 0.55), trail * 0.95);
              c = mix(c, uHor * 0.45 + vec3(0.5), clamp(foam * smoothstep(0.38, 0.72, fo + foam * 0.16), 0.0, 1.0) * 0.85 * uWake);
            }
            vec3 fd = normalize(vec3(-v.x, 0.004, -v.z));
            c = mix(c, skyCol(fd), 1.0 - exp(-pow(dist * 0.0042, 1.7)));
            gl_FragColor = vec4(c, 1.0);
          }`
      })
    );
    water.rotation.x = -Math.PI / 2;
    scene.add(water);

    /* Ánh sáng */
    const hemi = new THREE.HemisphereLight("#bfe6ec", "#12303a", 0.6);
    const key = new THREE.DirectionalLight("#ffffff", 0.7);
    const work = new THREE.PointLight("#ffe3cf", 0, 34, 1.4);
    const quayLamp = new THREE.PointLight("#ffb08c", 1.0, 95, 1.0);
    quayLamp.position.set(4, 17, 14);
    scene.add(hemi, key, key.target, work, quayLamp);

    const mat = (color, extra) => new THREE.MeshLambertMaterial(Object.assign({ color }, extra));
    const box = (w, h, d, m, x, y, z, parent) => {
      const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      o.position.set(x, y, z); parent.add(o); return o;
    };

    /* ---------- Tàu ---------- */
    const ship = new THREE.Group();
    scene.add(ship);
    const hullShape = (half, bow) => {
      const s = new THREE.Shape();
      s.moveTo(-22, -half + 0.5);
      s.quadraticCurveTo(-22, -half, -21, -half);
      s.lineTo(15.5, -half);
      s.quadraticCurveTo(bow - 2, -half * 0.86, bow, 0);
      s.quadraticCurveTo(bow - 2, half * 0.86, 15.5, half);
      s.lineTo(-21, half);
      s.quadraticCurveTo(-22, half, -22, half - 0.5);
      return s;
    };
    const slab = (half, bow, y0, y1, m) => {
      const o = new THREE.Mesh(new THREE.ExtrudeGeometry(hullShape(half, bow), { depth: y1 - y0, bevelEnabled: false, curveSegments: 14 }), m);
      o.rotation.x = -Math.PI / 2; o.position.y = y0; ship.add(o);
    };
    slab(3.7, 22.6, -1.4, 0.45, mat(C.boot));
    slab(4.0, 23.6, 0.45, 2.45, mat(C.hull));
    slab(4.02, 23.7, 0.42, 0.56, mat(C.white));
    slab(4.06, 24.2, 2.3, 2.5, mat("#6d8f94"));
    box(6.2, 1.3, 4.4, mat(C.hull), 18.6, 3.0, 0, ship);

    /* Buồng lái */
    const tower = mat("#dfe8ea");
    box(4.4, 7.4, 6.6, tower, -13.6, 6.1, 0, ship);
    box(3.6, 1.7, 9.6, tower, -13.2, 10.5, 0, ship);
    box(5.0, 0.3, 10.0, mat("#9fb4b8"), -13.2, 11.5, 0, ship);
    box(4.46, 0.5, 6.66, mat(C.coral), -13.6, 9.2, 0, ship);
    box(2.6, 4.6, 2.8, mat(C.coral), -18.6, 4.7, 0, ship);
    box(2.7, 0.9, 2.9, mat("#12303a"), -18.6, 7.2, 0, ship);
    box(0.22, 4, 0.22, tower, -13.2, 13.6, 0, ship);
    const lit = new THREE.MeshBasicMaterial({ color: "#ffe2bd", fog: false });
    box(3.66, 0.62, 9.66, lit, -13.2, 10.55, 0, ship);
    const pane = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.42, 0.42), lit, 3 * 5 * 2);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(1, 1, 1);
    let k = 0;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) for (const sd of [1, -1]) {
      Q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), sd > 0 ? 0 : Math.PI);
      const on = (r * 7 + c * 3 + (sd > 0 ? 1 : 0)) % 4 !== 0;
      M.compose(V.set(-15.2 + c * 0.8, 4 + r * 1.7, sd * 3.33), Q, on ? S : new THREE.Vector3(0.001, 0.001, 0.001));
      pane.setMatrixAt(k++, M);
    }
    ship.add(pane);

    /* Container thường */
    const paints = [C.red, C.cobalt, C.teal, C.white, C.pink, C.coral, C.teal, C.red, C.cobalt].map((c) => new THREE.Color(c));
    const slots = [];
    PROOF_X.forEach((x, b) => {
      const tiers = [3, 2, 3, 3][b];
      [2.72, 0, -2.72].forEach((z, r) => {
        const top = tiers - (r === 0 && b === 3 ? 1 : 0) + (r === 2 && b === 1 ? 1 : 0);
        for (let t = 0; t < top; t++) if (!(r === 0 && t === 0)) slots.push([x, PROOF_Y + t * 2.66, z, (b * 5 + r * 3 + t * 4) % paints.length]);
      });
    });
    const boxes = new THREE.InstancedMesh(new THREE.BoxGeometry(6.4, 2.58, 2.5), mat("#ffffff", { map: ribTex() }), slots.length);
    slots.forEach(([x, y, z, c], i) => {
      boxes.setMatrixAt(i, M.makeTranslation(x, y, z));
      boxes.setColorAt(i, paints[c]);
    });
    ship.add(boxes);

    /* Bốn container có chữ */
    const proofPaint = [["#d8402f", "#ffffff"], ["#e9eef0", "#0c2f3a"], ["#1f56d6", "#ffffff"], ["#f58aa9", "#0c2230"]];
    const proofFace = corrugated(6.14, 2.36, 26, 0.09);
    const proofMats = PROOF_X.map((x, i) => {
      const g = new THREE.Group();
      g.position.set(x, PROOF_Y, 2.72);
      const frame = mat(proofPaint[i][0]);
      box(6.4, 2.58, 2.42, frame, 0, 0, -0.05, g);
      box(6.4, 0.13, 0.1, frame, 0, 1.225, 1.2, g);
      box(6.4, 0.16, 0.1, frame, 0, -1.21, 1.2, g);
      const steel = mat("#b9c6c9");
      for (const sx of [-1, 1]) {
        box(0.14, 2.58, 0.1, frame, sx * 3.13, 0, 1.2, g);
        for (const sy of [-1, 1]) box(0.24, 0.2, 0.16, steel, sx * 3.1, sy * 1.2, 1.2, g);
      }
      const m = mat("#ffffff");
      const f = new THREE.Mesh(proofFace, m);
      f.position.z = 1.25;
      g.add(f);
      ship.add(g);
      return m;
    });

    /* ---------- Cảng ---------- */
    const port = new THREE.Group();
    scene.add(port);
    const conc = mat("#24464e"), steelD = mat("#1b5d63"), steelR = mat("#c9473a");
    box(520, 3, 60, conc, 0, 0.6, -42, port);
    box(520, 0.5, 0.6, mat("#e6b9a8"), 0, 2.2, -11.9, port);
    const crane = (x, m, arm) => {
      const g = new THREE.Group(); g.position.set(x, 2, -17);
      for (const lx of [-4, 4]) for (const lz of [-7, 3.5]) box(0.9, 25, 0.9, m, lx, 12.5, lz, g);
      box(9, 1, 1, m, 0, 14, 3.5, g); box(9, 1, 1, m, 0, 14, -7, g);
      box(1, 1, 11, m, -4, 14, -1.7, g); box(1, 1, 11, m, 4, 14, -1.7, g);
      box(9, 1.6, 12, m, 0, 25.4, -1.7, g);
      box(0.8, 14, 0.8, m, 0, 32, -1, g);
      const boom = new THREE.Group(); boom.position.set(0, 26.4, 3.5); boom.rotation.x = arm; g.add(boom);
      box(1.1, 1.3, 32, m, -1.6, 0, 15, boom); box(1.1, 1.3, 32, m, 1.6, 0, 15, boom);
      box(1, 1.2, 20, m, 0, 26.4, -14, g);
      const a = new THREE.Vector3(0, 39, -1), b = new THREE.Vector3(0, 26.4 - Math.sin(arm) * 24, 3.5 + Math.cos(arm) * 24);
      const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, a.distanceTo(b), 5), m);
      tie.position.copy(a).lerp(b, 0.5);
      tie.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      g.add(tie); port.add(g);
    };
    crane(-37, steelR, -1.15); crane(-52, steelD, -1.15); crane(37, steelR, -0.02); crane(56, steelD, -1.15); crane(96, steelR, -1.15); crane(-94, steelR, -0.02);

    /* Bãi container phía sau và đường chân trời */
    const yard = new THREE.InstancedMesh(new THREE.BoxGeometry(6.4, 2.58, 2.5), mat("#ffffff", { map: boxes.material.map }), 260);
    for (let i = 0; i < 260; i++) {
      const col = i % 65, row = Math.floor(i / 65);
      yard.setMatrixAt(i, M.makeTranslation(-215 + col * 6.7, 3.4 + (row % 2) * 2.62, -30 - Math.floor(row / 2) * 3));
      yard.setColorAt(i, paints[(i * 7 + row) % paints.length]);
    }
    port.add(yard);
    const city = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat("#123c46"), 90);
    for (let i = 0; i < 90; i++) {
      const h = 6 + ((i * 47) % 23);
      M.compose(V.set(-260 + i * 5.9, h / 2, -110 - ((i * 31) % 40)), Q.set(0, 0, 0, 1), new THREE.Vector3(4 + (i % 4), h, 6));
      city.setMatrixAt(i, M);
    }
    port.add(city);

    /* ---------- Đèn ---------- */
    const glowTex = dotTex();
    const lights = (list, size, color, parent) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(list.flat(), 3));
      const m = new THREE.PointsMaterial({ map: glowTex, size, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      const o = new THREE.Points(g, m); parent.add(o); return m;
    };
    const flood = [], small = [], red = [];
    for (let i = -12; i <= 12; i++) { flood.push([i * 11 + 4, 9.6, -13.2]); box(0.18, 7.6, 0.18, steelD, i * 11 + 4, 5.8, -13.2, port); }
    for (const x of [-37, -52, 37, 56, 96, -94]) { flood.push([x - 4, 24.6, -13], [x + 4, 24.6, -13], [x, 13.4, -13], [x, 27.6, -20]); red.push([x, 41.4, -18]); }
    for (let i = 0; i < 150; i++) small.push([-260 + ((i * 97) % 530), 3 + ((i * 61) % 22), -104 - ((i * 13) % 6)]);
    const floodM = lights(flood, 9, "#ffc9a6", port);
    const smallM = lights(small, 3.4, "#ffc3a0", port);
    const redM = lights(red, 4.5, "#ff4a3a", port);
    const shipM = lights([[-13.2, 15.7, 0], [-13.2, 10.6, 5], [21, 6, 0], [11, 12.4, 0.2], [-2.6, 12.4, 0.2]], 3.2, "#ffe9d4", ship);
    box(0.16, 3.2, 0.16, tower, 21, 4.4, 0, ship);

    /* ---------- Bảng tên ---------- */
    const sign = new THREE.Group();
    sign.position.z = -15.5;
    port.add(sign);
    let signMats = [];
    function buildSign(name, tall) {
      while (sign.children.length) { const o = sign.children.pop(); o.geometry && o.geometry.dispose(); }
      signMats = [];
      const lines = tall ? name.toUpperCase().split(" ") : [name.toUpperCase()];
      const probe = document.createElement("canvas").getContext("2d");
      probe.font = FONT(880, 400, tall);
      const widest = Math.max(...lines.map((l) => probe.measureText(l).width));
      const cw = 2048, pad = 40, px = 400 * (cw - pad * 2) / widest, lh = px * (tall ? 1.02 : 1), ch = Math.ceil(lh * lines.length + px * 0.32);
      const tex = canvasTex(cw, ch, (g) => {
        g.font = FONT(880, px, tall); g.fillStyle = "#fff"; g.textBaseline = "alphabetic"; g.textAlign = tall ? "left" : "center";
        lines.forEach((l, i) => g.fillText(l, tall ? pad : cw / 2, px * 0.98 + i * lh));
      });
      const W = tall ? 26 : 64, H = W * ch / cw, geo = new THREE.PlaneGeometry(W, H);
      const y = (tall ? 14.2 : 13) + H / 2;
      halo.scale.set(W * 2.1, H * (tall ? 2.2 : 5.5), 1); halo.position.y = y;
      for (let i = 0; i < 9; i++) {
        const front = i === 8;
        const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: front ? 0.02 : 0.5, color: front ? "#ffffff" : "#7d2a26", fog: false, depthWrite: !front });
        const o = new THREE.Mesh(geo, m);
        o.position.set(0, y, -1.6 + i * 0.2); o.renderOrder = i;
        sign.add(o); signMats.push(m);
      }
      const base = box(W, 0.35, 0.8, steelD, 0, y - H / 2 + H * (tall ? 0.05 : 0.17), -0.9, sign);
      for (let i = 0; i <= 8; i++) box(0.3, base.position.y - 2, 0.3, steelD, -W / 2 + (W / 8) * i, base.position.y / 2 + 1, -1.2, sign);
    }

    const halo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, color: "#c4503f", transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    halo.position.set(0, 17, -24); halo.renderOrder = -1; port.add(halo);

    function setContent(c) {
      buildSign(c.name, tall);
      c.proofs.forEach((it, i) => {
        if (!proofMats[i]) return;
        if (proofMats[i].map) proofMats[i].map.dispose();
        proofMats[i].map = proofTex(it, proofPaint[i][0], proofPaint[i][1]);
        proofMats[i].needsUpdate = true;
      });
      content = c; dirty = true;
    }

    /* ---------- Khung hình ---------- */
    let content = null, tall = false, list = shots(false), W = 1, H = 1, ratio = Math.min(window.devicePixelRatio || 1, 2);
    let target = 0, p = 0, drift = 0, t = 0, last = 0, raf = 0, on = false, dirty = true;
    let mx = 0, my = 0, sx = 0, sy = 0;
    const colA = new THREE.Color(), colB = new THREE.Color();
    const mix = (out, a, b, f) => out.copy(colA.set(a)).lerp(colB.set(b), f);
    const pos = new THREE.Vector3(), tgt = new THREE.Vector3(), tmp = new THREE.Vector3();

    function resize() {
      W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
      const wasTall = tall;
      tall = W / H < 1; list = shots(tall);
      renderer.setPixelRatio(ratio); renderer.setSize(W, H, false);
      const rs = tall ? 0.6 : 0.5;
      mirrorRT.setSize(Math.max(256, Math.round(W * ratio * rs)), Math.max(256, Math.round(H * ratio * rs)));
      camera.aspect = W / H; /* Cửa sổ gần vuông: nới góc nhìn để tên và container không bị cắt hai bên */
      camera.fov = tall ? 48 : 2 * Math.atan(Math.tan(17.5 * Math.PI / 180) * Math.max(1, 1.56 / camera.aspect)) * 180 / Math.PI; camera.updateProjectionMatrix();
      if (content && wasTall !== tall) buildSign(content.name, tall);
      dirty = true;
    }

    function pose() {
      const [a, b, f] = between(list, p);
      pos.set(...a.pos).lerp(tmp.set(...b.pos), f);
      tgt.set(...a.tgt).lerp(tmp.set(...b.tgt), f);
      if (!calm) {
        pos.x += Math.sin(t * 0.23) * 0.25 + sx * 1.3; pos.y += Math.sin(t * 0.31) * 0.12 - sy * 0.5;
        ship.position.y = Math.sin(t * 0.7) * 0.07; ship.rotation.x = Math.sin(t * 0.5) * 0.006;
      }
      if (pos.y < 0.8) pos.y = 0.8;
      camera.position.copy(pos); camera.up.set(0, 1, 0); camera.lookAt(tgt);

      const [c, d, g] = between(TIMES, p);
      mix(skyU.uTop.value, c.top, d.top, g); mix(skyU.uMid.value, c.mid, d.mid, g); mix(skyU.uHor.value, c.hor, d.hor, g);
      mix(skyU.uSunCol.value, c.sun, d.sun, g); mix(skyU.uPort.value, c.port, d.port, g); mix(waterU.uBody.value, c.body, d.body, g);
      mix(key.color, c.keyCol, d.keyCol, g);
      skyU.uDisc.value = lerp(c.disc, d.disc, g); skyU.uPortAmt.value = lerp(c.portAmt, d.portAmt, g); skyU.uStars.value = lerp(c.stars, d.stars, g);
      skyU.uSun.value.set(...c.sunDir).lerp(tmp.set(...d.sunDir), g).normalize();
      hemi.intensity = lerp(c.hemi, d.hemi, g); key.intensity = lerp(c.key, d.key, g);
      hemi.color.copy(skyU.uHor.value).lerp(colA.set("#ffffff"), 0.55);
      /* Mặt trời thấp nằm sau tàu, nên nguồn sáng chính được kéo về phía máy quay cho khỏi tối */
      key.position.copy(skyU.uSun.value).multiplyScalar(60).add(tmp.set(-10, 26, 46));
      scene.fog.color.copy(skyU.uHor.value);

      const gone = ramp(p, 0.02, 0.6);
      port.position.x = -gone * 330; port.visible = p < 0.8;
      quayLamp.position.x = 4 + port.position.x; quayLamp.intensity = 1.25 * (1 - ramp(p, 0.3, 0.6));
      const dark = 1 - ramp(p, 0.72, 0.95);
      floodM.opacity = smallM.opacity = redM.opacity = dark; shipM.opacity = 0.25 + 0.75 * dark;
      const close = ramp(p, 0.24, 0.36) * (1 - ramp(p, 0.66, 0.8));
      work.position.set(tgt.x + 3.5, 9.5, PROOF_Z + 7); work.intensity = 0.95 * close;
      waterU.uWake.value = ramp(p, 0.3, 0.8);
      dome.position.copy(camera.position); water.position.x = camera.position.x; water.position.z = camera.position.z;
      return waterU.uWake.value;
    }

    const REF = new THREE.Vector3();
    function draw() {
      mirrorCam.fov = camera.fov; mirrorCam.aspect = camera.aspect; mirrorCam.near = camera.near; mirrorCam.far = camera.far;
      mirrorCam.position.set(pos.x, -pos.y, pos.z);
      mirrorCam.up.set(0, -1, 0);
      mirrorCam.lookAt(REF.set(tgt.x, -tgt.y, tgt.z));
      mirrorCam.projectionMatrix.copy(camera.projectionMatrix);
      mirrorCam.updateMatrixWorld(); mirrorCam.matrixWorldInverse.copy(mirrorCam.matrixWorld).invert();
      texMat.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1)
        .multiply(mirrorCam.projectionMatrix).multiply(mirrorCam.matrixWorldInverse);
      water.visible = false; clip.constant = -0.02;
      dome.position.copy(mirrorCam.position);
      renderer.setRenderTarget(mirrorRT); renderer.clear(); renderer.render(scene, mirrorCam);
      renderer.setRenderTarget(null);
      dome.position.copy(camera.position);
      water.visible = true; clip.constant = 1000;
      renderer.render(scene, camera);
    }

    /* Tự hạ độ phân giải khi máy yếu */
    let slow = 0, frames = 0;
    function frame(now) {
      if (!on) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000 || 0.016); last = now;
      const before = p;
      p += (target - p) * (1 - Math.exp(-dt * (calm ? 30 : 5.5)));
      if (Math.abs(target - p) < 0.0002) p = target;
      if (calm && p === before && !dirty) return;
      if (!calm) { t += dt; sx += (mx - sx) * 0.05; sy += (my - sy) * 0.05; }
      drift += pose() * dt * 7 * (calm ? 0 : 1);
      skyU.uTime.value = t; waterU.uDrift.value = drift % 4000;
      draw(); dirty = false;
      if (++frames > 20 && frames < 400) {
        slow = slow * 0.9 + dt * 0.1;
        if (slow > 0.034 && ratio > 0.8 && frames % 30 === 0) { ratio = Math.max(0.75, ratio * 0.75); resize(); }
      }
    }

    window.addEventListener("resize", resize);
    if (!calm) window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "touch") { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; }
    }, { passive: true });
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); on = false; cancelAnimationFrame(raf); opts.onLost && opts.onLost(); });

    resize();
    return {
      setContent,
      progress(v) { target = v; },
      jump(v) { target = p = v; dirty = true; },
      run(v) {
        if (v === on) return;
        on = v; cancelAnimationFrame(raf);
        if (on) { last = performance.now(); raf = requestAnimationFrame(frame); }
      },
      /* Vẽ đúng một khung hình tại p: dùng khi kiểm tra và khi xuất ảnh */
      still(v, time) { p = target = v; t = time || 0; drift = t * 7; skyU.uTime.value = t; waterU.uDrift.value = drift; pose(); draw(); }
    };
  }

  window.Voyage = { create };
})();
