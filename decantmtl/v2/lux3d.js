/* =========================================================
   DecantMTL v2 — rendu 3D « pub de luxe » des parfums
   Verre réel (réfraction), bouchon doré, reflets, halo,
   rayons de lumière, poussière dorée et décor 3D par parfum.
   Tout est calculé dans le navigateur (three.js hébergé ici).
   API : Lux3D.start(canvas) · Lux3D.show(p) · Lux3D.snapshot(p, w, h)
   ========================================================= */
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from './vendor/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/addons/postprocessing/OutputPass.js';

const BLANC = window.LUX_BLANC !== false; // studio blanc (version claire)
const MOBILE = matchMedia('(max-width: 860px)').matches || /Mobi/i.test(navigator.userAgent);
const _cx = document.createElement('canvas').getContext('2d');
const col = c => { _cx.fillStyle = '#000'; _cx.fillStyle = c; return new THREE.Color().setStyle(_cx.fillStyle, THREE.SRGBColorSpace); }; // accepte hsl(h s% l%)
let seed = 1;
const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const R = (a, b) => a + rnd() * (b - a);

/* ---------- Textures dessinées (canvas) ---------- */
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const softDot = canvasTex(64, 64, (x, w) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
const rayTex = canvasTex(64, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const s = x.createLinearGradient(0, 0, w, 0); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(.5, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = s; x.fillRect(0, 0, w, h); });
const ridgeNormal = canvasTex(256, 8, (x, w, h) => { for (let i = 0; i < w; i++) { const v = Math.sin(i / w * Math.PI * 2 * 36); x.fillStyle = `rgb(${128 + v * 110},128,255)`; x.fillRect(i, 0, 1, h); } }, false);
ridgeNormal.wrapS = THREE.RepeatWrapping;
function bgTex(p) {
  if (BLANC && p.w) return canvasTex(512, 512, (x, w, h) => {
    const g = x.createRadialGradient(w * .5, h * .44, 0, w * .5, h * .5, w * .7);
    g.addColorStop(0, '#ffffff'); g.addColorStop(.35, p.w.bg2); g.addColorStop(1, p.w.bg1); x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  return canvasTex(512, 512, (x, w, h) => {
    const g = x.createRadialGradient(w * .5, h * .46, 0, w * .5, h * .5, w * .72);
    g.addColorStop(0, p.c.bg2); g.addColorStop(.42, p.c.bg1); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.globalAlpha = p.c.clair ? .25 : .55; x.fillStyle = '#000'; x.fillRect(0, 0, w, h);
  });
}
function labelTex(p) {
  return canvasTex(512, 320, (x, w, h) => {
    x.fillStyle = 'rgba(8,6,4,.66)'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#e3c27a'; x.lineWidth = 3; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = '#f3dfae'; x.textAlign = 'center';
    x.font = '500 92px "Cormorant Garamond", Georgia, serif'; x.letterSpacing = '22px'; x.fillText(p.etiquette || 'DECANT', w / 2 + 10, 165);
    x.font = '400 30px Jost, Arial, sans-serif'; x.letterSpacing = '8px'; x.fillText(String(p.sousEtiquette || '').toUpperCase().slice(0, 22), w / 2, 232);
    x.font = '400 22px Jost, Arial, sans-serif'; x.letterSpacing = '6px'; x.globalAlpha = .7; x.fillText('10 ML · MONTRÉAL', w / 2, 272);
  });
}
const citrusTex = canvasTex(256, 256, (x, w) => {
  const c = w / 2; x.fillStyle = '#5f8f12'; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill();
  x.fillStyle = '#f2f6c4'; x.beginPath(); x.arc(c, c, c * .9, 0, 7); x.fill();
  for (let i = 0; i < 10; i++) { x.save(); x.translate(c, c); x.rotate(i * Math.PI / 5); x.fillStyle = '#d7ec5a'; x.beginPath(); x.moveTo(6, 0); x.arc(0, 0, c * .8, -.26, .26); x.closePath(); x.fill(); x.restore(); }
});

/* ---------- Matériaux ---------- */
const mats = {
  // verre : on n'ajoute que les reflets (aucun voile gris), comme un vrai flacon transparent
  glass: () => new THREE.MeshPhysicalMaterial({ color: 0x000000, metalness: 0, roughness: .02, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.4, specularIntensity: 1, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
  gold: () => new THREE.MeshPhysicalMaterial({ color: 0xe0b866, metalness: 1, roughness: .18, clearcoat: .5, clearcoatRoughness: .15, envMapIntensity: 1.5 }),
};

/* Verre sur fond clair : les bords du verre se dessinent (effet de Fresnel), le centre reste limpide */
function fresnel(tint) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: { value: tint } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 uT; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(uT, clamp(.035 + f * .75, 0.0, .78)); }' });
}
/* ---------- Le flacon ---------- */
function bottle(p) {
  const g = new THREE.Group();
  const liq = new THREE.Mesh(new RoundedBoxGeometry(1.6, 1.5, .74, 5, .14), new THREE.MeshPhysicalMaterial({
    color: col(p.c.clair ? p.c.liq1 : p.c.base), emissive: col(p.c.clair ? p.c.liq2 : p.c.base), emissiveIntensity: .32, roughness: .12, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.1 }));
  liq.position.y = 1.2; g.add(liq);
  // surface du liquide (ménisque lumineux)
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .64), new THREE.MeshBasicMaterial({ color: col(p.c.liq1), transparent: true, opacity: .55 }));
  surf.rotation.x = -Math.PI / 2; surf.position.y = 1.96; g.add(surf);
  // reflets de studio sur le verre (deux bandes de lumière)
  const hl = new THREE.MeshBasicMaterial({ map: canvasTex(16, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.0)'); gr.addColorStop(.15, 'rgba(255,255,255,.95)'); gr.addColorStop(.8, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  [[-.82, .09, .8], [.86, .035, .45]].forEach(([x, w, o]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.0), hl.clone()); m.material.opacity = o; m.position.set(x, 1.15, .556); g.add(m); });
  const edgeTop = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .03), hl.clone()); edgeTop.material.opacity = .6; edgeTop.position.set(0, 2.24, .5); g.add(edgeTop);
  const body = new THREE.Mesh(new RoundedBoxGeometry(2, 2.3, 1.1, 7, .24), mats.glass()); body.position.y = 1.15; g.add(body);
  if (BLANC && p.w) { const ft = col(p.w.ink).lerp(new THREE.Color(0x8a9aa6), .45); const sh = new THREE.Mesh(body.geometry, fresnel(ft)); sh.position.y = 1.15; sh.renderOrder = 2; g.add(sh); g.userData.ft = ft; }
  if (p.photo) {
    // photo du produit : posée comme une étiquette encadrée sur le flacon
    const t = new THREE.TextureLoader().load(p.photo); t.colorSpace = THREE.SRGBColorSpace;
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); ph.position.set(0, 1.12, .565); g.add(ph);
  } else {
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.18, .74), new THREE.MeshPhysicalMaterial({ map: labelTex(p), transparent: true, roughness: .5, metalness: 0, clearcoat: .6 }));
    lab.position.set(0, 1.05, .556); g.add(lab);
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .34, 48), mats.glass()); neck.position.y = 2.42; g.add(neck);
  if (g.userData.ft) { const nf = new THREE.Mesh(neck.geometry, fresnel(g.userData.ft)); nf.position.y = 2.42; g.add(nf); }
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .2, 64), mats.gold()); collar.position.y = 2.66; g.add(collar);
  const capMat = mats.gold(); capMat.normalMap = ridgeNormal; capMat.normalScale.set(.6, .6); ridgeNormal.repeat.set(1, 1);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, 1.02, 96, 1), capMat); cap.position.y = 3.27; g.add(cap);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.6, .6, .02, 96), mats.gold()); top.position.y = 3.785; top.material.roughness = .12; g.add(top);
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

