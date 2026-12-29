import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { clamp, lerp, smoothstep, spring, Easing, createRng } from '/core/runtime/motion.js';
import { lerpColor, INK, CREAM, YEL, MIST, PEACH, LEAF, RED, ORANGE, mat, mesh, box, group, rr, flat, canvasTex, say, pill, tick, cross, card, phone, pop, leave, size, hop, img, person, wave } from './kit.js';

const W = innerWidth, H = innerHeight, tall = H > W;
// ---------- timeline: scene starts, and when each spoken line begins ----------
export const S = { night: 0, mess: 4.3, one: 9.8, teach: 12.9, absent: 20.7, belt: 27, fees: 31.5, parents: 37.4, end: 40.5 };
const DUR = 45.4;
const names = Object.keys(S), endOf = (n) => S[names[names.indexOf(n) + 1]] ?? DUR + 9;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
document.body.append(renderer.domElement);
const top = document.createElement('canvas'); top.width = W; top.height = H; document.body.append(top); const g = top.getContext('2d');
const scene = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(26, W / H, 0.1, 200);
const hemi = new THREE.HemisphereLight(0xffffff, 0xe9dcc6, 1.55), sun = new THREE.DirectionalLight(0xfff3df, 2.5), fill = new THREE.DirectionalLight(0xdbe8ff, 0.5);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 60 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
fill.position.set(-8, 6, 8); scene.add(hemi, sun, sun.target, fill);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({ toneMapped: false })); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.002;
const shade = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShadowMaterial({ opacity: 0.2, color: 0x3b2a18 })); shade.rotation.x = -Math.PI / 2; shade.receiveShadow = true; scene.add(ground, shade);

const world = {}, act = {};
const [logo, family, dash] = await Promise.all([img('logo.png'), img('ph-family.webp'), img('ph-dashboard.webp')]);
await Promise.all(['800 40px Sora', '700 40px Sora', '600 40px Inter', '500 40px Inter', '700 40px Inter'].map((f) => document.fonts.load(f)));
const shot = (im) => canvasTex(900, 1890, (x, w, h) => { x.drawImage(im, 0, 0, im.width, im.width * 2.1, 0, 0, w, h); });
const ready = (tex, ...a) => (tex.paint(...a), tex);

