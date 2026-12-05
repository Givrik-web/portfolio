/* =========================================================
   DecantMTL, version 2 — couleurs et décors des parfums
   Chaque parfum prend une couleur (choisie dans la gestion,
   sinon celle de sa famille). Le fond, le flacon et le décor
   de son écran se calculent à partir de cette couleur.
   ========================================================= */
const DECORS = {
  roses: 'Roses et pétales', eau: 'Vagues et agrumes', soie: 'Soie et fleurs blanches',
  foret: 'Feuilles et mousse', nuit: 'Lune et cristaux', lueur: 'Lumière simple'
};
const NUANCIER = ['#c8243c', '#d0587a', '#d9772b', '#e8cf9e', '#d4a24c', '#2f9e72', '#2a9d8f', '#2f86d0', '#3346b8', '#8256e0', '#6b3f2a', '#22201f'];
/* Couleur et décor par défaut selon la famille olfactive */
const FAM_LOOK = {
  frais: ['#2f86d0', 'eau'], aromatique: ['#2f9e72', 'foret'], boise: ['#b4532a', 'foret'], ambre: ['#d4a24c', 'soie'],
  floral: ['#d0587a', 'roses'], gourmand: ['#e8cf9e', 'soie'], cuir: ['#8a2a2a', 'lueur'], muse: ['#8256e0', 'nuit']
};
function luHexHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
  return [h, s, l];
}
const hsl = (h, s, l) => `hsl(${Math.round(((h % 360) + 360) % 360)} ${Math.round(Math.max(0, Math.min(1, s)) * 100)}% ${Math.round(Math.max(0, Math.min(1, l)) * 100)}%)`;
function luPalette(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) hex = '#c8243c';
  const [h, s0, l] = luHexHsl(hex), s = Math.max(s0, .08);
  const clair = l > .72;
  if (clair) return { clair, base: hex,
    bg1: hsl(h, s * .55, .87), bg2: hsl(h, s * .5, .955), glow: '#ffffff',
    liq1: hsl(h, s, .84), liq2: hsl(h, s * .75, .52), accent: hsl(h, Math.min(.65, s), .3),
    ink: hsl(h, .35, .12), mute: hsl(h, .18, .38), label: hsl(h, .5, .22),
    d1: hsl(h, s * .4, .985), d2: hsl(h, s * .7, .84), d3: hsl(h, s * .6, .6) };
  return { clair, base: hex,
    bg1: hsl(h, Math.min(.8, s) * .85, .065), bg2: hsl(h, s * .75, .2), glow: hsl(h, Math.min(1, s * 1.05), .5),
    liq1: hsl(h, s, Math.min(.68, Math.max(.5, l + .12))), liq2: hsl(h, s, Math.max(.2, Math.min(.36, l - .2))),
    accent: hsl(h, .6, .82), ink: hsl(h, .45, .965), mute: hsl(h, .3, .78), label: '#ffffff',
    d1: hsl(h, s, .68), d2: hsl(h, s, .45), d3: hsl(h, s, .18) };
}
/* Couleur suggérée à partir d'une photo (teinte dominante, sans le fond blanc/noir) */
function luCouleurPhoto(img) {
  const c = document.createElement('canvas'), n = 64; c.width = c.height = n;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data, bins = Array.from({ length: 36 }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i], d[i + 1], d[i + 2]], hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
    const [h, s, l] = luHexHsl(hex); if (l > .93 || l < .07) continue;
    const w = s * s * (1 - Math.abs(l - .5)), k = Math.floor(h / 10) % 36;
    bins[k].w += w; bins[k].r += r * w; bins[k].g += g * w; bins[k].b += b * w;
  }
  const best = bins.reduce((a, b) => b.w > a.w ? b : a);
  if (best.w < 1) return null;
  return '#' + [best.r, best.g, best.b].map(v => Math.round(v / best.w).toString(16).padStart(2, '0')).join('');
}

