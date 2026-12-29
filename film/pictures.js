// Still pictures for the eight tools: one thing to look at in each, and no words.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { INK, YEL, MIST, LEAF, RED, ORANGE, mat, mesh, box, group, canvasTex, pill, tick, card, phone, person, wave } from './kit.js';

const W = innerWidth, H = innerHeight;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
document.body.append(renderer.domElement);
const cam = new THREE.PerspectiveCamera(24, W / H, 0.1, 200);
await document.fonts.load('800 40px Sora');

const paint = (w, h, draw) => { const t = canvasTex(w, h, (x) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); draw(x); }); t.paint(); return t; };
const lines = (x, rows, col = '#e3dbce') => rows.forEach(([px, py, w, h = 34]) => pill(x, px, py, w, h, h / 2, col));
const put = (o, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); return o; };
const kid = (i, shirt, kit = 'plain', belt) => { const k = person(i, { shirt, belt }); k.kit(kit); return k; };
/** A thick green disc with a white tick: the same "done" sign as the rest of the site. */
const done = (r = 0.5) => { const d = mesh(new THREE.CylinderGeometry(r, r, 0.16, 56), mat(LEAF, 0.4)); d.rotation.x = Math.PI / 2; const a = box(r * 0.52, r * 0.2, 0.1, '#ffffff', 0.04), b = box(r * 1.02, r * 0.2, 0.1, '#ffffff', 0.04); put(a, -r * 0.33, -r * 0.1, 0.1, 0, 1, 0, -0.785); put(b, r * 0.16, r * 0.05, 0.1, 0, 1, 0, 0.87); return group(d, a, b); };
const coin = (r = 0.5) => { const c = mesh(new THREE.CylinderGeometry(r, r, 0.15, 56), mat('#f0b429', 0.32)), t = mesh(new THREE.TorusGeometry(r * 0.72, 0.028, 10, 48), mat('#d6961a', 0.35), 0, 0.075, 0); t.rotation.x = Math.PI / 2; return group(c, t); };