/* ---------- Petites formes ---------- */
function petalGeo() {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(-.32, .14, -.34, .56, 0, .66); s.bezierCurveTo(.34, .56, .32, .14, 0, 0);
  const g = new THREE.ShapeGeometry(s, 16), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, -1.1 * x * x + .25 * Math.sin(y * 3.2)); }
  g.computeVertexNormals(); return g;
}
function leafGeo(len = 1.4) {
  const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(-.34 * len / 1.4, .3 * len, -.26 * len / 1.4, .78 * len, 0, len); s.bezierCurveTo(.26 * len / 1.4, .78 * len, .34 * len / 1.4, .3 * len, 0, 0);
  const g = new THREE.ShapeGeometry(s, 20), a = g.attributes.position;
  for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); a.setZ(i, -.9 * x * x + .12 * y * y); }
  g.computeVertexNormals(); return g;
}
const MAPLE = [0,-52,-9,-35,-20,-40,-16,-15,-35,-28,-40,-20,-48,-24,-42,-6,-50,0,-26,14,-30,24,-6,18,-3,44,3,44,6,18,30,24,26,14,50,0,42,-6,48,-24,40,-20,35,-28,16,-15,20,-40,9,-35];
function mapleGeo() { const s = new THREE.Shape(); for (let i = 0; i < MAPLE.length; i += 2) s[i ? 'lineTo' : 'moveTo'](MAPLE[i] / 100, -MAPLE[i + 1] / 100); return new THREE.ExtrudeGeometry(s, { depth: .01, bevelEnabled: true, bevelThickness: .01, bevelSize: .008, bevelSegments: 1 }); }
function ribbon(curve, width, twist) {
  const n = 220, pos = [], idx = [], uv = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, pt = curve.getPointAt(t), tan = curve.getTangentAt(t);
    const side = new THREE.Vector3(0, 1, 0).cross(tan).normalize().applyAxisAngle(tan, twist * t * Math.PI * 2);
    const w = width * Math.sin(Math.PI * Math.min(1, t * 1.15 + .05));
    pos.push(...pt.clone().addScaledVector(side, w / 2).toArray(), ...pt.clone().addScaledVector(side, -w / 2).toArray());
    uv.push(t, 0, t, 1);
    if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ---------- Décors 3D (prennent la couleur du parfum) ---------- */
const DECOR = {
  roses(p, g, anim) {
    const geo = petalGeo();
    const m1 = new THREE.MeshPhysicalMaterial({ color: col(p.c.d2), sheen: 1, sheenColor: col(p.c.d1), sheenRoughness: .4, roughness: .45, side: THREE.DoubleSide, emissive: col(p.c.d2), emissiveIntensity: .45 });
    const m2 = m1.clone(); m2.color = col(p.c.liq2);
    const rose = (x, z, s, ry) => { const r = new THREE.Group();
      [[8, 1, 70], [7, .82, 52], [6, .64, 36], [5, .46, 22], [4, .3, 10]].forEach(([n, sc, tilt], k) => { for (let i = 0; i < n; i++) {
        const m = new THREE.Mesh(geo, k % 2 ? m2 : m1); m.scale.setScalar(sc); m.rotation.order = 'YXZ'; m.rotation.y = i / n * Math.PI * 2 + k * .5; m.rotation.x = -THREE.MathUtils.degToRad(tilt); r.add(m); } });
      r.position.set(x, .12 * s, z); r.scale.setScalar(s); r.rotation.y = ry; g.add(r); };
    rose(-2.1, .4, .9, .4); rose(2.15, .1, .75, 1.2); rose(-1.3, 1.4, .55, 2); if (!MOBILE) rose(1.6, -1.4, .6, .3);
    const n = MOBILE ? 18 : 34;
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, rnd() < .5 ? m1 : m2); const fly = rnd() < .55;
      m.position.set(R(-3.2, 3.2), fly ? R(.6, 4.4) : .02, R(-1.8, 1.9)); if (Math.abs(m.position.x) < 1.2 && m.position.z > -.7 && m.position.z < .8) m.position.x += 2.4 * Math.sign(m.position.x || 1);
      m.rotation.set(fly ? R(0, 6) : -Math.PI / 2 + R(-.3, .3), R(0, 6), R(0, 6)); m.scale.setScalar(R(.5, .85)); g.add(m);
      if (fly) { const y0 = m.position.y, ph = R(0, 6), sp = R(.2, .5); anim.push(t => { m.position.y = y0 + Math.sin(t * sp + ph) * .18; m.rotation.x += .002; m.rotation.z += .0015; }); } }
  },
  eau(p, g, anim) {
    const drop = new THREE.MeshPhysicalMaterial({ color: col(p.c.d1).lerp(new THREE.Color(0xffffff), .5), transparent: true, opacity: .5, roughness: 0, clearcoat: 1, envMapIntensity: 2.2, emissive: col(p.c.d1), emissiveIntensity: .15 });
    const sph = new THREE.SphereGeometry(1, 24, 16), n = MOBILE ? 40 : 80;
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(sph, drop); const a = R(0, Math.PI * 2), r = R(1.25, 2.6), h = Math.pow(rnd(), 1.6) * 2.6;
      m.position.set(Math.cos(a) * r, .1 + h, Math.sin(a) * r * .7); m.scale.set(...[R(.03, .11)].map(s => [s, s * R(1, 1.5), s])[0]); g.add(m);
      const y0 = m.position.y, ph = R(0, 6); anim.push(t => { m.position.y = y0 + Math.sin(t * .8 + ph) * .06; }); }
    // couronne d'eau autour de la base
    const crown = new THREE.Mesh(new THREE.TorusGeometry(1.55, .08, 16, 96), drop); crown.rotation.x = Math.PI / 2; crown.position.y = .05; crown.scale.set(1, .75, 1); g.add(crown);
    const lime = new THREE.MeshPhysicalMaterial({ map: citrusTex, roughness: .35, clearcoat: .8, sheen: .3 });
    [[2.2, 2.6, .4, .55], [-2.3, 1.7, -.3, .42], [1.9, .25, 1, .38]].forEach(([x, y, z, s], i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(s, s, .07, 48), [new THREE.MeshPhysicalMaterial({ color: 0x5f8f12, roughness: .4 }), lime, lime]);
      m.position.set(x, y, z); m.rotation.set(Math.PI / 2 + R(-.6, .6), 0, R(-.6, .6)); g.add(m); const y0 = y; anim.push(t => { m.position.y = y0 + Math.sin(t * .6 + i) * .1; m.rotation.z += .0012; }); });
  },
  soie(p, g, anim) {
    const silk = new THREE.MeshPhysicalMaterial({ color: col(p.c.d2), emissive: col(p.c.d3), emissiveIntensity: .5, sheen: 1, sheenColor: col(p.c.d1), sheenRoughness: .35, roughness: .38, side: THREE.DoubleSide, clearcoat: .3, envMapIntensity: 1.2 });
    const silk2 = silk.clone(); silk2.color = col(p.c.clair ? '#efe2c6' : p.c.d2);
    const c1 = new THREE.CatmullRomCurve3([[-3.8, .2, 1.2], [-2.3, .7, .9], [-1.2, 1.3, -.4], [.2, 2, -1.1], [1.6, 2.7, -.6], [2.4, 3.6, .2], [3.8, 4.4, .4]].map(a => new THREE.Vector3(...a)));
    const c2 = new THREE.CatmullRomCurve3([[3.8, .1, 1.1], [2.3, .4, .8], [1.2, .9, -.5], [-.3, 1.5, -1.2], [-1.7, 2.3, -.7], [-2.6, 3, .1], [-3.9, 3.4, .3]].map(a => new THREE.Vector3(...a)));
    const r1 = new THREE.Mesh(ribbon(c1, .62, .55), silk), r2 = new THREE.Mesh(ribbon(c2, .5, -.45), silk2); g.add(r1, r2);
    anim.push(t => { r1.rotation.y = Math.sin(t * .25) * .05; r2.rotation.y = Math.cos(t * .22) * .05; });
    const fl = (x, y, z, s, ry) => { const f = new THREE.Group(), pm = new THREE.MeshPhysicalMaterial({ color: 0xfffaf0, sheen: .8, sheenColor: col('#fff3d6'), roughness: .5, side: THREE.DoubleSide }), geo = petalGeo();
      for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(geo, pm); m.rotation.order = 'YXZ'; m.rotation.y = i * Math.PI * 2 / 5; m.rotation.x = -1.2; f.add(m); }
      const c = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xe0b84a, roughness: .5 })); c.position.y = .05; f.add(c);
      f.position.set(x, y, z); f.scale.setScalar(s); f.rotation.set(R(-.4, .4), ry, R(-.4, .4)); g.add(f); };
    fl(-1.9, .1, 1, .8, .3); fl(2, .1, .7, .7, 1); fl(1.8, 2.9, -.4, .6, 2); fl(-2.4, 2.4, -.6, .55, .6);
    const pod = new THREE.MeshPhysicalMaterial({ color: 0x2a170c, roughness: .55, clearcoat: .5 });
    const pc = new THREE.CatmullRomCurve3([[-2.6, .06, 1.6], [-1, .1, 1.9], [.8, .08, 2]].map(a => new THREE.Vector3(...a)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(pc, 40, .05, 10), pod));
  },
  foret(p, g, anim) {
    const lm = new THREE.MeshPhysicalMaterial({ color: col(p.c.d2), emissive: col(p.c.d3), emissiveIntensity: .4, roughness: .35, clearcoat: .9, clearcoatRoughness: .2, side: THREE.DoubleSide, sheen: .4, sheenColor: col(p.c.d1) });
    const lm2 = lm.clone(); lm2.color = col(p.c.d3);
    const geo = leafGeo(1.6), geo2 = leafGeo(1.1);
    for (let i = 0; i < (MOBILE ? 12 : 20); i++) { const side = i % 2 ? 1 : -1, m = new THREE.Mesh(rnd() < .5 ? geo : geo2, rnd() < .5 ? lm : lm2);
      m.position.set(side * R(.9, 1.6), 0, R(-1.1, .6)); m.rotation.order = 'YXZ'; m.rotation.y = side * R(.6, 1.6) + (side > 0 ? 0 : Math.PI); m.rotation.x = -R(.5, 1.25); m.rotation.z = side * R(-.3, .3); m.scale.setScalar(R(.8, 1.35)); g.add(m);
      const z0 = m.rotation.z, ph = R(0, 6); anim.push(t => { m.rotation.z = z0 + Math.sin(t * .7 + ph) * .03; }); }
    const moss = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshPhysicalMaterial({ roughness: .9, sheen: 1, sheenColor: col(p.c.d1), sheenRoughness: .8 }), MOBILE ? 160 : 320);
    const d = new THREE.Object3D(), cc = [col(p.c.d2), col(p.c.d3), col(p.c.liq2), col(p.c.liq1)];
    for (let i = 0; i < moss.count; i++) { const a = R(0, Math.PI * 2), r = Math.sqrt(rnd()) * 3.3; d.position.set(Math.cos(a) * r, 0, Math.sin(a) * r * .65); const s = R(.06, .2) * (1 - r / 4.2); d.scale.set(s, s * .7, s); d.updateMatrix(); moss.setMatrixAt(i, d.matrix); moss.setColorAt(i, cc[i % 4]); }
    g.add(moss);
    const mm = new THREE.MeshPhysicalMaterial({ color: 0xd4521e, roughness: .45, clearcoat: .6, sheen: .5, sheenColor: col('#ffb060'), side: THREE.DoubleSide }), mg = mapleGeo();
    [[1.9, .08, 1.1, -1.4, .2, 1.3], [-2, .06, 1.2, -1.5, -.4, 1.1], [2.6, 2.8, -.5, .3, .6, .9]].forEach(([x, y, z, rx, rz, s], i) => { const m = new THREE.Mesh(mg, mm); m.position.set(x, y, z); m.rotation.set(rx, R(0, 6), rz); m.scale.setScalar(s); g.add(m); if (y > 1) { const y0 = y; anim.push(t => { m.position.y = y0 + Math.sin(t * .5) * .15; m.rotation.y += .003; }); } });
  },
  nuit(p, g, anim) {
    const cm = new THREE.MeshPhysicalMaterial({ color: col(p.c.d1), transparent: true, opacity: .72, roughness: .06, iridescence: .7, iridescenceIOR: 1.4, clearcoat: 1, emissive: col(p.c.d2), emissiveIntensity: .35, envMapIntensity: 2, flatShading: true });
    const crystal = (x, z, h, w, rx, rz) => { const c = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(w, w, h, 6), cm); body.position.y = h / 2; const tip = new THREE.Mesh(new THREE.ConeGeometry(w, w * 1.6, 6), cm); tip.position.y = h + w * .8; c.add(body, tip);
      c.position.set(x, -.05, z); c.rotation.set(rx, R(0, 6), rz); g.add(c); };
    [[-1.8, .3, 1.3, .26, .1, .35], [-2.2, -.2, .9, .2, -.2, .6], [-1.4, .9, .6, .15, .3, .2], [1.9, .2, 1.1, .24, 0, -.35], [2.3, -.4, .7, .18, .2, -.6], [1.5, 1, .5, .13, -.3, -.2], [-2.7, .6, .5, .14, 0, .9], [2.8, .5, .55, .15, 0, -.8]].forEach(a => crystal(...a));
    const snow = new THREE.Mesh(new THREE.CircleGeometry(4.5, 64), new THREE.MeshPhysicalMaterial({ color: col(p.c.d1).lerp(new THREE.Color(0xffffff), .5).multiplyScalar(.55), roughness: .9, sheen: .6, sheenColor: col(p.c.d1), alphaMap: canvasTex(128, 128, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, '#fff'); g.addColorStop(.6, '#fff'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false), transparent: true }));
    snow.rotation.x = -Math.PI / 2; snow.position.y = .004; snow.scale.set(1, .7, 1); g.add(snow);
    const n = MOBILE ? 250 : 500, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = R(-5, 5); pos[i * 3 + 1] = R(0, 6); pos[i * 3 + 2] = R(-3, 2); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size: .07, map: softDot, transparent: true, depthWrite: false, color: 0xffffff, opacity: .9 })); g.add(pts);
    anim.push(t => { const a = pg.attributes.position; for (let i = 0; i < n; i++) { let y = a.getY(i) - .006; if (y < 0) y = 6; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t + i) * .0015); } a.needsUpdate = true; });
  },
  lueur(p, g, anim) {
    const gm = new THREE.MeshPhysicalMaterial({ color: col(p.c.d1).lerp(new THREE.Color(0xffffff), .6), transparent: true, opacity: .35, roughness: 0, iridescence: .6, clearcoat: 1, envMapIntensity: 2.2 });
    for (let i = 0; i < (MOBILE ? 6 : 10); i++) { const s = R(.12, .38), m = new THREE.Mesh(new THREE.SphereGeometry(s, 40, 24), gm);
      const a = R(0, Math.PI * 2), r = R(1.7, 3); m.position.set(Math.cos(a) * r, R(.3, 4), Math.sin(a) * r * .6 - .2); g.add(m);
      const y0 = m.position.y, ph = R(0, 6); anim.push(t => { m.position.y = y0 + Math.sin(t * .5 + ph) * .2; }); }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, .025, 16, 160), mats.gold()); ring.rotation.x = Math.PI / 2.3; ring.position.y = 1.6; g.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.5, .015, 12, 160), mats.gold()); ring2.rotation.x = Math.PI / 1.8; ring2.position.y = 1.7; g.add(ring2);
    anim.push(t => { ring.rotation.z = t * .15; ring2.rotation.z = -t * .1; });
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.55, .3, 96), new THREE.MeshPhysicalMaterial({ color: col(p.c.d3), roughness: .15, clearcoat: 1, metalness: .2 })); ped.position.y = -.135; ped.material.polygonOffset = true; ped.material.polygonOffsetFactor = -1; if (BLANC) { ped.material.color = new THREE.Color(0xf4efe9); ped.material.metalness = 0; ped.material.roughness = .35; } g.add(ped);
    const edge = new THREE.Mesh(new THREE.TorusGeometry(1.52, .02, 12, 128), mats.gold()); edge.rotation.x = Math.PI / 2; edge.position.y = .0; g.add(edge);
  }
};