/* Un parfum DecantMTL → ce dont l'écran a besoin */
/* Couleurs de page en version claire (le client préfère le blanc) : fond blanc teinté, texte foncé */
function luPaletteBlanc(hex) {
  const [h, s0] = luHexHsl(hex), s = Math.max(s0, .08);
  return { base: hex, bg2: hsl(h, s * .55, .975), bg1: hsl(h, Math.min(.7, s * .7), .895), ink: hsl(h, .32, .13), mute: hsl(h, .14, .36),
    accent: hsl(h, Math.min(.7, s), .36), glow: hsl(h, Math.min(1, s), .55).replace(')', ' / .45)') };
}
/* Image légère pour la base de données : WebP si le navigateur sait le faire, sinon PNG (détourée) ou JPEG */
function luLeger(canvas, alpha) {
  const w = canvas.toDataURL('image/webp', .84);
  if (w.startsWith('data:image/webp')) return w;
  return alpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', .84);
}
/* Liste des photos d'un parfum (une ou plusieurs ; anciens parfums : un seul champ photo) */
function luPhotos(p) {
  if (Array.isArray(p.photos)) return p.photos.filter(x => x && x.u);
  return p.photo ? [{ u: p.photo, d: p.photoDetouree !== false }] : [];
}
function dmLook(p) {
  const f = FAM_LOOK[p.famille] || FAM_LOOK.muse;
  const couleur = /^#[0-9a-f]{6}$/i.test(p.couleur || '') ? p.couleur : f[0];
  const photos = luPhotos(p);
  return { ...p, photos, photo: photos[0] ? photos[0].u : null, photoDetouree: photos[0] ? photos[0].d : null, id: p.id || 'apercu', nom: p.name || 'Parfum', couleur, decor: DECORS[p.decor] ? p.decor : f[1], etiquette: 'DECANT', sousEtiquette: p.brand, c: luPalette(couleur), w: luPaletteBlanc(couleur) };
}

/* Détourage automatique : enlève le fond clair (blanc, gris pâle) autour du flacon.
   Remplissage depuis les bords, bord adouci, puis recadrage serré. Renvoie un PNG transparent,
   ou null si le fond n'est pas assez uni (on garde alors la photo telle quelle). */
function luDetoure(src) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 800 / Math.max(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k), c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h);
      const D = x.getImageData(0, 0, w, h), d = D.data;
      // couleur du fond : moyenne des pixels du bord
      let r = 0, g = 0, b = 0, n = 0;
      const edge = i => { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; };
      for (let X = 0; X < w; X++) { edge(X * 4); edge(((h - 1) * w + X) * 4); }
      for (let Y = 0; Y < h; Y++) { edge(Y * w * 4); edge((Y * w + w - 1) * 4); }
      r /= n; g /= n; b /= n;
      if ((r + g + b) / 3 < 150) return res(null); // fond trop foncé : pas de détourage
      const dist = i => Math.max(Math.abs(d[i] - r), Math.abs(d[i + 1] - g), Math.abs(d[i + 2] - b));
      const T = 34, seen = new Uint8Array(w * h), st = [];
      for (let X = 0; X < w; X++) st.push(X, (h - 1) * w + X);
      for (let Y = 0; Y < h; Y++) st.push(Y * w, Y * w + w - 1);
      let bg = 0;
      while (st.length) { const k = st.pop(); if (seen[k]) continue; const i = k * 4; if (dist(i) > T) continue;
        seen[k] = 1; bg++; const X = k % w, Y = (k / w) | 0;
        if (X > 0) st.push(k - 1); if (X < w - 1) st.push(k + 1); if (Y > 0) st.push(k - w); if (Y < h - 1) st.push(k + w); }
      if (bg < w * h * .2 || bg > w * h * .97) return res(null); // rien de clair à enlever, ou tout est fond
      // alpha : 0 sur le fond, adouci sur 2 px autour du flacon
      let x0 = w, y0 = h, x1 = 0, y1 = 0;
      for (let k = 0; k < w * h; k++) {
        const i = k * 4;
        if (seen[k]) { d[i + 3] = 0; continue; }
        const X = k % w, Y = (k / w) | 0; let nb = 0;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = X + dx, yy = Y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h && seen[yy * w + xx]) nb++; }
        if (nb) d[i + 3] = Math.round(255 * Math.min(1, Math.max(dist(i) / 60, 1 - nb / 25)));
        if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y;
      }
      x.putImageData(D, 0, 0);
      const m = 6, cw = Math.min(w, x1 - x0 + 1 + m * 2), ch = Math.min(h, y1 - y0 + 1 + m * 2), o = document.createElement('canvas'); o.width = cw; o.height = ch;
      o.getContext('2d').drawImage(c, Math.max(0, x0 - m), Math.max(0, y0 - m), cw, ch, 0, 0, cw, ch);
      res(luLeger(o, true));
    };
    im.onerror = () => res(null); im.src = src;
  });
}

/* Prépare une photo choisie par le commerçant : réduite, fond blanc enlevé si possible */
async function luPreparePhoto(file) {
  const src = await new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = ko; r.readAsDataURL(file); });
  const det = await luDetoure(src);
  if (det) return { u: det, d: true };
  const im = await new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  const k = Math.min(1, 800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
  c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return { u: luLeger(c, false), d: false };
}
