/* =========================================================
   Капитал Без Суеты — 3D-дерево капитала (Three.js)
   Подгружается лениво из story.js, когда блок «Дерево капитала» близко к экрану.
   Прогресс истории 0…1 читается из window.treeProgress.
   ========================================================= */
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const box = document.getElementById('tsScene');
const canvas = document.getElementById('tsGl');

const MOBILE = matchMedia('(max-width: 900px)').matches || Math.min(screen.width, screen.height) < 600;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- рендерер ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
let DPR = Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2);
renderer.setPixelRatio(DPR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;          // тени пересчитываем сами — не каждый кадр

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.75;
pmrem.dispose();

const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 100);

/* ---------- свет: утро → полдень → золотой час ---------- */
const hemi = new THREE.HemisphereLight(0xfff4e2, 0x2a2018, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
sun.castShadow = true;
const SM = MOBILE ? 1024 : 2048;
sun.shadow.mapSize.set(SM, SM);
Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 5.2, bottom: -1.6, near: 1, far: 18 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.025;
scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0xbfe3d4, 0.9);
rim.position.set(-4, 3, -3.5);
scene.add(rim);
const SUN_KEYS = [                        // p, цвет, сила, азимут
  [0.0, new THREE.Color(0xdfe8ff), 2.1, -0.6],
  [0.45, new THREE.Color(0xfff3e0), 2.7, 0.35],
  [1.0, new THREE.Color(0xffc27a), 2.5, 1.0],
];

/* ---------- утилиты ---------- */
let seed = 20261202;
const R = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const seg = (p, a, b) => clamp((p - a) / (b - a));
const eout = t => 1 - (1 - t) ** 3;
const ein = t => t * t * t;
const eio = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const back = t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };   // с перелётом
const lerp = (a, b, t) => a + (b - a) * t;

function canvasTex(w, h, draw, color = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/* ---------- текстуры (рисуются кодом — без загрузки файлов) ---------- */
const soilTex = canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#3b2a1e'; g.fillRect(0, 0, w, h);
  const cols = ['#2a1c13', '#33241a', '#4a3526', '#563f2d', '#24180f', '#5f4733'];
  for (let i = 0; i < 4200; i++) {
    g.fillStyle = cols[(R() * cols.length) | 0];
    g.globalAlpha = 0.35 + R() * 0.6;
    g.beginPath(); g.arc(R() * w, R() * h, 0.8 + R() * 5.5, 0, 7); g.fill();
  }
  g.globalAlpha = 0.5;
  for (let i = 0; i < 500; i++) { g.fillStyle = R() < 0.5 ? '#8a7158' : '#a08a70'; g.fillRect(R() * w, R() * h, 1.2, 1.2); }
  g.globalAlpha = 1;
});
soilTex.repeat.set(3, 3);
const soilBump = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#777'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const v = (R() * 255) | 0; g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.arc(R() * w, R() * h, 0.7 + R() * 3.2, 0, 7); g.fill();
  }
}, false);
soilBump.repeat.set(3, 3);

const barkTex = canvasTex(128, 256, (g, w, h) => {
  g.fillStyle = '#5b4434'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const x = R() * w, l = 20 + R() * 90, y = R() * h;
    g.strokeStyle = R() < 0.5 ? 'rgba(40,28,20,.55)' : 'rgba(130,105,85,.35)';
    g.lineWidth = 0.6 + R() * 2.2;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (R() - 0.5) * 6, y + l / 3, x + (R() - 0.5) * 6, y + (2 * l) / 3, x + (R() - 0.5) * 4, y + l); g.stroke();
  }
});
barkTex.repeat.set(1, 2);
const barkBump = canvasTex(128, 256, (g, w, h) => {
  g.fillStyle = '#888'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) {
    const x = R() * w, l = 30 + R() * 120, y = R() * h;
    g.strokeStyle = R() < 0.6 ? '#222' : '#ddd'; g.lineWidth = 1 + R() * 2.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - 0.5) * 5, y + l); g.stroke();
  }
}, false);
barkBump.repeat.set(1, 2);