// ---------- 1 + 2: the class ends, then giant paperwork lands around the teacher ----------
{
  const G = (world.night = new THREE.Group()), kids = [], rng = createRng(4);
  const teacher = person(1, { shirt: '#4a5568', belt: '#c0392f', grown: true }); teacher.scale.setScalar(1.42); G.add(teacher);
  const cols = ['#ffffff', '#f5cf3f', '#f08a35', '#2f9a5b', '#2f6fb5', '#7a4a2b'];
  for (let i = 0; i < 6; i++) { const k = person(i, { belt: cols[i] }); k.home = [-2.35 + (i % 3) * 1.55 + (i > 2 ? 0.75 : 0), i > 2 ? 1.75 : 0.65]; kids.push(k); G.add(k); }
  const cover = (label, sub, base, inkc) => ready(canvasTex(800, 1040, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(0, 0, 74, h); pill(x, 170, 190, 540, 330, 18, '#fffdf7'); say(x, label, 440, 325, label.length > 8 ? 92 : 98, INK, 800, 'Sora', 'center'); say(x, sub, 440, 432, 46, '#6b625a', 500, 'Inter', 'center'); }));
  const book = (tex, col, w = 2.5, h = 3.25, d = 0.62) => { const c = box(w, h, d, col, 0.07), p = box(w - 0.12, h - 0.16, d - 0.14, '#fffaf0', 0.02); p.position.x = 0.09; const f = flat(w - 0.02, h - 0.02, 0.06, tex); f.position.z = d / 2 + 0.004; return group(c, p, f); };
  const reg = book(cover('Register', 'Evening batch', '#a83b2c'), '#a83b2c'), fee = book(cover('Fee book', '2026', '#2d5f96'), '#2d5f96');
  const sheets = Array.from({ length: 26 }, (_, i) => { const s = box(1.05, 0.028, 1.4, i % 5 === 2 ? '#fbf0c9' : '#fffdf8', 0.01); s.spot = [(rng() - 0.5) * 0.3 + (i % 2 ? 2.35 : -2.45), 0.02 + Math.floor(i / 2) * 0.034, 1.35 + (rng() - 0.5) * 0.2, (rng() - 0.5) * 0.7]; return s; });
  const asks = ['Is there class today?', 'How did she do?', 'Did you get the fee?'].map((q, i) => card(2.3, 0.62, ready(canvasTex(920, 248, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.beginPath(); x.arc(108, 124, 56, 0, 7); x.fillStyle = [YEL, '#8fb3d9', '#f3a493'][i]; x.fill(); say(x, ['M', 'U', 'S'][i], 108, 127, 56, INK, 700, 'Sora', 'center'); say(x, q, 196, 127, 64, INK, 600); })), { r: 0.2 }));
  const ring = phone(ready(canvasTex(600, 1260, (x, w, h) => { x.fillStyle = '#1f3a2c'; x.fillStyle = '#2c2622'; x.fillRect(0, 0, w, h); x.beginPath(); x.arc(300, 420, 130, 0, 7); x.fillStyle = YEL; x.fill(); say(x, 'M', 300, 426, 130, INK, 700, 'Sora', 'center'); say(x, 'Parent calling', 300, 660, 62, '#fff', 600, 'Inter', 'center'); for (const [c, px] of [[RED, 170], ['#25a35a', 430]]) { x.beginPath(); x.arc(px, 980, 78, 0, 7); x.fillStyle = c; x.fill(); } })), 1.0);
  G.add(reg, fee, ring, ...sheets, ...asks); G.asks = asks;
  act.night = act.mess = (t) => {
    const gone = 2.25;
    kids.forEach((k, i) => { const [x, z] = k.home, a = pop(t, -0.6 + i * 0.05), go = clamp((t - gone - i * 0.05) / 0.75), beat = Math.floor((t + 0.15) / 0.55), u = ((t + 0.15) % 0.55) / 0.55; size(k, a * (go < 1 ? 1 : 0)); k.position.set(x + Easing.easeInCubic(go) * (i % 2 ? 9 : -9), (go > 0 ? Math.abs(Math.sin(go * 9)) * 0.22 : 0), z + 0.5); k.rotation.y = go > 0 ? (i % 2 ? 1.3 : -1.3) * smoothstep(0, 0.2, go) : Math.PI * 0 ; const punch = go > 0 ? 0 : Math.sin(Math.min(u * 1.6, 1) * Math.PI); k.arms.forEach((r, s) => { r.rotation.x = s === beat % 2 ? -1.5 * punch : 0; r.rotation.z = (s ? 1 : -1) * lerp(0.42, 0.1, s === beat % 2 ? punch : 0); }); });
    const sad = smoothstep(4.4, 6, t) * (1 - smoothstep(9.7, 10, t)), into = clamp((t - 12.55) / 0.32), joy = Easing.easeInOutCubic(clamp((t - 9.75) / 0.7)), squash = hop(t, 4.75, -0.05, 0.3) + hop(t, 6.45, -0.05, 0.3);
    teacher.position.set(lerp(0, -2.05, joy), hop(t, 9.75, 0.7, 0.6) + hop(t, 11.0, 0.45) + hop(t, 11.45, 0.45), lerp(lerp(-0.85, 0.35, smoothstep(2.5, 3.6, t)), 0.6, joy)); teacher.rotation.y = joy * 0.3; size(teacher, 1.42 * pop(t, -0.8) * (1 - Easing.easeInCubic(into))); teacher.head.rotation.set(sad * 0.24, Math.sin(t * 2.6) * 0.35 * sad, 0); teacher.scale.y *= 1 + squash;
    wave(teacher, 0, lerp(0.42, 2.55, smoothstep(7.4, 8, t))); wave(teacher, 1, lerp(0.42, 2.55, smoothstep(7.4, 8, t)));
    // Everything on the floor is pulled into the app at the start of scene 3.
    const drop = (o, at, [x, y, z], ry, rz = 0, order = 0) => { const u = clamp((t - at) / 0.32), b = t > at + 0.32 ? Math.exp(-(t - at - 0.32) * 7) * Math.abs(Math.sin((t - at - 0.32) * 14)) * 0.22 : 0, s = clamp((t - 9.95 - order * 0.05) / 0.62), e = Easing.easeInOutCubic(s); o.visible = t > at && s < 1; o.position.set(lerp(x, 0, e), lerp(lerp(9, y, u * u) + b, 2.5, e) + Math.sin(e * Math.PI) * 1.1, lerp(z, -1.0, e)); o.rotation.set(0, ry * (1 - e) + e * 3, rz); o.scale.setScalar(lerp(1, 0.06, e)); };
    drop(reg, 4.42, [-2.35, 1.63, -0.6], 0.38, 0.03, 0); drop(fee, 6.12, [2.35, 1.63, -0.6], -0.38, -0.03, 2);
    sheets.forEach((s, i) => { const [x, y, z, r] = s.spot; drop(s, 2.6 + i * 0.062, [x, y, z], r, 0, i * 0.12); });
    const call = 7.7, sh = t > call ? Math.sin(t * 62) * 0.035 : 0; size(ring, pop(t, call) * leave(t, 10.3)); ring.position.set(0.98, 1.2 + sh, 1.5); ring.rotation.set(-0.12, -0.3, sh * 1.5);
    asks.forEach((a, i) => { size(a, pop(t, 7.95 + i * 0.42) * leave(t, 10.25 + i * 0.05)); a.position.set([-1.15, 1.35, -0.1][i], [3.05, 3.55, 4.2][i] + Math.sin(t * 2 + i) * 0.04, [0.9, 0.7, 0.4][i]); a.rotation.set(0, [0.16, -0.14, 0.04][i], [0.05, -0.05, 0.02][i]); });
  };
  scene.add(G);
}
// ---------- 3: one phone takes it all ----------
{
  const G = (world.one = new THREE.Group()), p = phone(ready(shot(dash)), 2.35), glow = mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.16, 72), YEL); G.add(p, glow); scene.add(G);
  act.one = (t) => { const e = endOf('one'); size(glow, pop(t, 9.75) * leave(t, e)); glow.position.set(0, 0.08, -0.8); const a = pop(t, 9.7, 150, 16) * leave(t, e); size(p, a); p.position.set(0, 0.16 + p.h / 2 * a + 0.06, -0.8); p.rotation.set(-0.05, lerp(-0.75, -0.2, Easing.easeOutCubic(clamp((t - 9.7) / 1.4))) + (t - 11) * 0.03, 0); const hit = hop(t, 10.62, 0.05, 0.3) + hop(t, 10.85, 0.04, 0.25); p.scale.multiplyScalar(1 + hit); };
}
// ---------- 4: the levels change with what you teach ----------
const shades = (n, a, b) => Array.from({ length: n }, (_, i) => lerpColor(a, b, i / (n - 1)));
export const kinds = [
  { at: 0, kit: 'karate', label: 'Karate', word: 'Belts', who: 'Pooja Sharma', now: 'Green belt', cols: ['#ffffff', '#f5cf3f', '#f08a35', '#2f9a5b', '#2f6fb5', '#7a4a2b', '#1c1917'], on: [0, 1, 3, 5], bg: YEL },
  { at: 15.8, kit: 'swim', label: 'Swimming', word: 'Levels', who: 'Arjun Menon', now: 'Improver', cols: shades(5, '#bfe3f0', '#18638a'), on: [0, 1, 2, 4], bg: MIST },
  { at: 16.6, kit: 'music', label: 'Music', word: 'Grades', who: 'Meera Patel', now: 'Grade 5', cols: shades(8, '#f7d6d0', '#9e2a22'), on: [0, 2, 4, 6], bg: PEACH },
  { at: 17.32, kit: 'tuition', label: 'Tuition', word: 'Marks', who: 'Tarun Gupta', now: '80.9%', cols: shades(6, '#e2d6c2', '#6e5434'), hs: [1.2, 1.8, 1.5, 2.3, 2.8, 3.3], on: [0, 1, 3, 5], bg: CREAM },
];
const kindAt = (t) => kinds.reduce((n, k, i) => (t >= k.at ? i : n), 0);
{
  const G = (world.teach = new THREE.Group()); scene.add(G);
  const blocks = Array.from({ length: 8 }, () => { const b = mesh(new RoundedBoxGeometry(1, 1, 1, 4, 0.05), mat('#fff', 0.5)); G.add(b); return b; });
  const folk = [0, 1, 2, 4].map((i) => { const k = person(i); G.add(k); return k; });
  const shirts = { karate: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'], swim: ['#2f6fb5', '#f0592a', '#f2c14b', '#18638a'], music: ['#9e2a22', '#f2c14b', '#ffffff', '#2f6fb5'], tuition: ['#2f6fb5', '#f0592a', '#ffffff', '#f2c14b'] };
  const note = () => { const m = mat('#9e2a22', 0.35), a = mesh(new THREE.SphereGeometry(0.13, 20, 16), m, -0.17, 0, 0), b = a.clone(); b.position.x = 0.21; b.position.y = 0.06; a.scale.y = b.scale.y = 0.78; return group(a, b, mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.56, 10), m, -0.06, 0.28, 0), mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.56, 10), m, 0.32, 0.34, 0), (() => { const k = box(0.43, 0.1, 0.06, '#9e2a22', 0.02); k.position.set(0.13, 0.59, 0); k.rotation.z = 0.155; return k; })()); };
  const notes = [note(), note(), note()]; G.add(...notes);
  const tex = canvasTex(900, 1890, (x, w, h, k) => {
    x.fillStyle = CREAM; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(0, 0, w, 190); x.drawImage(logo, 50, 46, 100, 100); say(x, k.label, 180, 98, 60, INK, 700, 'Sora');
    say(x, k.word, 56, 310, 118, INK, 800, 'Sora'); pill(x, 50, 420, 800, 640, 44, '#fff'); const n = k.cols.length, bw = 700 / n; k.cols.forEach((c, i) => { const bh = k.hs ? k.hs[i] * 122 : 90 + i * (330 / (n - 1)); pill(x, 100 + i * bw, 970 - bh, bw - 12, bh, 10, c, c === '#ffffff' ? '#d8d0c4' : null); });
    say(x, 'Students', 56, 1150, 50, '#6b625a', 600); [[k.who, k.now, 1], ['Kabir Rao', '', 0], ['Riya Das', '', 0]].forEach(([a, b, on], i) => { pill(x, 50, 1210 + i * 210, 800, 184, 36, '#fff', on ? LEAF : null); x.beginPath(); x.arc(142, 1302 + i * 210, 52, 0, 7); x.fillStyle = CREAM; x.fill(); say(x, a.split(' ').map((q) => q[0]).join(''), 142, 1305 + i * 210, 42, INK, 700, 'Inter', 'center'); say(x, a, 222, 1303 + i * 210 - (on ? 28 : 0), 50, INK, 700); if (on) say(x, b, 222, 1338 + i * 210, 44, LEAF, 600); else pill(x, 640, 1288 + i * 210, 150, 28, 14, '#e6dfd3'); });
  });
  const p = phone(tex, 1.95); G.add(p); let shown = -1;
  act.teach = (t) => {
    const s0 = S.teach, e = endOf('teach'), n = kindAt(t), k = kinds[n], prev = kinds[Math.max(0, n - 1)], u = n ? clamp(spring(t - k.at, { stiffness: 170, damping: 16 }), 0, 1.2) : 1, out = leave(t, e);
    const H0 = (q, i) => (i < q.cols.length ? q.hs?.[i] ?? 0.42 + i * (2.9 / (q.cols.length - 1)) : 0), wide = (q) => 5.6 / q.cols.length, X = (q, i) => -3.35 + (i + 0.5) * wide(q);
    blocks.forEach((b, i) => { const h = lerp(H0(prev, i), H0(k, i), u) * pop(t, s0 + 0.05 + i * 0.07) * out; b.visible = h > 0.03; b.scale.set(lerp(wide(prev), wide(k), clamp(u)) - 0.06, Math.max(h, 0.01), 1.25); b.position.set(i < k.cols.length ? lerp(i < prev.cols.length ? X(prev, i) : X(k, i), X(k, i), clamp(u)) : X(prev, i), h / 2, 0); b.material.color.set(lerpColor(prev.cols[Math.min(i, prev.cols.length - 1)], k.cols[Math.min(i, k.cols.length - 1)], clamp(u * 1.4))); });
    folk.forEach((f, i) => { const kit = k.kit, at = lerp(X(prev, prev.on[i]), X(k, k.on[i]), clamp(u)), y = lerp(H0(prev, prev.on[i]), H0(k, k.on[i]), clamp(u)); size(f, 1.08 * pop(t, s0 + 0.55 + i * 0.12) * out); f.position.set(at, y * out + hop(t, k.at + i * 0.03, n ? 0.65 : 0, 0.42) + Math.max(0, Math.sin(t * 5 + i * 1.7)) * 0.035, 0.1); f.kit(kit); f.shirt.color.set(shirts[kit][i]); f.belt.color.set(k.cols[k.on[i]]); f.rotation.y = 0.12; const up = kit === 'music' || kit === 'tuition' ? 2.5 + Math.sin(t * 9 + i) * 0.18 : 0.45 + Math.sin(t * 6 + i) * 0.1; wave(f, 1, up); wave(f, 0, kit === 'swim' ? 1.2 + Math.sin(t * 8 + i) * 0.4 : 0.42); });
    notes.forEach((o, i) => { size(o, k.kit === 'music' ? pop(t, k.at + 0.08 + i * 0.08) : 0); o.position.set(-2.6 + i * 1.7, 2.35 + i * 0.75 + Math.sin(t * 4 + i * 2) * 0.12, 0.35); o.rotation.z = Math.sin(t * 5 + i) * 0.18; });
    if (shown !== n) { tex.paint(k); shown = n; }
    const a = pop(t, s0 + 0.35, 150, 16) * out, spin = n ? 1 - Easing.easeOutCubic(clamp((t - k.at) / 0.5)) : 0; size(p, a); p.position.set(3.85, p.h / 2 * a + 0.09, 0.55); p.rotation.set(-0.04, -0.32 + spin * 0.7, 0);
  };
}
// ---------- 5: tap who is missing ----------
{
  const G = (world.absent = new THREE.Group()); scene.add(G); const tapT = 22.1, msgT = 23.75;
  const who = ['Tarun Gupta', 'Shruti Nair', 'Kabir Varghese', 'Riya Das', 'Yash Nair'], cols = ['#f0592a', '#2f6fb5', '#f2c14b', '#c0392f', '#7b5ea7', '#2f9a5b'];
  const spots = Array.from({ length: 6 }, (_, i) => { const d = mesh(new THREE.CylinderGeometry(0.52, 0.55, 0.1, 44), '#ffffff', -3.5 + (i % 3) * 1.62 + (i > 2 ? 0.81 : 0), 0.05, i > 2 ? 1.35 : -0.75); G.add(d); return d; });
  const kids = spots.map((d, i) => { const k = person(i, { shirt: cols[i] }); k.kit('plain'); if (i !== 4) G.add(k); return k; });
  const bad = (() => { const m = mat(RED, 0.4), a = new THREE.Group(); for (const r of [0.785, -0.785]) { const b = box(0.75, 0.17, 0.17, m, 0.07); b.material = m; b.rotation.z = r; a.add(b); } return a; })(); G.add(bad);
  const tex = canvasTex(900, 1890, (x, w, h, on) => {
    x.fillStyle = CREAM; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(0, 0, w, 170); say(x, 'Class XI · Morning', 56, 90, 54, INK, 600); say(x, 'Attendance', 56, 290, 104, INK, 800, 'Sora'); pill(x, 50, 390, 800, 1330, 44, '#fff'); say(x, on > 0.5 ? '10' : '11', 100, 490, 84, INK, 800, 'Sora'); say(x, '/11 present', 215, 498, 52, '#6b625a', 500);
    who.forEach((n, i) => { const y = 690 + i * 218, a = i === 1 ? on : 0; x.fillStyle = `rgba(253,235,232,${a})`; x.fillRect(50, y - 108, 800, 216); x.fillStyle = '#ebe4d9'; x.fillRect(50, y - 109, 800, 3); say(x, n, 90, y, 48, INK, 700); pill(x, 520, y - 50, 290, 100, 50, a > 0.5 ? RED : '#fff', a > 0.5 ? null : '#d8d0c4'); if (a > 0.5) cross(x, 574, y, 28, '#fff', 8); else tick(x, 574, y, 28, LEAF, 8); say(x, a > 0.5 ? 'Absent' : 'Present', 610, y + 2, 44, a > 0.5 ? '#fff' : INK, 600); });
  });
  const p = phone(tex, 2.25); G.add(p); const finger = group(mesh(new THREE.TorusGeometry(0.2, 0.035, 12, 40), ORANGE)); finger.children[0].castShadow = false; G.add(finger);
  const bub = card(3.0, 1.18, ready(canvasTex(1200, 472, (x, w, h) => { x.fillStyle = '#dcf5cf'; x.fillRect(0, 0, w, h); say(x, 'To Shruti’s parent', 70, 100, 58, LEAF, 700); say(x, 'Shruti is absent from', 70, 215, 74, INK, 600); say(x, 'class today.', 70, 305, 74, INK, 600); say(x, 'Ready to send', 1130, 405, 48, '#4c5b45', 500, 'Inter', 'right'); })), { r: 0.22, side: '#dcf5cf' }); G.add(bub); let last = -1;
  act.absent = (t) => {
    const s0 = S.absent, e = endOf('absent'), out = leave(t, e), on = smoothstep(tapT, tapT + 0.12, t);
    spots.forEach((d, i) => { size(d, pop(t, s0 + i * 0.05) * out); d.material.color.set(i === 4 ? lerpColor('#ffffff', '#f3a493', on) : '#ffffff'); });
    kids.forEach((k, i) => { if (i === 4) return; const d = spots[i]; size(k, 1.22 * pop(t, s0 + 0.2 + i * 0.07) * out); k.position.set(d.position.x, 0.1 + Math.max(0, Math.sin(t * 4.6 + i * 1.3)) * 0.03 + hop(t, s0 + 0.7 + i * 0.06, 0.18), d.position.z); k.rotation.y = 0.2; k.head.rotation.y = smoothstep(22.5, 23, t) * clamp((spots[4].position.x - d.position.x) * 0.5, -0.7, 0.7); wave(k, 1, 0.42 + (t < 22 ? smoothstep(s0 + 0.5 + i * 0.05, s0 + 0.75 + i * 0.05, t) * 2 * (1 - smoothstep(21.75, 22.05, t)) : 0)); });
    size(bad, pop(t, tapT + 0.12) * out); bad.position.set(spots[4].position.x, 0.62 + Math.sin(t * 3) * 0.05, spots[4].position.z); bad.rotation.y = Math.sin(t * 1.4) * 0.35;
    const v = Math.round(on); if (v !== last) { tex.paint(v); last = v; }
    const a = pop(t, s0 + 0.15, 150, 16) * out; size(p, a); p.position.set(2.75, p.h / 2 * a + 0.09, 0.3); p.rotation.set(-0.03, -0.2, 0); p.scale.multiplyScalar(1 - hop(t, tapT, 0.018, 0.22));
    const ft = clamp((t - tapT + 0.55) / 0.5), fd = clamp((t - tapT) / 0.4); finger.visible = t > tapT - 0.55 && fd < 1; finger.position.set(lerp(4.2, 3.15, Easing.easeOutCubic(ft)), lerp(1.1, 2.62, Easing.easeOutCubic(ft)), 0.7); finger.rotation.y = -0.2; finger.scale.setScalar(ft < 1 ? 1 : 1 + fd * 1.3); finger.children[0].material.transparent = true; finger.children[0].material.opacity = 1 - fd;
    const m = pop(t, msgT, 150, 14), fly = Easing.easeOutCubic(clamp((t - msgT) / 0.6)); size(bub, m * out); bub.position.set(lerp(2.6, -1.35, fly), lerp(2.4, 3.5, fly) + Math.sin(t * 2.2) * 0.04, lerp(0.4, 1.5, fly)); bub.rotation.set(0, 0.1, 0.03);
  };
}
// ---------- 6: four skills, then the next belt ----------
{
  const G = (world.belt = new THREE.Group()); scene.add(G); const cols = ['#ffffff', '#f5cf3f', '#f08a35', '#2f9a5b'], hs = [0.45, 0.95, 1.5, 2.05], up = 30.05;
  const bl = cols.map((c, i) => { const b = mesh(new RoundedBoxGeometry(1.75, 1, 1.9, 4, 0.05), mat(c, 0.5)); b.position.x = -2.9 + i * 1.82; G.add(b); return b; });
  const kid = person(2, { belt: cols[1] }); G.add(kid);
  const skills = ['Stances & blocks', 'Punches & kicks', 'Kata', 'Sparring'].map((s, i) => { const tex = canvasTex(1000, 250, (x, w, h, on) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); pill(x, 50, 65, 120, 120, 30, on ? LEAF : '#fff', on ? null : '#b9afa2'); if (on) tick(x, 110, 125, 54); say(x, s, 215, 128, 76, INK, 700); }); tex.paint(false); const c = card(2.55, 0.64, tex, { r: 0.14 }); c.tex = tex; c.on = false; G.add(c); return c; });
  const rng = createRng(9), bits = Array.from({ length: 70 }, (_, i) => { const b = box(0.11, 0.11, 0.025, [ORANGE, YEL, '#2f6fb5', '#ffffff', '#c0392f'][i % 5], 0.01); b.v = [(rng() - 0.5) * 6, 4 + rng() * 4, (rng() - 0.5) * 4, rng() * 9]; G.add(b); return b; });
  act.belt = (t) => {
    const s0 = S.belt, e = endOf('belt'), out = leave(t, e);
    bl.forEach((b, i) => { const h = hs[i] * pop(t, s0 + i * 0.07) * out; b.visible = h > 0.02; b.scale.y = Math.max(h, 0.01); b.position.y = h / 2; });
    skills.forEach((c, i) => { const at = 28.0 + i * 0.36, on = t > at; if (on !== c.on) { c.tex.paint(on); c.on = on; } size(c, pop(t, s0 + 0.3 + i * 0.07) * out * (1 + hop(t, at, 0.12, 0.25))); c.position.set(tall ? (i % 2 ? 1.35 : -1.45) : i % 2 ? 1.75 : -1.05, (tall ? 5.0 : 4.75) - Math.floor(i / 2) * 0.82, 0.2); c.rotation.y = 0.05; });
    const u = clamp((t - up) / 0.55), x = lerp(bl[1].position.x, bl[2].position.x, Easing.easeInOutQuad ? Easing.easeInOutQuad(u) : u), y = lerp(hs[1], hs[2], u); size(kid, 1.32 * pop(t, s0 + 0.25) * out); kid.position.set(x, y * out + hop(t, up, 0.95, 0.55) + Math.max(0, Math.sin(t * 5)) * 0.03, 0.25); kid.rotation.y = u > 0 && u < 1 ? u * Math.PI * 2 : 0; kid.belt.color.set(u > 0.5 ? cols[2] : cols[1]);
    const cheer = smoothstep(up + 0.3, up + 0.6, t); wave(kid, 0, lerp(0.42, 2.6 + Math.sin(t * 14) * 0.15, cheer)); wave(kid, 1, lerp(0.42, 2.6 - Math.sin(t * 14) * 0.15, cheer)); const kick = t < 29.4 && t > 28 ? Math.sin(((t - 28) % 0.36) / 0.36 * Math.PI) : 0, sd = Math.floor((t - 28) / 0.36) % 2; if (t < up) kid.arms.forEach((r, s) => { r.rotation.x = s === sd ? -1.5 * kick : 0; });
    const b = t - up - 0.5; bits.forEach((o) => { o.visible = b > 0 && b < 1.6 && out > 0.5; if (!o.visible) return; o.position.set(bl[2].position.x + o.v[0] * b * 0.8, Math.max(0.05, hs[2] + 1.3 + o.v[1] * b - 6.2 * b * b), 0.3 + o.v[2] * b * 0.7); o.rotation.set(o.v[3] + b * 9, b * 7, o.v[3]); });
  };
}
// ---------- 7: invoices for everyone; the unpaid ones step forward ----------
{
  const G = (world.fees = new THREE.Group()); scene.add(G); const late = [1, 6, 8], people = ['Tarun', 'Rahul', 'Meera', 'Kabir', 'Pooja', 'Arjun', 'Yash', 'Riya', 'Pranav', 'Shruti'], amt = ['4,500', '4,500', '1,200', '1,200', '1,200', '4,500', '5,000', '1,200', '4,500', '4,500'];
  const cal = card(1.9, 2.0, ready(canvasTex(760, 800, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = ORANGE; x.fillRect(0, 0, w, 210); say(x, 'December', 380, 112, 92, '#fff', 700, 'Sora', 'center'); say(x, '1', 380, 505, 420, INK, 800, 'Sora', 'center'); })), { r: 0.16, d: 0.3 }); G.add(cal);
  const inv = people.map((n, i) => { const bad = late.includes(i), tex = canvasTex(600, 760, (x, w, h, st) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); say(x, 'INVOICE', 60, 92, 46, '#8a8178', 700); x.drawImage(logo, 450, 44, 96, 96); say(x, n, 60, 235, 84, INK, 700, 'Sora'); for (const [y, q] of [[330, 480], [380, 360]]) pill(x, 60, y, q, 20, 10, '#ebe4d9'); say(x, `₹${amt[i]}`, 60, 500, 104, INK, 800, 'Sora'); if (st) { pill(x, 54, 600, bad ? 330 : 250, 108, 26, bad ? RED : '#dff1e5'); if (bad) say(x, 'Overdue', 219, 656, 62, '#fff', 700, 'Inter', 'center'); else { tick(x, 110, 654, 38, LEAF, 11); say(x, 'Paid', 150, 656, 62, LEAF, 700); } } }); tex.paint(0); const c = card(1.24, 1.57, tex, { r: 0.08, d: 0.05 }); Object.assign(c, { tex, bad, st: 0 }); G.add(c); return c; });
  act.fees = (t) => {
    const s0 = S.fees, e = endOf('fees'), out = leave(t, e); size(cal, 1.5 * pop(t, s0 + 0.05) * (1 + hop(t, 32.45, 0.12, 0.3)) * (1 - Easing.easeInCubic(clamp((t - 32.68) / 0.3)))); cal.position.set(0, 2.1, -0.6); cal.rotation.y = -0.2 + (t - s0) * 0.12;
    inv.forEach((c, i) => { const at = 32.65 + i * 0.12, u = Easing.easeOutCubic(clamp((t - at) / 0.6)), col = i % 5, row = Math.floor(i / 5), step = c.bad ? Easing.easeOutBack ? Easing.easeOutBack(clamp((t - 35.9 - late.indexOf(i) * 0.13) / 0.5)) : 0 : 0, st = t > 34.6 + i * 0.07 && !c.bad ? 1 : c.bad && t > 35.9 + late.indexOf(i) * 0.13 ? 1 : 0; if (st !== c.st) { c.tex.paint(st); c.st = st; }
      c.visible = t > at && out > 0.01; const X = -2.98 + col * 1.49, Y = row ? 1.02 : 2.86; c.position.set(lerp(-0.1, X, u), lerp(2.3, Y, u) + Math.sin(u * Math.PI) * 0.9, lerp(-0.2, 0, u) + step * 0.55); c.rotation.set(0, (1 - u) * 3 + step * 0.0, (1 - u) * 0.5 + step * Math.sin(t * 5 + i) * 0.02); c.scale.setScalar(Math.max(0.01, lerp(0.3, 1, u) * out * (1 + step * 0.05)));
      const dim = smoothstep(35.8, 36.3, t) * (c.bad ? 0 : 1); c.face.material.color.setScalar(1 - dim * 0.13); });
  };
}
// ---------- 8: parents ----------
{
  const G = (world.parents = new THREE.Group()); scene.add(G); const p = phone(ready(shot(family)), 2.45), mum = person(1, { shirt: '#f0592a' }), dad = person(3, { shirt: '#2f6fb5', bun: false }), kid = person(2, { belt: '#f5cf3f', bun: false }); mum.kit('plain'); dad.kit('plain'); G.add(p, mum, dad, kid);
  const chips = [['Next class', 'Tomorrow, 5:00 PM', '#fff'], ['Attendance', '78%', '#fff']].map(([a, b], i) => card(i ? 1.6 : 2.5, 0.92, ready(canvasTex(i ? 640 : 1000, 368, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); say(x, a, 60, 110, 58, '#6b625a', 600); say(x, b, 60, 230, i ? 120 : 88, i ? LEAF : INK, 800, 'Sora'); })), { r: 0.16 })); G.add(...chips);
  act.parents = (t) => { const s0 = S.parents, e = endOf('parents'), out = leave(t, e), a = pop(t, s0, 150, 16) * out; size(p, a); p.position.set(0.95, p.h / 2 * a + 0.09, -0.3); p.rotation.set(-0.03, -0.24 + (t - s0) * 0.025, 0);
    [[mum, -1.75, 0.35, 1.72], [dad, -3.0, -0.25, 1.85], [kid, -0.85, 1.35, 1.08]].forEach(([q, x, z, k], i) => { size(q, k * pop(t, s0 + 0.15 + i * 0.12) * out); q.position.set(x, Math.max(0, Math.sin(t * 5 + i * 2)) * 0.035 + (i === 2 ? hop(t, 38.7, 0.45) + hop(t, 39.15, 0.4) : 0), z); q.rotation.y = 0.42; q.head.rotation.y = 0.2; }); wave(kid, 0, 2.5 + Math.sin(t * 12) * 0.2); wave(kid, 1, 2.5 - Math.sin(t * 12) * 0.2); wave(mum, 1, 1.5);
    chips.forEach((c, i) => { size(c, tall && !i ? 0 : pop(t, 38.15 + i * 0.3) * out); c.position.set(i ? (tall ? 2.75 : 3.05) : 3.5, i ? 2.35 : 3.75, 0.5); c.rotation.set(0, -0.14, i ? -0.03 : 0.02); }); };
}
// ---------- 9: the class, happy ----------
{
  const G = (world.end = new THREE.Group()); scene.add(G); const kits = ['karate', 'swim', 'plain', 'tuition', 'karate', 'plain', 'swim'], sh = ['#ffffff', '#2f6fb5', '#c0392f', '#f2c14b', '#ffffff', '#7b5ea7', '#f0592a'], bl = ['#f5cf3f', '#fff', '#fff', '#fff', '#2f6fb5'];
  const all = kits.map((k, i) => { const q = person(i, { shirt: sh[i], belt: bl[i] || '#fff' }); q.kit(k); G.add(q); return q; }), tch = person(1, { shirt: '#4a5568', belt: '#c0392f' }); G.add(tch);
  act.end = (t) => { const s0 = S.end; all.forEach((q, i) => { size(q, pop(t, s0 + 0.15 + i * 0.09)); const x = (i - 3) * 1.12; q.position.set(x, hop(t, s0 + 0.7 + i * 0.09, 0.4) + Math.abs(Math.sin(t * 4.4 + i * 0.8)) * 0.1, 0.9 - Math.abs(i - 3) * 0.12); q.rotation.y = -x * 0.07; wave(q, i % 2, 2.4 + Math.sin(t * 9 + i) * 0.3); }); size(tch, 1.75 * pop(t, s0 + 0.05)); tch.position.set(0, 0, -0.7); wave(tch, 0, 2.3 + Math.sin(t * 7) * 0.2); wave(tch, 1, 2.3 - Math.sin(t * 7) * 0.2); };
}