export const pictures = {
  attendance: { bg: MIST, side: 0.1, up: 0.26, make: () => {
    const cols = [ORANGE, null, '#f2c14b'], all = cols.map((c, i) => { const x = (i - 1) * 1.65, d = mesh(new THREE.CylinderGeometry(0.66, 0.7, 0.12, 56), c ? '#ffffff' : '#f3a493', x, 0.06, 0); if (!c) return d; const k = put(kid(i ? 3 : 1, c), x, 0.12, 0, i ? -0.25 : 0.25, 1.45); wave(k, i ? 1 : 0, 2.6); return group(d, k); });
    const m = mat(RED, 0.4), cross = group(...[0.785, -0.785].map((r) => { const b = mesh(new RoundedBoxGeometry(1.05, 0.25, 0.25, 4, 0.1), m); b.rotation.z = r; return b; })); return group(...all, put(cross, 0, 0.95, 0));
  } },
  levels: { bg: '#fbf0c9', side: 0.16, up: 0.16, make: () => {
    const b = ['#ffffff', '#f5cf3f', '#f08a35'].map((c, i) => put(box(1.35, 0.5 + i * 0.5, 1.4, c), (i - 1) * 1.39, (0.5 + i * 0.5) / 2, 0)); const k = put(kid(2, '#ffffff', 'karate', '#f08a35'), 1.39, 1.5, 0.05, -0.1, 1.75); wave(k, 0, 2.6); wave(k, 1, 2.6); return group(...b, k);
  } },
  marks: { bg: '#fbdcd4', side: -0.12, up: 0.12, make: () => {
    const sheet = card(2.5, 3.0, paint(1000, 1200, (x) => { x.fillStyle = LEAF; x.font = '800 400px Sora'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.letterSpacing = '-20px'; x.fillText('A+', 480, 340); [650, 810, 970].forEach((y, i) => { tick(x, 190, y + 20, 80, LEAF, 24); lines(x, [[320, y, [520, 420, 480][i], 40]]); }); }), { r: 0.14, d: 0.1 });
    const wood = mesh(new THREE.ConeGeometry(0.2, 0.42, 6), mat('#efcfa0'), 0, -1.41, 0), tip = mesh(new THREE.ConeGeometry(0.075, 0.16, 12), INK, 0, -1.56, 0), stick = mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.4, 6), mat(YEL, 0.45)), cap = mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.16, 24), '#cfc8bd', 0, 1.26, 0), rub = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.24, 24), '#e2705c', 0, 1.44, 0); wood.rotation.x = tip.rotation.x = Math.PI;
    return group(put(sheet, 0, 1.52, 0, 0, 1, -0.06), put(group(wood, tip, stick, cap, rub), 1.72, 1.62, 0.5, 0, 1, 0, -0.42));
  } },
  fees: { bg: MIST, side: 0.14, up: 0.16, make: () => {
    const bill = card(2.1, 2.7, paint(840, 1080, (x) => { pill(x, 90, 100, 300, 74, 20, ORANGE); lines(x, [[90, 300, 640], [90, 390, 500], [90, 480, 580], [90, 570, 400]]); pill(x, 90, 760, 360, 90, 24, INK); }), { r: 0.13, d: 0.1 });
    const pile = (n, x, z, s) => group(...Array.from({ length: n }, (_, i) => put(coin(), x + ((i * 7) % 3 - 1) * 0.025, 0.075 + i * 0.158, z, i, s)));
    return group(put(bill, -0.5, 1.37, 0, 0.12, 1, -0.05), put(done(0.6), 0.42, 0.95, 0.35, 0.12), pile(7, 1.55, 0.1, 1.12), pile(4, 2.5, 0.55, 1.12));
  } },
  parents: { bg: '#fbdcd4', side: 0.08, up: 0.13, make: () => {
    const p = phone(paint(600, 1260, (x) => { x.fillStyle = '#f5f1ea'; x.fillRect(0, 0, 600, 1260); x.fillStyle = ORANGE; x.fillRect(0, 0, 600, 250); pill(x, 60, 330, 480, 400, 44, '#fff'); x.beginPath(); x.arc(300, 530, 130, 0, 7); x.fillStyle = LEAF; x.fill(); tick(x, 300, 530, 120); [800, 950].forEach((y) => { pill(x, 60, y, 480, 110, 30, '#fff'); lines(x, [[100, y + 38, 280]]); }); }), 1.5);
    const mum = put(kid(1, '#2f6fb5'), -1.5, 0, 0.2, 0.35, 1.9), c = put(kid(2, YEL), -0.45, 0, 0.75, 0.2, 1.25); wave(c, 1, 2.6); return group(put(p, 0.95, p.h / 2 + 0.09, -0.2, -0.22), mum, c);
  } },
  teachers: { bg: MIST, side: -0.06, up: 0.12, make: () => {
    const board = card(3.3, 2.1, paint(1320, 840, (x) => { x.fillStyle = '#2c2622'; x.fillRect(0, 0, 1320, 840); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 26; x.strokeStyle = '#f5f1ea'; x.beginPath(); x.moveTo(720, 620); x.lineTo(1160, 620); x.lineTo(720, 230); x.closePath(); x.stroke(); x.strokeStyle = YEL; x.beginPath(); x.moveTo(720, 560); x.lineTo(785, 560); x.lineTo(785, 620); x.stroke(); }), { r: 0.08, d: 0.1, side: '#b98a56' });
    const frame = box(3.56, 2.36, 0.12, '#c99a63', 0.05), legs = [-1.3, 1.3].map((x) => put(box(0.12, 1.2, 0.12, '#b98a56', 0.03), x, 0.5, -0.22)); const t = put(kid(1, '#4a5568', 'karate', '#c0392f'), -1.25, 0, 0.7, 0.2, 1.75); wave(t, 1, 2.0); return group(put(frame, 0, 1.85, -0.14), put(board, 0, 1.85, 0), ...legs, t);
  } },
  reports: { bg: YEL, side: 0.12, up: 0.12, make: () => {
    const page = card(3.3, 2.4, paint(1320, 960, (x) => { x.beginPath(); x.arc(190, 190, 90, 0, 7); x.fillStyle = MIST; x.fill(); lines(x, [[330, 130, 420, 44], [330, 210, 280, 36]]); [[260, '#8fb3d9'], [360, '#8fb3d9'], [310, '#8fb3d9'], [440, '#2f6fb5'], [520, LEAF]].forEach(([h, c], i) => pill(x, 100 + i * 165, 870 - h, 120, h, 20, c)); }), { r: 0.14, d: 0.1 });
    const red = mat('#d2452f', 0.5), petals = Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return mesh(new THREE.SphereGeometry(0.17, 18, 14), red, Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0); }), disc = mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.22, 48), mat('#f7c948', 0.3)); disc.rotation.x = Math.PI / 2; const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.125 : 0.29; star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const st = mesh(new THREE.ExtrudeGeometry(star, { depth: 0.06, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), '#ffffff', 0, 0, 0.11);
    const tails = [-1, 1].map((s) => { const b = box(0.3, 0.95, 0.07, '#b23522', 0.02); return put(b, s * 0.24, -0.78, -0.04, 0, 1, 0, s * 0.24); }); return group(put(page, 0, 1.24, 0, 0, 1, -0.05), put(group(...petals, disc, st, ...tails), 1.45, 1.38, 0.4, 0, 1.12));
  } },
  insights: { bg: '#fbf0c9', side: 0.1, up: 0.12, make: () => {
    const b = [2.3, 1.9, 1.45, 0.85].map((h, i) => put(box(0.72, h, 0.72, i === 3 ? RED : '#ffffff'), -1.6 + i * 0.95, h / 2, 0)); const rim = mesh(new THREE.TorusGeometry(0.86, 0.11, 18, 64), mat(INK, 0.35)), glass = new THREE.Mesh(new THREE.CircleGeometry(0.8, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.22 })), stick = mesh(new THREE.CapsuleGeometry(0.13, 0.95, 8, 18), mat(ORANGE, 0.45)); stick.position.set(0.98, -0.98, 0); stick.rotation.z = 0.785; return group(...b, put(group(rim, glass, stick), 1.14, 0.98, 0.95, -0.05));
  } },
};