const leafTex = canvasTex(128, 256, (g, w, h) => {
  const path = new Path2D();
  path.moveTo(w / 2, h * 0.98);
  path.bezierCurveTo(w * 0.02, h * 0.72, w * 0.08, h * 0.22, w / 2, h * 0.02);
  path.bezierCurveTo(w * 0.92, h * 0.22, w * 0.98, h * 0.72, w / 2, h * 0.98);
  const gr = g.createLinearGradient(0, 0, w, 0);
  gr.addColorStop(0, '#c9d6bf'); gr.addColorStop(0.5, '#f4f8ef'); gr.addColorStop(1, '#b8c8ac');
  g.fillStyle = gr; g.fill(path);
  g.save(); g.clip(path);
  g.strokeStyle = 'rgba(90,110,70,.55)'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(w / 2, h * 0.98); g.lineTo(w / 2, h * 0.05); g.stroke();
  g.lineWidth = 1.4;
  for (let i = 1; i < 8; i++) {
    const y = h * (0.9 - i * 0.1);
    g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w * 0.3, y - 12, w * 0.12, y - 26); g.stroke();
    g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w * 0.7, y - 12, w * 0.88, y - 26); g.stroke();
  }
  g.restore();
});
leafTex.wrapS = leafTex.wrapT = THREE.ClampToEdgeWrapping;

const emblemBump = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#fff'; g.lineWidth = 7;
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.43, 0, 7); g.stroke();
  g.lineWidth = 2.5; g.setLineDash([3, 6]);
  g.beginPath(); g.arc(w / 2, h / 2, w * 0.37, 0, 7); g.stroke();
  g.setLineDash([]);
  g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(w / 2, h * 0.76); g.lineTo(w / 2, h * 0.3); g.stroke();
  g.fillStyle = '#fff';
  const leaf = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.35, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.35, 0, 0); g.fill(); g.restore(); };
  for (let i = 0; i < 4; i++) { const y = h * (0.66 - i * 0.1), s = 52 - i * 7; leaf(w / 2, y, -2.4, s); leaf(w / 2, y, -0.74, s); }
  leaf(w / 2, h * 0.3, -1.57, 34);
}, false);

const dotTex = canvasTex(64, 64, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,240,200,.85)'); gr.addColorStop(1, 'rgba(255,220,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});

/* ---------- общее время для шейдеров ---------- */
const uTime = { value: 0 };

/* ---------- материалы ---------- */
const gold = new THREE.MeshStandardMaterial({ color: 0xe2b260, metalness: 1, roughness: 0.27 });
const goldFace = new THREE.MeshStandardMaterial({ color: 0xe8bb6a, metalness: 1, roughness: 0.3, bumpMap: emblemBump, bumpScale: 3 });
const goldFruit = new THREE.MeshStandardMaterial({ color: 0xe6b862, metalness: 1, roughness: 0.22, emissive: 0x6b4510, emissiveIntensity: 0.35 });
const soilMat = new THREE.MeshStandardMaterial({ map: soilTex, bumpMap: soilBump, bumpScale: 2.2, roughness: 1 });
const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, bumpMap: barkBump, bumpScale: 1.6, roughness: 0.88, color: 0xd8c8b8 });
const leafMat = new THREE.MeshStandardMaterial({ map: leafTex, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.62, metalness: 0 });
const leafDepth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex, alphaTest: 0.45 });

// трепет листьев на ветру — считается на видеокарте, процессор не нагружает
const flutter = shader => {
  shader.uniforms.uTime = uTime;
  shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
      float ph = dot(instanceMatrix[3].xyz, vec3(3.1, 1.7, 2.3));
      float k = position.y;
      transformed.z += sin(uTime * 2.3 + ph) * 0.16 * k * k;
      transformed.x += sin(uTime * 1.6 + ph * 1.37) * 0.07 * k;
    #endif`);
};
if (!REDUCE) { leafMat.onBeforeCompile = flutter; leafDepth.onBeforeCompile = flutter; }

