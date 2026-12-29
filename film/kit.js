// The clay models and drawing helpers, shared by the film (film.js) and the still pictures (pictures.js).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, spring, Easing } from '/core/runtime/motion.js';

export const lerpColor = (a, b, t) => '#' + new THREE.Color(a).convertLinearToSRGB().lerp(new THREE.Color(b).convertLinearToSRGB(), t).getHexString(THREE.LinearSRGBColorSpace);
export const INK = '#1c1917', CREAM = '#f5f1ea', YEL = '#f2c14b', MIST = '#dfe7f1', PEACH = '#fbdcd4', LEAF = '#127a42', RED = '#b3261e', ORANGE = '#f0592a';

// ---------- helpers ----------
export const mat = (color, rough = 0.62) => new THREE.MeshPhysicalMaterial({ color, roughness: rough, clearcoat: 0.18, clearcoatRoughness: 0.5 });
export const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
export const box = (w, h, d, c, r = 0.06) => mesh(new RoundedBoxGeometry(w, h, d, 4, r), c);
export const group = (...k) => { const o = new THREE.Group(); o.add(...k); return o; };
export const rr = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI); return s; };
export const flat = (w, h, r, tex) => { const q = new THREE.ShapeGeometry(rr(w, h, r), 16), p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return new THREE.Mesh(q, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); };
export const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16; const paint = (...a) => { x.clearRect(0, 0, w, h); x.textBaseline = 'middle'; draw(x, w, h, ...a); tex.needsUpdate = true; }; tex.paint = paint; return tex; };
export const say = (x, s, px, py, size, col = INK, wt = 600, fam = 'Inter', al = 'left') => { x.font = `${wt} ${size}px ${fam}`; x.fillStyle = col; x.textAlign = al; x.fillText(s, px, py); };
export const pill = (x, px, py, w, h, r, col, line) => { x.beginPath(); x.roundRect(px, py, w, h, r); if (col) { x.fillStyle = col; x.fill(); } if (line) { x.strokeStyle = line; x.lineWidth = 3; x.stroke(); } };
export const tick = (x, cx, cy, s, col = '#fff', lw = s * 0.28) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx - s * 0.55, cy); x.lineTo(cx - s * 0.12, cy + s * 0.42); x.lineTo(cx + s * 0.6, cy - s * 0.42); x.stroke(); };
export const cross = (x, cx, cy, s, col = '#fff', lw = s * 0.28) => { x.strokeStyle = col; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - s / 2, cy - s / 2); x.lineTo(cx + s / 2, cy + s / 2); x.moveTo(cx + s / 2, cy - s / 2); x.lineTo(cx - s / 2, cy + s / 2); x.stroke(); };
/** A thick card standing in the world, with a picture on its front. */
export const card = (w, h, tex, { r = 0.12, d = 0.09, side = '#ffffff' } = {}) => { const b = mesh(new THREE.ExtrudeGeometry(rr(w, h, r), { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 12 }), side); b.position.z = -d; const f = flat(w, h, r, tex); f.position.z = 0.016; const o = group(b, f); o.face = f; return o; };
export const phone = (tex, w = 2.1) => { const h = w * 2.1, r = w * 0.15, b = mesh(new THREE.ExtrudeGeometry(rr(w + 0.12, h + 0.12, r + 0.05), { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 20 }), mat('#1c1917', 0.3)); b.position.z = -0.14; const f = flat(w, h, r, tex); f.position.z = 0.036; const o = group(b, f); o.h = h; return o; };
export const pop = (t, at, k = 210, d = 17) => (t < at ? 0 : spring(t - at, { stiffness: k, damping: d }));
export const leave = (t, end, len = 0.22) => 1 - Easing.easeInCubic(clamp((t - (end - len)) / len));
export const size = (o, v) => { o.visible = v > 0.002; o.scale.setScalar(Math.max(v, 0.002)); };
export const hop = (t, at, h = 0.5, len = 0.42) => { const u = (t - at) / len; return u > 0 && u < 1 ? 4 * h * u * (1 - u) : 0; };
export const img = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; });