window.draw = (id) => {
  const { bg, side, up, make } = pictures[id], scene = new THREE.Scene(), o = make(); scene.add(o); renderer.setClearColor(bg);
  const sun = new THREE.DirectionalLight('#fff6ea', 2.4), fill = new THREE.DirectionalLight(0xdbe8ff, 0.55); sun.position.set(5, 11, 9); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 40 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5; fill.position.set(-8, 6, 8); scene.add(new THREE.HemisphereLight(0xffffff, 0xe9dcc6, 1.6), sun, fill);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({ color: bg, toneMapped: false })), shade = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.ShadowMaterial({ opacity: 0.17, color: 0x3b2a18 })); ground.rotation.x = shade.rotation.x = -Math.PI / 2; ground.position.y = -0.002; shade.receiveShadow = true; scene.add(ground, shade);
  // Move the camera until the subject fills the same share of every picture, in the middle.
  o.updateMatrixWorld(true); const pts = []; o.traverse((m) => { if (!m.isMesh) return; const p = m.geometry.attributes.position, n = Math.max(1, Math.floor(p.count / 60)); for (let i = 0; i < p.count; i += n) pts.push(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld)); });
  let d = 12; const c = new THREE.Box3().setFromPoints(pts).getCenter(new THREE.Vector3());
  for (let k = 0; k < 12; k++) { cam.position.set(c.x + Math.sin(side) * Math.cos(up) * d, c.y + Math.sin(up) * d, c.z + Math.cos(side) * Math.cos(up) * d); cam.lookAt(c); cam.updateMatrixWorld(true); const q = pts.map((v) => v.clone().project(cam)), xs = q.map((v) => v.x), ys = q.map((v) => v.y), mm = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], s = Math.max((mm[1] - mm[0]) / 2 / 0.84, (mm[3] - mm[2]) / 2 / 0.84), hh = Math.tan((cam.fov * Math.PI) / 360) * d; c.add(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).multiplyScalar(((mm[0] + mm[1]) / 2) * hh * cam.aspect)).add(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).multiplyScalar(((mm[2] + mm[3]) / 2) * hh)); d *= s; }
  renderer.render(scene, cam);
};
window.IDS = Object.keys(pictures); window.READY = true;