/* ---------- земля ---------- */
const MR = 1.35, MH = 0.46;
const moundY = r => (r >= MR ? 0 : MH * (1 - (r / MR) ** 2) ** 1.35);
{
  const geo = new THREE.CircleGeometry(MR * 1.04, MOBILE ? 72 : 128);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const r = Math.hypot(v.x, v.z), a = Math.atan2(v.z, v.x);
    const n = 0.018 * Math.sin(a * 7 + r * 9) + 0.012 * Math.sin(a * 13 - r * 17) + (R() - 0.5) * 0.012;
    v.y = Math.max(0, moundY(r) + n * (1 - r / (MR * 1.04)));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const mound = new THREE.Mesh(geo, soilMat);
  mound.castShadow = mound.receiveShadow = true;
  scene.add(mound);

  const cn = MOBILE ? 260 : 520;
  const clumps = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), soilMat, cn);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler();
  for (let i = 0; i < cn; i++) {
    const r = Math.sqrt(R()) * MR * (R() < 0.85 ? 0.97 : 1.12), a = R() * Math.PI * 2, sz = 0.006 + R() ** 3 * 0.03;
    p.set(Math.cos(a) * r, moundY(r) + sz * 0.15, Math.sin(a) * r);
    e.set(R() * 6, R() * 6, R() * 6); q.setFromEuler(e);
    s.set(sz, sz * (0.45 + R() * 0.35), sz * (0.8 + R() * 0.4));
    clumps.setMatrixAt(i, m.compose(p, q, s));
  }
  clumps.castShadow = clumps.receiveShadow = true;
  scene.add(clumps);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.001;
  floor.receiveShadow = true;
  scene.add(floor);
}

/* ---------- дерево ---------- */
const UP = new THREE.Vector3(0, 1, 0), XA = new THREE.Vector3(1, 0, 0);
const MAXD = MOBILE ? 6 : 7;
const BASE = new THREE.Vector3(0, moundY(0) - 0.03, 0);
const branches = [], tips = [];
function grow(base, dir, len, r, d, t0) {
  branches.push({ d, base: base.clone(), dir: dir.clone(), len, r, t0, q: new THREE.Quaternion().setFromUnitVectors(UP, dir) });
  const tip = base.clone().addScaledVector(dir, len);
  if (d >= MAXD) { tips.push({ p: tip, dir: dir.clone(), t: t0 + 1 }); return; }
  const n = d === 0 ? 3 : R() < 0.38 ? 3 : 2;
  const az0 = R() * Math.PI * 2;
  const ref = Math.abs(dir.y) < 0.9 ? UP : XA;
  for (let i = 0; i < n; i++) {
    const spread = (d < 2 ? 0.4 : 0.5) + R() * 0.32;
    const perp = new THREE.Vector3().crossVectors(dir, ref).normalize()
      .applyAxisAngle(dir, az0 + (i * Math.PI * 2) / n + (R() - 0.5) * 0.7);
    const nd = dir.clone().applyAxisAngle(perp, spread).lerp(UP, 0.2).normalize();
    grow(tip, nd, len * (d < 2 ? 0.8 : 0.71) * (0.94 + R() * 0.12), r * 0.68, d + 1, t0 + 0.85);
  }
}
grow(BASE, new THREE.Vector3(0.04, 1, 0.02).normalize(), 0.85, 0.1, 0, 0);
const TT = Math.max(...branches.map(b => b.t0)) + 1;

const treeGroup = new THREE.Group();
scene.add(treeGroup);

const bGeo = new THREE.CylinderGeometry(0.69, 1, 1, MOBILE ? 7 : 10, 1);
bGeo.translate(0, 0.5, 0);
const bMesh = new THREE.InstancedMesh(bGeo, barkMat, branches.length);
bMesh.castShadow = bMesh.receiveShadow = true;
bMesh.frustumCulled = false;
treeGroup.add(bMesh);

// листья: на кончиках и вдоль тонких веток
const lGeo = new THREE.PlaneGeometry(0.55, 1, 1, 4);
lGeo.translate(0, 0.5, 0);
{ const p = lGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, 0.16 * y * y); } lGeo.computeVertexNormals(); }
const GREENS = ['#2c6a3b', '#357740', '#3f8446', '#4b8f48', '#5a9b4e', '#6aa857', '#7cb463', '#3a7a52'].map(c => new THREE.Color(c));
const YOUNG = new THREE.Color('#b5dc7a');
const tmpE = new THREE.Euler();
const leaves = [];
const addLeaf = (pos, tt, sz) => {
  tmpE.set((R() - 0.5) * 2.8, R() * Math.PI * 2, (R() - 0.5) * 2.8);
  leaves.push({ p: pos, q: new THREE.Quaternion().setFromEuler(tmpE), s: sz * (0.75 + R() * 0.5),
    dl: clamp((tt / TT) * 0.55 + R() * 0.45), c: GREENS[(R() * GREENS.length) | 0].clone().offsetHSL(0, 0, (R() - 0.5) * 0.07) });
};
const LPT = MOBILE ? 9 : 11, LS = MOBILE ? 0.2 : 0.17;
for (const t of tips)
  for (let k = 0; k < LPT; k++)
    addLeaf(t.p.clone().add(new THREE.Vector3(R() - 0.5, R() - 0.35, R() - 0.5).multiplyScalar(0.36).addScaledVector(t.dir, 0.06)), t.t, LS);