// ---------- people ----------
export const bodyGeo = new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.345, 0.03], [0.345, 0.09], [0.3, 0.34], [0.245, 0.58], [0.17, 0.72], [0.08, 0.78], [0, 0.79]].map(([x, y]) => new THREE.Vector2(x, y)), 40);
export const SKIN = ['#dba377', '#c98d62', '#ecbb92', '#b57c54', '#e2ae84'], HAIR = ['#1f1713', '#2b1c14', '#17120f'];
export function person(i = 0, { shirt = '#ffffff', belt = '#ffffff', grown = false, bun = i % 2 === 1 } = {}) {
  const o = new THREE.Group(), sm = mat(shirt, 0.75), bm = mat(belt, 0.6), skin = mat(SKIN[i % 5], 0.6), hair = mat(HAIR[i % 3], 0.8);
  const body = mesh(bodyGeo, sm), head = new THREE.Group(); head.position.y = 1.0;
  head.add(mesh(new THREE.SphereGeometry(0.265, 36, 28), skin));
  const hr = mesh(new THREE.SphereGeometry(0.283, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), hair); hr.position.set(0, 0.03, -0.025); hr.rotation.x = -0.38; head.add(hr);
  if (bun) head.add(mesh(new THREE.SphereGeometry(0.115, 20, 16), hair, 0, 0.24, -0.2));
  for (const s of [-1, 1]) { const e = mesh(new THREE.SphereGeometry(0.034, 14, 14), mat('#17120f', 0.2), s * 0.095, 0, 0.247); e.castShadow = false; head.add(e); }
  const smile = mesh(new THREE.TorusGeometry(0.066, 0.013, 8, 20, Math.PI * 0.8), mat('#5b2a1e'), 0, -0.07, 0.262); smile.rotation.z = Math.PI * 1.1; smile.castShadow = false; head.add(smile);
  const arms = [-1, 1].map((s) => { const a = new THREE.Group(); a.position.set(s * 0.19, 0.66, 0); a.add(mesh(new THREE.CapsuleGeometry(0.07, 0.25, 6, 14), sm, 0, -0.17, 0), mesh(new THREE.SphereGeometry(0.072, 16, 14), skin, 0, -0.36, 0)); a.rotation.z = s * 0.42; o.add(a); return a; });
  const sash = new THREE.Group(); sash.position.y = 0.36; const band = mesh(new THREE.TorusGeometry(0.292, 0.04, 14, 44), bm); band.rotation.x = Math.PI / 2; band.scale.z = 1.5; sash.add(band, mesh(new RoundedBoxGeometry(0.11, 0.1, 0.07, 3, 0.03), bm, 0, 0, 0.32));
  for (const s of [-1, 1]) { const tl = mesh(new RoundedBoxGeometry(0.062, 0.2, 0.03, 3, 0.012), bm, s * 0.055, -0.12, 0.345); tl.rotation.set(-0.12, 0, s * 0.3); sash.add(tl); }
  const lapel = new THREE.Group(); for (const s of [-1, 1]) { const l = mesh(new RoundedBoxGeometry(0.04, 0.31, 0.02, 2, 0.008), mat('#dcd6cb'), s * 0.055, 0.57, 0.228); l.rotation.set(-0.3, 0, s * -0.36); lapel.add(l); }
  const swim = mesh(new THREE.SphereGeometry(0.29, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.46), mat(['#2f6fb5', '#f0592a', '#f2c14b'][i % 3], 0.35)); swim.position.y = 0.04; swim.rotation.x = -0.25;
  const ring = mesh(new THREE.TorusGeometry(0.4, 0.12, 18, 44), mat(['#f0592a', '#f2c14b', '#ffffff'][i % 3], 0.35), 0, 0.36, 0); ring.rotation.x = Math.PI / 2;
  const grad = group(mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.13, 28), INK, 0, 0.23, 0), (() => { const b = box(0.62, 0.035, 0.62, INK, 0.015); b.position.y = 0.31; b.rotation.y = 0.4; return b; })(), mesh(new THREE.SphereGeometry(0.04, 10, 10), ORANGE, 0.27, 0.22, 0.1)); grad.rotation.x = -0.12;
  head.add(swim, grad); o.add(body, head, sash, lapel, ring);
  Object.assign(o, { head, arms, sash, lapel, swim, ring, grad, shirt: sm, belt: bm, hr });
  o.kit = (k) => { sash.visible = lapel.visible = k === 'karate'; swim.visible = ring.visible = k === 'swim'; hr.visible = k !== 'swim'; grad.visible = k === 'tuition'; };
  o.kit(grown ? 'karate' : 'karate'); return o;
}
export const wave = (p, side, a) => { p.arms[side].rotation.z = (side ? 1 : -1) * a; };
