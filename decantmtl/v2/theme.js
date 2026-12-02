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
function dmLook(p) {
  const f = FAM_LOOK[p.famille] || FAM_LOOK.muse;
  const couleur = /^#[0-9a-f]{6}$/i.test(p.couleur || '') ? p.couleur : f[0];
  return { ...p, id: p.id || 'apercu', nom: p.name || 'Parfum', couleur, decor: DECORS[p.decor] ? p.decor : f[1], etiquette: 'DECANT', sousEtiquette: p.brand, c: luPalette(couleur), w: luPaletteBlanc(couleur) };
}