for (const b of branches) if (b.d >= MAXD - 2)
  for (let k = 0; k < (MOBILE ? 2 : 3); k++)
    addLeaf(b.base.clone().addScaledVector(b.dir, b.len * (0.3 + R() * 0.7)).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.16)), b.t0 + 1, LS * 0.9);
const lMesh = new THREE.InstancedMesh(lGeo, leafMat, leaves.length);
lMesh.customDepthMaterial = leafDepth;
lMesh.castShadow = lMesh.receiveShadow = true;
lMesh.frustumCulled = false;
leaves.forEach((l, i) => lMesh.setColorAt(i, YOUNG));
treeGroup.add(lMesh);

// плоды-монеты
const cGeo = new THREE.CylinderGeometry(1, 1, 0.16, 28);
cGeo.rotateX(Math.PI / 2);
const fruits = tips.filter(() => R() < (MOBILE ? 0.2 : 0.13)).map(t => ({
  p: t.p.clone().addScaledVector(new THREE.Vector3(t.p.x, 0, t.p.z).normalize(), 0.14).add(new THREE.Vector3((R() - 0.5) * 0.1, -0.12 - R() * 0.08, (R() - 0.5) * 0.1)),
  a: R() * Math.PI * 2, sp: 0.4 + R() * 0.5, dl: R(), sw: R() * 6,
}));
const fMesh = new THREE.InstancedMesh(cGeo, goldFruit, fruits.length);
fMesh.castShadow = true; fMesh.frustumCulled = false;
treeGroup.add(fMesh);

// «урожай»: в самом конце несколько монет срываются и падают на землю
const harvest = fruits.slice(0, MOBILE ? 4 : 6).map((f, i) => {
  const a = R() * Math.PI * 2, r = 0.55 + R() * 0.55;
  return { from: f.p, to: new THREE.Vector3(Math.cos(a) * r, moundY(r) + 0.012, Math.sin(a) * r), dl: i / 8, rx: (R() - 0.5) * 0.5 };
});
const hMesh = new THREE.InstancedMesh(cGeo, goldFruit, harvest.length);
hMesh.castShadow = true; hMesh.frustumCulled = false;
scene.add(hMesh);

// главная монета
const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.034, 72), [gold, goldFace, goldFace]);
coin.castShadow = true;
scene.add(coin);
const coinLand = new THREE.Vector3(0.24, moundY(0.24) + 0.012, 0.1);

// кольцо от удара монеты о землю
const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 64), new THREE.MeshBasicMaterial({ color: 0xe4b273, transparent: true, opacity: 0, depthWrite: false }));
ring.rotation.x = -Math.PI / 2;
ring.position.set(coinLand.x, coinLand.y + 0.02, coinLand.z);
scene.add(ring);