/* ---------- Scène complète d'un parfum ---------- */
function buildScene(p, env) {
  seed = (p.id || 'x').split('').reduce((a, c) => a + c.charCodeAt(0), 7);
  const scene = new THREE.Scene(), anim = [];
  const W = BLANC && p.w;
  scene.environment = env; scene.environmentIntensity = 1; scene.background = W ? col(p.w.bg1).multiplyScalar(1.9) : col(p.c.bg1).multiplyScalar(.5);
  // fond peint (un vrai objet : le verre le voit à travers lui)
  const back = new THREE.Mesh(new THREE.PlaneGeometry(46, 30), new THREE.MeshBasicMaterial({ map: bgTex(p), toneMapped: false, depthWrite: false, color: W ? new THREE.Color(1.9, 1.9, 1.9) : 0xffffff }));
  back.position.set(0, 3, -9); scene.add(back);
  const root = new THREE.Group(); scene.add(root);
  // halo derrière le flacon (se voit à travers le verre)
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), W ? new THREE.MeshBasicMaterial({ map: softDot, color: col(p.c.liq1), transparent: true, opacity: .55, depthWrite: false, toneMapped: false })
    : new THREE.MeshBasicMaterial({ map: softDot, color: col(p.c.glow), transparent: true, opacity: p.c.clair ? .45 : .75, depthWrite: false, blending: THREE.AdditiveBlending }));
  halo.position.set(0, 2.1, -2.6); root.add(halo);
  // rayons de lumière
  for (let i = 0; i < (W ? 0 : 4); i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(R(.8, 1.8), 9), new THREE.MeshBasicMaterial({ map: rayTex, color: col(p.c.accent), transparent: true, opacity: R(.05, .12), depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    r.position.set(R(-1.5, 1.8), 4.6, R(-2.2, -.8)); r.rotation.z = R(-.45, .2); root.add(r); const o0 = r.material.opacity, ph = R(0, 6); anim.push(t => { r.material.opacity = o0 * (.7 + .3 * Math.sin(t * .6 + ph)); }); }
  // sol brillant + reflet du flacon
  const fl = canvasTex(256, 256, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, '#fff'); g.addColorStop(.3, '#aaa'); g.addColorStop(.75, '#000'); x.fillStyle = g; x.fillRect(0, 0, w, w); }, false);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshPhysicalMaterial(W ? { color: col(p.w.bg2).multiplyScalar(1.3), roughness: .25, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .35, alphaMap: fl, transparent: true, depthWrite: false } : { color: col(p.c.bg1).multiplyScalar(.6), roughness: .2, metalness: .3, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .15, alphaMap: fl, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; root.add(floor);
  const b = bottle(p); root.add(b);
  const refl = b.clone(true); refl.scale.y = -1; refl.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = (o.material.opacity ?? 1) * (W ? .13 : .22); o.material.depthWrite = false; } }); root.add(refl);
  // ombre douce au pied du flacon
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.8), new THREE.MeshBasicMaterial({ map: softDot, color: W ? col(p.w.ink) : 0x000000, transparent: true, opacity: W ? .3 : p.c.clair ? .35 : .7, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = .012; root.add(sh);
  // décor du parfum
  const deco = new THREE.Group(); (DECOR[p.decor] || DECOR.lueur)(p, deco, anim); root.add(deco);
  // poussière dorée
  const n = MOBILE ? 120 : 260, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = R(-6, 6); pos[i * 3 + 1] = R(0, 7); pos[i * 3 + 2] = R(-4, 2.5); }
  const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dg, new THREE.PointsMaterial(W ? { size: .04, map: softDot, color: 0xc9a356, transparent: true, opacity: .55, depthWrite: false } : { size: .05, map: softDot, color: col(p.c.accent), transparent: true, opacity: .75, depthWrite: false, blending: THREE.AdditiveBlending })); root.add(dust);
  anim.push(t => { dust.rotation.y = t * .02; dust.position.y = Math.sin(t * .3) * .1; });
  // lumières : clé chaude + contre-jours de la couleur du parfum
  scene.add(new THREE.HemisphereLight(0xffffff, W ? col(p.w.bg1) : col(p.c.bg1), W ? 1.1 : .15));
  const key = new THREE.SpotLight(0xfff0dc, W ? 28 : 38, 30, .42, .7, 1.4); key.position.set(-3, 8, 5); key.target.position.set(0, 1.4, 0); scene.add(key, key.target);
  const rimL = new THREE.PointLight(col(W ? p.c.liq1 : p.c.glow), W ? 22 : 55, 14, 1.6); rimL.position.set(-3.2, 2.4, -2.2); scene.add(rimL);
  const rimR = new THREE.PointLight(col(W ? p.c.liq1 : p.c.glow), W ? 22 : 55, 14, 1.6); rimR.position.set(3.2, 2.8, -2); scene.add(rimR);
  const front = new THREE.PointLight(0xffffff, W ? 9 : 4, 12, 1.5); front.position.set(1.5, 2, 6); scene.add(front);
  // mouvement lent du flacon
  anim.push(t => { b.rotation.y = Math.sin(t * .35) * .32; refl.rotation.y = b.rotation.y; });
  return { scene, anim, bottle: b };
}