// ---------- camera: [look x, look y, distance, height angle, side angle] wide / tall ----------
const views = {
  night: [[0, 1.05, 12.6, 0.2, -0.1], [0, 1.4, 21, 0.24, -0.06]], mess: [[0, 2.05, 16.3, 0.13, 0.05], [0, 2.1, 23.2, 0.14, 0.03]], one: [[-0.5, 2.5, 14.2, 0.09, 0.12], [-0.35, 3.05, 20.5, 0.09, 0.06]],
  teach: [[0.6, 2.25, 19, 0.13, 0.14], [0.35, 1.95, 28, 0.16, 0.1]], absent: [[0.05, 2.25, 17, 0.17, 0.08], [0, 2.2, 25.5, 0.2, 0.04]], belt: [[0, 2.6, 16.8, 0.14, 0.1], [0, 2.5, 25, 0.15, 0.05]],
  fees: [[0, 1.95, 15.6, 0.07, 0.1], [0, 2, 23.5, 0.1, 0.05]], parents: [[0.6, 2.55, 17.6, 0.1, 0.08], [0.1, 2.3, 23.5, 0.1, 0.05]], end: [[0, 0.95, 12.8, 0.14, 0], [0, 1.0, 23.4, 0.15, 0]],
};
const bgs = [[0, YEL], [2.3, YEL], [3.5, '#2b2521'], [9.75, '#2b2521'], [10.35, CREAM], [12.7, CREAM], [13.1, YEL], [15.75, YEL], [15.95, MIST], [16.55, MIST], [16.75, PEACH], [17.28, PEACH], [17.5, CREAM], [20.5, CREAM], [20.9, MIST], [26.8, MIST], [27.2, '#fbf0c9'], [31.3, '#fbf0c9'], [31.7, CREAM], [37.2, CREAM], [37.6, PEACH], [40.3, PEACH], [40.8, '#ffffff'], [99, '#ffffff']];
const bgAt = (t) => { const i = Math.max(0, bgs.findIndex(([s]) => s > t) - 1), [a, A] = bgs[i], [b, B] = bgs[i + 1]; return A === B ? A : lerpColor(A, B, clamp((t - a) / (b - a))); };