/* ---------- золотые искры: живут в шейдере ---------- */
const NM = MOBILE ? 140 : 300;
const mGeo = new THREE.BufferGeometry();
{
  const pos = new Float32Array(NM * 3), sd = new Float32Array(NM * 4);
  for (let i = 0; i < NM; i++) {
    const a = R() * Math.PI * 2, r = 0.15 + Math.sqrt(R()) * 2.1;
    pos.set([Math.cos(a) * r, 0.3 + R() * 3.6, Math.sin(a) * r], i * 3);
    sd.set([R(), R(), 0.5 + R(), R()], i * 4);
  }
  mGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  mGeo.setAttribute('seed', new THREE.BufferAttribute(sd, 4));
}
const uMotes = { value: 0 }, uPx = { value: 1 }, uHero = { value: 1 };
const mMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.NormalBlending,
  uniforms: { uTime, uAmt: uMotes, uPx, uHero, map: { value: dotTex } },
  vertexShader: `
    attribute vec4 seed; uniform float uTime, uPx, uHero; varying float vA;
    void main() {
      vec3 p = position;
      float t = uTime * (0.05 + seed.x * 0.06) + seed.y;
      p.y = mod(p.y + t * 1.2, 3.9) + 0.25;
      p.x += sin(uTime * 0.6 + seed.y * 20.0) * 0.12;
      p.z += cos(uTime * 0.5 + seed.x * 20.0) * 0.12;
      // в начале искры собираются вокруг монеты
      vec3 coinP = vec3(0.0, 1.0, 0.0) + normalize(position - vec3(0.0, 1.8, 0.0)) * (0.3 + seed.x * 0.45);
      coinP.y += sin(uTime * 1.3 + seed.y * 9.0) * 0.08;
      p = mix(p, coinP, uHero);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float tw = 0.55 + 0.45 * sin(uTime * (1.5 + seed.z * 2.0) + seed.y * 30.0);
      vA = tw * smoothstep(0.25, 0.7, p.y) * smoothstep(4.3, 3.4, p.y);
      vA *= mix(1.0, step(seed.w, 0.28), uHero);            // у монеты — лишь редкие искры
      gl_PointSize = (0.035 + seed.z * 0.05) * (1.0 - 0.35 * uHero) * uPx / -mv.z;
    }`,
  fragmentShader: `
    uniform sampler2D map; uniform float uAmt; varying float vA;
    void main() {
      vec4 c = texture2D(map, gl_PointCoord);
      gl_FragColor = vec4(mix(vec3(0.95, 0.74, 0.36), vec3(1.0, 0.93, 0.7), c.r), c.a * vA * uAmt);
    }`,
});
const motes = new THREE.Points(mGeo, mMat);
motes.frustumCulled = false;
motes.renderOrder = 2;
scene.add(motes);

/* ---------- обновление сцены по прогрессу ---------- */
const M = new THREE.Matrix4(), S = new THREE.Vector3(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), E = new THREE.Euler();
const C = new THREE.Color(), ZERO = new THREE.Vector3(), HOVER = new THREE.Vector3();
let lastTP = -1, lastLP = -1, shadowDirty = true;