/* ---------- Moteur ---------- */
let renderer, composer, camera, envTex, current = null, clock = new THREE.Clock(), running = true, canvasEl, bloom;
function makeCamera(aspect) { const c = new THREE.PerspectiveCamera(28, aspect, .1, 100); c.position.set(0, 2.1, 11.5); c.lookAt(0, 1.75, 0); return c; }
function makeRenderer(canvas, preserve) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, preserveDrawingBuffer: !!preserve, powerPreference: 'high-performance' });
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .9; r.outputColorSpace = THREE.SRGBColorSpace; return r;
}
/* Studio photo : pièce sombre + boîtes à lumière → reflets nets et contrastés sur le verre et l'or */
function studio() {
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x050505);
  const room = new THREE.Mesh(new THREE.BoxGeometry(30, 20, 30), new THREE.MeshBasicMaterial({ color: 0x0a0a0a, side: THREE.BackSide })); sc.add(room);
  const panel = (w, h, x, y, z, ry, rx, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * .96), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); sc.add(m); };
  panel(10, 4, 0, 9.5, 0, 0, Math.PI / 2, 3.2);          // grande boîte à lumière au-dessus
  panel(1.6, 12, -9, 3, 3, Math.PI / 2.4, 0, 6);         // bande verticale gauche
  panel(1.2, 12, 9, 3, 2, -Math.PI / 2.4, 0, 4);         // bande verticale droite
  panel(6, 3, 0, 2, 12, Math.PI, 0, .6);                  // douce lumière de face
  panel(14, 2, 0, -2, -12, 0, 0, .35);                    // liseré au fond
  return sc;
}
function envFor(r) { const pm = new THREE.PMREMGenerator(r); const t = pm.fromScene(studio(), .02).texture; pm.dispose(); return t; }
function frame(cam, w, h) { // cadrage : le flacon plus grand en portrait
  cam.aspect = w / h; const portrait = w / h < .9; cam.fov = portrait ? 34 : 28; cam.position.set(0, portrait ? 2.3 : 2.1, portrait ? 13.5 : 11.5); cam.lookAt(0, 1.8, 0); cam.updateProjectionMatrix(); }