// ---------- words on screen: [from, to, lines, options]; each line has its own start ----------
const N = null;
const titles = [
  [0.3, 2.35, [[0.3, 'You teach'], [0.7, 'all evening.']]], [2.6, 4.45, [[2.6, 'Then the'], [2.85, 'paperwork'], [3.25, 'starts.']]],
  [4.55, 9.8, [[4.6, 'A register.'], [6.25, 'A fee book.'], [7.8, 'Parents calling.']]],
  [10.2, 12.85, [[10.2, 'Put it all in'], [11.0, 'one app.']], { brand: 11.45 }],
  [13.0, 20.6, [[13.05, 'Choose what'], [13.45, 'you teach.']], { chips: 13.9 }],
  [21.0, 26.9, [[21.7, 'Tap who'], [21.95, 'is missing.']], { sub: [23.95, 'A message to each', 'parent is ready.'] }],
  [27.2, 31.4, [[27.25, 'Tick each skill.'], [28.95, 'See who is ready'], [29.4, 'for the next belt.']]],
  [31.8, 37.3, [[31.85, 'Every month,'], [32.75, 'invoices are'], [33.2, 'made for you.']], { sub: [35.6, 'See who hasn’t paid.'] }],
  [37.7, 40.4, [[37.75, 'Parents see it'], [38.6, 'on their own'], [38.95, 'phone.']]],
];
const boxes = [];
function words(t) {
  boxes.length = 0; const u = tall ? W / 1080 : W / 1920, fs = (tall ? 98 : 104) * u, lh = fs * 1.08, x0 = tall ? W / 2 : 112 * u, al = tall ? 'center' : 'left';
  const put = (s, x, y, sz, col, at, end, wt = 800, fam = 'Sora') => { const a = Easing.easeOutCubic(clamp((t - at) / 0.38)) * (1 - clamp((t - end + 0.22) / 0.22)); if (a <= 0) return; g.globalAlpha = a; g.font = `${wt} ${sz}px ${fam}`; g.letterSpacing = fam === 'Sora' ? `${-0.045 * sz}px` : '-0.2px'; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y + (1 - a) * sz * 0.45); const w = g.measureText(s).width; boxes.push([s, al === 'center' ? x - w / 2 : x, y - sz / 2, w, sz]); g.globalAlpha = 1; g.letterSpacing = '0px'; };
  for (const [from, to, lines, o = {}] of titles) {
    if (t < from || t > to) continue; const dark = t > 2.9 && t < 10.05, col = dark ? '#ffffff' : INK, extra = o.brand ? 1.9 : o.chips ? (tall ? 1.3 : 2.75) : o.sub ? (o.sub.length - 1) * 0.72 + 0.5 : 0;
    let y = tall ? 118 * u : H / 2 - ((lines.length - 1) * lh + extra * lh) / 2;
    lines.forEach(([at, s], i) => put(s, x0, y + i * lh, fs, col, at, to)); y += (lines.length - 1) * lh;
    if (o.sub) o.sub.slice(1).forEach((s, i) => put(tall ? s : s, x0, y + lh * 1.2 + i * fs * 0.68, fs * 0.52, '#4a433d', o.sub[0] + i * 0.12, to, 600, 'Inter'));
    if (o.brand) { const a = pop(t, o.brand) * (1 - clamp((t - to + 0.22) / 0.22)), s = 118 * u, by = y + lh * 1.65; g.font = `800 ${fs * 0.62}px Sora`; g.letterSpacing = `${-0.03 * fs * 0.62}px`; const tw = g.measureText('Power My Tutor').width; const bx = tall ? W / 2 - (tw + s * 1.2) / 2 : x0; if (a > 0) { g.globalAlpha = clamp(a); g.drawImage(logo, bx + s / 2 - (s * a) / 2, by - (s * a) / 2, s * a, s * a); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Power My Tutor', bx + s * 1.2, by); boxes.push(['Power My Tutor', bx + s * 1.2, by - 30, tw, 60]); g.globalAlpha = 1; } g.letterSpacing = '0px'; }
    if (o.chips) { const n = kindAt(t), cw = (tall ? 236 : 330) * u, ch = (tall ? 88 : 96) * u, gap = 18 * u, bx = tall ? (W - cw * 4 - gap * 3) / 2 : x0, by = y + lh * (tall ? 0.95 : 1.05); kinds.forEach((k, i) => { const a = pop(t, o.chips + i * 0.08) * (1 - clamp((t - to + 0.22) / 0.22)), started = t > 14.95, on = started && i === n, cx = bx + (tall ? i : i % 2) * (cw + gap) + cw / 2, cy = by + (tall ? 0 : Math.floor(i / 2) * (ch + gap)) + ch / 2, z = Math.max(0, a) * (on ? 1 + hop(t, Math.max(k.at, 14.95), 0.1, 0.25) : 1); if (z <= 0.01) return; g.save(); g.globalAlpha = clamp(a); g.translate(cx, cy); g.scale(z, z); g.beginPath(); g.roundRect(-cw / 2, -ch / 2, cw, ch, 16 * u); g.fillStyle = on ? INK : '#fff'; g.fill(); g.font = `600 ${(tall ? 40 : 44) * u}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = on ? '#fff' : INK; g.fillText(k.label, 0, 3 * u); g.restore(); }); }
  }
  if (t > S.end) { // closing card, centred above the class
    const a = pop(t, 40.75, 170, 17), s = (tall ? 150 : 132) * u; g.font = `800 ${(tall ? 88 : 96) * u}px Sora`; g.letterSpacing = `${-4 * u}px`; const tw = g.measureText('Power My Tutor').width, full = tw + s * 1.18, bx = W / 2 - full / 2, by = (tall ? 200 : 150) * u;
    if (a > 0) { g.globalAlpha = clamp(a); g.drawImage(logo, bx + s / 2 - (s * a) / 2, by - (s * a) / 2, s * a, s * a); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('Power My Tutor', bx + s * 1.18, by + 4 * u); boxes.push(['end name', bx, by - s / 2, full, s]); }
    g.letterSpacing = '0px'; const line = (str, y, at, sz, wt, col) => { const q = Easing.easeOutCubic(clamp((t - at) / 0.4)); g.globalAlpha = q; g.font = `${wt} ${sz}px Inter`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(str, W / 2, y + (1 - q) * 24 * u); };
    line('Free for 5 days. No card needed.', by + (tall ? 170 : 142) * u, 41.2, (tall ? 52 : 50) * u, 600, '#4a433d'); g.globalAlpha = 1;
  }
}
function frame(t) {
  t = clamp(t, 0, DUR); const cur = names.filter((n) => S[n] <= t).at(-1);
  world.night.visible = t < S.teach; world.one.visible = t > 9.6 && t < S.teach; for (const n of ['teach', 'absent', 'belt', 'fees', 'parents', 'end']) world[n].visible = cur === n;
  if (world.night.visible) act.night(t); if (world.one.visible) act.one(t); if (!['night', 'mess', 'one'].includes(cur)) act[cur](t);
  // Camera glides from one view to the next, and always drifts a little.
  const i = names.indexOf(cur), pick = (n) => views[n][tall ? 1 : 0], a = pick(names[Math.max(0, i - 1)]), b = pick(cur), k = i ? Easing.easeInOutCubic(clamp((t - S[cur] + 0.1) / 0.9)) : 1, v = b.map((q, j) => lerp(a[j], q, k)), age = t - S[cur];
  const dist = v[2] * (1 - Math.min(age, 9) * 0.006), sa = v[4] - 0.03 + Math.min(age, 9) * 0.012; cam.position.set(v[0] + Math.sin(sa) * Math.cos(v[3]) * dist, v[1] + Math.sin(v[3]) * dist, Math.cos(sa) * Math.cos(v[3]) * dist); cam.lookAt(v[0], v[1], 0);
  const sx = cur === 'end' ? lerp(0.205, 0, k) : 0.205, sy = tall ? 0.13 : cur === 'end' ? lerp(0.02, 0.17, k) : 0.02; cam.setViewOffset(W, H, tall ? 0 : -W * sx, -H * sy, W, H);
  const bg = bgAt(t), night = smoothstep(2.4, 3.4, t) * (1 - smoothstep(9.8, 10.4, t)); scene.background = null; renderer.setClearColor(bg); ground.material.color.set(bg);
  const eve = 1 - smoothstep(2.4, 3.4, t); sun.position.set(lerp(6, 10, eve), lerp(13, 6.5, eve), lerp(9, 7, eve)); sun.intensity = lerp(2.4, 2.9, night); sun.color.set(lerpColor('#fff6ea', '#ffc98a', Math.max(eve * 0.6, night * 0.55))); hemi.intensity = lerp(1.6, 1.2, night); fill.intensity = lerp(0.55, 0.25, night); shade.material.opacity = lerp(0.17, 0.5, night);
  renderer.render(scene, cam); g.clearRect(0, 0, W, H); words(t);
}
window.DUR = DUR; window.seekTo = (t) => { frame(t); return boxes.map((b) => [...b]); };
frame(0); frame(14); frame(1); window.READY = true;
if (!new URLSearchParams(location.search).has('capture')) { const t0 = performance.now(); const go = () => { frame(((performance.now() - t0) / 1000) % DUR); requestAnimationFrame(go); }; go(); }