function updateTree(p, time) {
  // ветви: растут по очереди и с возрастом становятся толще
  const tp = seg(p, 0.16, 0.74);
  if (tp !== lastTP) {
    const girth = 0.3 + 0.7 * eout(tp), tt = tp * TT;
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i], l = eout(clamp(tt - b.t0));
      if (l <= 0) S.set(0, 0, 0); else S.set(b.r * girth, b.len * l, b.r * girth);
      bMesh.setMatrixAt(i, M.compose(b.base, b.q, S));
    }
    bMesh.instanceMatrix.needsUpdate = true;
    lastTP = tp; shadowDirty = true;
  }
  // листья: разворачиваются из бутона и темнеют от молодого салатового к зрелому
  const lp = seg(p, 0.48, 0.84);
  if (lp !== lastLP) {
    for (let i = 0; i < leaves.length; i++) {
      const L = leaves[i], age = seg(lp, L.dl * 0.62, L.dl * 0.62 + 0.38);
      const s = back(clamp(age * 1.25)) * L.s;
      if (age <= 0) { S.set(0, 0, 0); lMesh.setMatrixAt(i, M.compose(ZERO, L.q, S)); }
      else { S.set(s * eout(clamp(age * 1.6 - 0.25)), s, s); lMesh.setMatrixAt(i, M.compose(L.p, L.q, S)); }
      lMesh.setColorAt(i, C.copy(YOUNG).lerp(L.c, eio(seg(age, 0.25, 1))));
    }
    lMesh.instanceMatrix.needsUpdate = true;
    lMesh.instanceColor.needsUpdate = true;
    lastLP = lp; shadowDirty = true;
  }
  // плоды: появляются с «пружинкой», качаются как маятник и поблёскивают, вращаясь
  const fp = seg(p, 0.78, 0.94);
  for (let i = 0; i < fruits.length; i++) {
    const f = fruits[i], t = seg(fp, f.dl * 0.6, f.dl * 0.6 + 0.4);
    const s = back(t) * 0.095;
    const sw = REDUCE ? 0 : Math.sin(time * 1.4 + f.sw) * 0.18;
    E.set(sw * 0.4, f.a + (REDUCE ? 0 : time * f.sp), sw); Q.setFromEuler(E);
    S.set(s, s, s);
    P.copy(f.p); P.x += sw * 0.03;
    fMesh.setMatrixAt(i, M.compose(t > 0 ? P : ZERO, Q, S));
  }
  fMesh.instanceMatrix.needsUpdate = true;
  // урожай: монеты срываются и падают на землю, подпрыгнув
  const hp = seg(p, 0.92, 1);
  for (let i = 0; i < harvest.length; i++) {
    const h = harvest[i], t = seg(hp, h.dl, h.dl + 0.55);
    if (t <= 0) { S.set(0, 0, 0); hMesh.setMatrixAt(i, M.compose(ZERO, Q, S)); continue; }
    const fall = ein(clamp(t / 0.75)), bounce = t > 0.75 ? Math.sin(((t - 0.75) / 0.25) * Math.PI) * 0.06 : 0;
    P.lerpVectors(h.from, h.to, fall); P.y += bounce;
    E.set(lerp(0, -Math.PI / 2 + h.rx, eout(t)), t * 8, 0); Q.setFromEuler(E);
    S.setScalar(0.095);
    hMesh.setMatrixAt(i, M.compose(P, Q, S));
  }
  hMesh.instanceMatrix.needsUpdate = true;

  // монета: парит → падает → лежит в земле
  const fall = ein(seg(p, 0.075, 0.16)), settle = eout(seg(p, 0.15, 0.2));
  HOVER.set(0, 1.0 + (REDUCE ? 0 : Math.sin(time * 1.6) * 0.04), 0);
  coin.position.lerpVectors(HOVER, coinLand, fall);
  coin.position.y -= settle * 0.035;
  const spin = REDUCE ? 0.6 : time * 0.9;
  coin.rotation.set(lerp(Math.PI / 2, -0.28, eout(seg(p, 0.1, 0.18))), lerp(spin, 0.4, fall), lerp(0, 0.15, fall));
  if (fall < 1) shadowDirty = true;

  // удар о землю: расходящееся золотое кольцо
  const rp = seg(p, 0.158, 0.24);
  ring.scale.setScalar(0.05 + eout(rp) * 0.9);
  ring.material.opacity = rp > 0 && rp < 1 ? (1 - rp) * 0.55 : 0;
  ring.visible = ring.material.opacity > 0.001;

  // искры: вокруг монеты в начале, редкие при росте, много — когда дерево плодоносит
  uHero.value = 1 - eout(seg(p, 0.07, 0.17));
  uMotes.value = Math.max(0.85 * (1 - seg(p, 0.06, 0.18)), 0.25 + 0.75 * eio(seg(p, 0.74, 0.95)));

  // ветер
  const grown = eout(tp);
  if (!REDUCE) {
    treeGroup.rotation.z = Math.sin(time * 0.9) * 0.012 * grown + Math.sin(time * 2.1) * 0.003 * grown;
    treeGroup.rotation.x = Math.sin(time * 0.7 + 1.3) * 0.008 * grown;
  }

  // свет: утро → полдень → золотой час
  let k = 1; while (k < SUN_KEYS.length - 1 && p > SUN_KEYS[k][0]) k++;
  const [p0, c0, i0, a0] = SUN_KEYS[k - 1], [p1, c1, i1, a1] = SUN_KEYS[k], st = eio(seg(p, p0, p1));
  sun.color.copy(c0).lerp(c1, st);
  sun.intensity = lerp(i0, i1, st);
  const az = lerp(a0, a1, st);
  sun.position.set(Math.sin(az) * 4.4, 6.5, Math.cos(az) * 4.4);
}

/* ---------- камера с инерцией ---------- */
const bb = new THREE.Box3();
for (const l of leaves) bb.expandByPoint(l.p);
for (const t of tips) bb.expandByPoint(t.p);
const crownR = Math.max(bb.max.x, -bb.min.x, bb.max.z, -bb.min.z) + 0.15;
const topY = bb.max.y + 0.12;
const v0 = { halfW: 1.0, halfH: 0.75, cy: 0.72, az: -0.42, el: 0.2 };
const v1 = { halfW: Math.max(crownR, MR), halfH: topY / 2 + 0.08, cy: topY / 2 - 0.05, az: 0.38, el: 0.2 };
const mouse = { x: 0, y: 0 };
addEventListener('pointermove', e => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });
const cam = { pos: new THREE.Vector3(), look: new THREE.Vector3(), ready: false };
const tPos = new THREE.Vector3(), tLook = new THREE.Vector3();