function makeComposer(r, scene, cam, w, h) {
  const c = new EffectComposer(r); c.setSize(w, h); c.addPass(new RenderPass(scene, cam));
  const bl = new UnrealBloomPass(new THREE.Vector2(w, h), BLANC ? .2 : .38, BLANC ? .4 : .65, BLANC ? 2.2 : .86); c.addPass(bl); c.addPass(new OutputPass()); return { c, bl };
}
function dispose(s) { if (!s) return; s.scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { Object.values(m).forEach(v => v && v.isTexture && v !== softDot && v !== rayTex && v !== ridgeNormal && v !== citrusTex && v.dispose()); m.dispose(); }); }); if (s.scene.background && s.scene.background.dispose) s.scene.background.dispose(); }

function resize() {
  if (!renderer) return; const w = canvasEl.clientWidth, h = canvasEl.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); frame(camera, w, h); composer.setSize(w, h); bloom.resolution.set(w, h);
}
function loop() {
  requestAnimationFrame(loop);
  if (!running || !current || document.hidden) return;
  const t = clock.getElapsedTime(); current.anim.forEach(f => f(t));
  camera.position.x = Math.sin(t * .12) * .35; camera.lookAt(0, 1.8, 0);
  composer.render();
}

window.Lux3D = {
  ok: false,
  start(canvas) {
    try {
      canvasEl = canvas; renderer = makeRenderer(canvas);
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, MOBILE ? 1.5 : 2));
      envTex = envFor(renderer); camera = makeCamera(1);
      const x = makeComposer(renderer, new THREE.Scene(), camera, 10, 10); composer = x.c; bloom = x.bl;
      addEventListener('resize', resize); new ResizeObserver(resize).observe(canvas); resize(); loop();
      this.ok = true; return true;
    } catch (e) { console.warn('3D indisponible', e); this.ok = false; return false; }
  },
  show(p) {
    if (!this.ok) return;
    const old = current; current = buildScene(p, envTex);
    composer.passes[0].scene = current.scene; composer.passes[0].camera = camera;
    dispose(old);
  },
  pause(v) { running = !v; },
  /* Image fixe d'un parfum (catalogue, fiche) */
  snapshot(p, w = 600, h = 660) {
    try {
      if (!snap) { const c = document.createElement('canvas'); const r = makeRenderer(c, true); r.setPixelRatio(1);
        snap = { c, r, env: envFor(r), cam: makeCamera(1), comp: null, w: 0, h: 0 }; }
      if (snap.w !== w || snap.h !== h) { snap.r.setSize(w, h, false); snap.comp = makeComposer(snap.r, new THREE.Scene(), snap.cam, w, h).c; snap.w = w; snap.h = h; }
      frame(snap.cam, w, h);
      const s = buildScene(p, snap.env); s.anim.forEach(f => f(1.2)); s.bottle.rotation.y = -.22;
      snap.comp.passes[0].scene = s.scene; snap.comp.passes[0].camera = snap.cam; snap.comp.render();
      const url = snap.c.toDataURL('image/jpeg', .86); dispose(s); return url;
    } catch (e) { console.warn('image 3D impossible', e); return null; }
  }
};
let snap = null;
window.dispatchEvent(new Event('lux3d-ready'));