function updateCamera(p, time, dt) {
  const k = eio(seg(p, 0.06, 0.8));
  const halfW = lerp(v0.halfW, v1.halfW, k), halfH = lerp(v0.halfH, v1.halfH, k), cy = lerp(v0.cy, v1.cy, k);
  const drift = REDUCE ? 0 : Math.sin(time * 0.11) * 0.06;            // едва заметный «облёт» сам по себе
  const az = lerp(v0.az, v1.az, k) + drift + (REDUCE ? 0 : mouse.x * 0.22);
  const el = lerp(v0.el, v1.el, k) + (REDUCE ? 0 : mouse.y * 0.06);
  const vf = THREE.MathUtils.degToRad(camera.fov) / 2, hf = Math.atan(Math.tan(vf) * camera.aspect);
  const portrait = camera.aspect < 0.9;
  const dist = portrait
    ? Math.max(halfH / Math.tan(vf), (halfW * 0.72) / Math.tan(hf)) * 0.97
    : Math.max(halfH / Math.tan(vf), halfW / Math.tan(hf)) * 1.1 + halfW * 0.5;
  tPos.set(Math.sin(az) * Math.cos(el) * dist, cy + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist);
  tLook.set(0, cy, 0);
  const a = !cam.ready || REDUCE ? 1 : 1 - Math.exp(-dt * 5);         // плавное «догоняние»
  cam.pos.lerp(tPos, a); cam.look.lerp(tLook, a); cam.ready = true;
  camera.position.copy(cam.pos);
  camera.lookAt(cam.look);
  return cam.pos.distanceToSquared(tPos) > 1e-6;
}

/* ---------- размер ---------- */
function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  uPx.value = h * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  dirty = true; cam.ready = false;
}
new ResizeObserver(resize).observe(canvas);

/* ---------- цикл: рисуем только когда блок виден ---------- */
let visible = true, dirty = true, lastP = -1, raf = 0, last = performance.now(), frameN = 0;
const clock = new THREE.Clock();
// адаптивное качество: если кадры тяжёлые — снижаем разрешение, потом убираем тени листьев
const perf = { n: 0, sum: 0, level: 0 };
function adapt(ms) {
  if (window.KBS_FIXED_QUALITY) return;            // для отладки: не менять качество
  perf.n++; perf.sum += ms;
  if (perf.n < 45) return;
  const avg = perf.sum / perf.n; perf.n = 0; perf.sum = 0;
  if (avg > 24 && perf.level === 0) { perf.level = 1; DPR = Math.max(1, DPR * 0.7); renderer.setPixelRatio(DPR); resize(); }
  else if (avg > 24 && perf.level === 1) { perf.level = 2; lMesh.castShadow = false; shadowDirty = true; }
  else if (avg > 30 && perf.level === 2) { perf.level = 3; renderer.shadowMap.enabled = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); }
}

function frame(now) {
  raf = 0;
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  const p = typeof window.treeProgress === 'number' ? window.treeProgress : 0;
  const time = clock.getElapsedTime();
  uTime.value = time;
  updateTree(p, time);
  const moving = updateCamera(p, time, dt);
  if (!REDUCE || p !== lastP || dirty || moving) {
    frameN++;
    // тени: при изменении дерева — сразу, а ради ветра — через кадр
    if (renderer.shadowMap.enabled && (shadowDirty || (!REDUCE && frameN % 2 === 0))) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; }
    renderer.render(scene, camera);
    lastP = p; dirty = false;
    if (!REDUCE && dt > 0.004 && dt < 0.1) adapt(dt * 1000);   // интервал между кадрами = реальная плавность
  }
  if (visible && !document.hidden) loop();
}
function loop() { if (!raf) raf = requestAnimationFrame(frame); }
new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { last = performance.now(); loop(); } }, { rootMargin: '100px' }).observe(box);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); loop(); } });
addEventListener('scroll', loop, { passive: true });

resize();
updateTree(0, 0);
updateCamera(0, 0, 0);
// шейдеры компилируются параллельно, не подвешивая страницу
try { await renderer.compileAsync(scene, camera); } catch (e) { renderer.compile(scene, camera); }
renderer.shadowMap.needsUpdate = true;
renderer.render(scene, camera);
box.classList.add('ready');
window.tree3d = { ready: true, leaves: leaves.length, branches: branches.length, perf };
document.dispatchEvent(new Event('tree3d:ready'));
loop();
