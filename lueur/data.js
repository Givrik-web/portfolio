/* =========================================================
   Lueur, parfumerie (démo Givrik) — données partagées
   Site public (index.html) + espace atelier (admin.html).
   Les parfums (nom, notes, prix, couleur, décor, photo) et le
   stock se gèrent dans l'espace atelier.
   Tant que firebaseConfig n'est pas rempli, tout est gardé
   dans ce navigateur (mode démo, mise à jour en direct entre
   onglets). Une fois rempli, tout passe par Firebase.
   ========================================================= */
const firebaseConfig = {
  apiKey: "A_REMPLACER",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
const LU_DEMO = firebaseConfig.apiKey === "A_REMPLACER";

const FORMATS = [
  { ml: 5,  label: 'Décant 5 ml' },
  { ml: 10, label: 'Voyage 10 ml' },
  { ml: 50, label: 'Flacon 50 ml' }
];

/* Décors offerts : ils prennent la couleur du parfum */
const DECORS = {
  roses:  'Roses et pétales',
  eau:    'Vagues et agrumes',
  soie:   'Soie et fleurs blanches',
  foret:  'Feuilles et mousse',
  nuit:   'Lune et cristaux',
  lueur:  'Lumière simple'
};

/* Couleurs proposées dans l'atelier */
const NUANCIER = ['#c8243c', '#e0567a', '#d9772b', '#e8cf9e', '#c9a14a', '#3f9e4f', '#2a9d8f', '#2f86d0', '#3346b8', '#8256e0', '#5b3a29', '#22201f'];

const PRODUITS_DEPART = [
  { id: 'velours-rose', nom: 'Velours de Rose', couleur: '#c8243c', decor: 'roses', famille: 'Floral · Ambré',
    accroche: 'Une rose sombre, presque noire, posée sur un lit d’ambre chaud.',
    notes: { tete: 'Poivre rose, framboise', coeur: 'Rose de Damas, pivoine', fond: 'Ambre, patchouli, oud doux' },
    prix: { 5: 18, 10: 32, 50: 125 }, stock: { 5: 40, 10: 22, 50: 8 } },
  { id: 'fleuve', nom: 'Fleuve', couleur: '#2f86d0', decor: 'eau', famille: 'Aquatique · Agrumes',
    accroche: 'L’air du Saint-Laurent un matin de juillet, avec un zeste de lime.',
    notes: { tete: 'Bergamote, lime', coeur: 'Sel marin, lavande', fond: 'Bois flotté, musc blanc' },
    prix: { 5: 16, 10: 28, 50: 110 }, stock: { 5: 36, 10: 20, 50: 7 } },
  { id: 'ambre-vanille', nom: 'Ambre Vanille', couleur: '#e8cf9e', decor: 'soie', famille: 'Gourmand · Oriental',
    accroche: 'Vanille de Madagascar et ambre chaud, doux comme un chandail de laine.',
    notes: { tete: 'Poire, cardamome', coeur: 'Fleur de vanille, iris', fond: 'Ambre, fève tonka, santal' },
    prix: { 5: 18, 10: 32, 50: 125 }, stock: { 5: 32, 10: 18, 50: 6 } },
  { id: 'mont-royal', nom: 'Mont-Royal', couleur: '#3f9e4f', decor: 'foret', famille: 'Boisé · Vert',
    accroche: 'Une marche sur la montagne après la pluie : mousse, sapin et érable.',
    notes: { tete: 'Feuille de figuier, menthe', coeur: 'Mousse, sapin baumier', fond: 'Érable, cèdre, vétiver' },
    prix: { 5: 17, 10: 30, 50: 120 }, stock: { 5: 28, 10: 16, 50: 0 } },
  { id: 'nuit-hiver', nom: 'Nuit d’Hiver', couleur: '#8256e0', decor: 'nuit', famille: 'Floral · Musqué',
    accroche: 'Une nuit de janvier sur le Plateau : neige fraîche, violette et cachemire.',
    notes: { tete: 'Prune, violette', coeur: 'Iris, fleur d’oranger', fond: 'Musc cachemire, vanille noire' },
    prix: { 5: 19, 10: 34, 50: 130 }, stock: { 5: 24, 10: 14, 50: 4 } }
];
const COFFRET = { id: 'coffret', nom: 'Coffret découverte', prix: 45, desc: 'Tous nos parfums en 2 ml, dans une boîte cadeau.' };
const TPS = 0.05, TVQ = 0.09975;
const LIVRAISON = { prix: 10, gratuiteDes: 100 };

/* =========================================================
   Palette : toutes les couleurs du site viennent d'une seule
   couleur choisie par le commerçant.
   ========================================================= */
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
/* Réduit une photo avant de l'enregistrer (900 px, JPEG) */
function luReduirePhoto(file) {
  return new Promise((ok, ko) => {
    const fr = new FileReader();
    fr.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      ok({ url: c.toDataURL('image/jpeg', .85), couleur: luCouleurPhoto(c) });
    }; im.onerror = ko; im.src = fr.result; };
    fr.onerror = ko; fr.readAsDataURL(file);
  });
}
const luSlug = s => (s || 'parfum').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'parfum';

/* ---------- Commandes d'exemple ---------- */
function luCommandesDepart() {
  const h = n => Date.now() - n * 36e5;
  const L = (id, ml, q) => { const p = PRODUITS_DEPART.find(x => x.id === id); return { id, nom: p.nom, ml, qte: q, prix: p.prix[ml] }; };
  const mk = (num, client, tel, mode, lignes, statut, t) => {
    const sous = lignes.reduce((a, l) => a + l.prix * l.qte, 0);
    const liv = mode === 'livraison' && sous < LIVRAISON.gratuiteDes ? LIVRAISON.prix : 0;
    const taxes = Math.round((sous + liv) * (TPS + TVQ) * 100) / 100;
    return { id: 'c' + num, num, client, courriel: luSlug(client.split(' ')[0]) + '@exemple.ca', tel, mode,
      adresse: mode === 'livraison' ? '4520 rue Saint-Denis, Montréal' : '', lignes, sous, liv, taxes,
      total: Math.round((sous + liv + taxes) * 100) / 100, statut, date: h(t) };
  };
  return [
    mk(1048, 'Inès Moreau', '514 555-0182', 'livraison', [L('nuit-hiver', 50, 1)], 'nouvelle', 0.6),
    mk(1047, 'Samuel Côté', '438 555-0144', 'ramassage', [L('mont-royal', 10, 1), L('fleuve', 5, 2)], 'nouvelle', 2.5),
    mk(1046, 'Awa Diallo', '514 555-0119', 'ramassage', [L('velours-rose', 5, 1), L('ambre-vanille', 5, 1)], 'prete', 7),
    mk(1045, 'Marc-André Roy', '450 555-0170', 'livraison', [L('velours-rose', 50, 1), L('ambre-vanille', 10, 1)], 'remise', 26),
    mk(1044, 'Léa Tremblay', '514 555-0133', 'ramassage', [L('fleuve', 10, 2)], 'remise', 49)
  ];
}

/* =========================================================
   Couche de données
   ========================================================= */
const LU_KEY = { prod: 'lueur_produits_v2', stock: 'lueur_coffret_v2', cmd: 'lueur_commandes_v2' };
const LuDB = {
  _read(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def(); } catch (e) { return def(); } },
  _write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { alert('Espace plein dans ce navigateur : utilisez une photo plus légère.'); return false; } },
  init() {
    if (!LU_DEMO) return LuFirebase.init();
    if (!localStorage.getItem(LU_KEY.prod)) this._write(LU_KEY.prod, PRODUITS_DEPART.map((p, i) => ({ ...p, ordre: i, visible: true })));
    if (!localStorage.getItem(LU_KEY.stock)) this._write(LU_KEY.stock, { coffret: 15 });
    if (!localStorage.getItem(LU_KEY.cmd)) this._write(LU_KEY.cmd, luCommandesDepart());
    return Promise.resolve();
  },
  /* Parfums (tous, triés) — avec leur palette calculée */
  produits() {
    const l = LU_DEMO ? this._read(LU_KEY.prod, () => []) : LuFirebase.cache.prod;
    return l.slice().sort((a, b) => (a.ordre ?? 0) - (b.ordre ?? 0)).map(p => ({ ...p, c: luPalette(p.couleur) }));
  },
  visibles() { return this.produits().filter(p => p.visible !== false); },
  produit(id) { return this.produits().find(p => p.id === id); },
  enregistrerProduit(p) {
    const { c, ...brut } = p;
    if (!brut.id) { let id = luSlug(brut.nom), k = 2; const ids = this.produits().map(x => x.id); while (ids.includes(id)) id = luSlug(brut.nom) + '-' + k++; brut.id = id;
      brut.ordre = Math.max(-1, ...this.produits().map(x => x.ordre ?? 0)) + 1; brut.visible = brut.visible !== false; }
    if (!LU_DEMO) return LuFirebase.setProduit(brut);
    const l = this._read(LU_KEY.prod, () => []), i = l.findIndex(x => x.id === brut.id);
    if (i >= 0) l[i] = brut; else l.push(brut);
    return this._write(LU_KEY.prod, l) ? brut : null;
  },
  supprimerProduit(id) {
    if (!LU_DEMO) return LuFirebase.supprimerProduit(id);
    this._write(LU_KEY.prod, this._read(LU_KEY.prod, () => []).filter(x => x.id !== id));
  },
  deplacer(id, sens) {
    const l = this.produits(), i = l.findIndex(x => x.id === id), j = i + sens;
    if (i < 0 || j < 0 || j >= l.length) return;
    [l[i], l[j]] = [l[j], l[i]];
    l.forEach((p, k) => { p.ordre = k; this.enregistrerProduit(p); });
  },
  /* Stock : par parfum et par format (dans la fiche du parfum) + coffrets */
  stock(id, ml) { if (id === 'coffret') return (LU_DEMO ? this._read(LU_KEY.stock, () => ({})) : LuFirebase.cache.stock).coffret ?? 0;
    return (this.produit(id)?.stock || {})[ml] ?? 0; },
  setStock(id, ml, n) {
    n = Math.max(0, n | 0);
    if (id === 'coffret') { if (!LU_DEMO) return LuFirebase.setCoffret(n); return this._write(LU_KEY.stock, { coffret: n }); }
    const p = this.produit(id); if (!p) return; p.stock = { ...(p.stock || {}), [ml]: n }; this.enregistrerProduit(p);
  },
  commandes() { return LU_DEMO ? this._read(LU_KEY.cmd, () => []) : LuFirebase.cache.cmd; },
  passerCommande(cmd) {
    if (!LU_DEMO) return LuFirebase.passerCommande(cmd);
    const list = this.commandes();
    cmd.num = list.reduce((m, c) => Math.max(m, c.num), 1043) + 1;
    cmd.id = 'c' + cmd.num; cmd.statut = 'nouvelle'; cmd.date = Date.now();
    cmd.lignes.forEach(l => this.setStock(l.id, l.ml, this.stock(l.id, l.ml) - l.qte));
    this._write(LU_KEY.cmd, [cmd, ...list]);
    return Promise.resolve(cmd);
  },
  majCommande(id, champs) {
    if (!LU_DEMO) return LuFirebase.majCommande(id, champs);
    this._write(LU_KEY.cmd, this.commandes().map(c => c.id === id ? { ...c, ...champs } : c));
  },
  supprimerCommande(id) {
    if (!LU_DEMO) return LuFirebase.supprimerCommande(id);
    this._write(LU_KEY.cmd, this.commandes().filter(c => c.id !== id));
  },
  reinitialiser() { Object.values(LU_KEY).forEach(k => localStorage.removeItem(k)); return this.init(); },
  ecouter(fn) {
    if (!LU_DEMO) return LuFirebase.ecouter(fn);
    window.addEventListener('storage', e => { if (Object.values(LU_KEY).includes(e.key)) fn(e.key); });
  }
};

/* ---------- Branche Firebase (activée quand apiKey est rempli) ---------- */
const LuFirebase = {
  cache: { prod: [], stock: {}, cmd: [] }, fns: [], db: null, f: null,
  async init() {
    const v = '10.12.2';
    const app = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-app.js`);
    this.f = await import(`https://www.gstatic.com/firebasejs/${v}/firebase-firestore.js`);
    this.db = this.f.getFirestore(app.initializeApp(firebaseConfig));
    const { collection, doc, onSnapshot, query, orderBy } = this.f;
    let pret; const premier = new Promise(r => pret = r);
    onSnapshot(collection(this.db, 'produits'), s => { this.cache.prod = s.docs.map(d => ({ ...d.data(), id: d.id })); pret(); this.fns.forEach(f => f('prod')); });
    onSnapshot(doc(this.db, 'reglages', 'coffret'), d => { this.cache.stock = { coffret: d.data()?.stock ?? 0 }; this.fns.forEach(f => f('stock')); });
    if (window.LU_ADMIN) onSnapshot(query(collection(this.db, 'commandes'), orderBy('date', 'desc')), s => {
      this.cache.cmd = s.docs.map(d => ({ id: d.id, ...d.data() })); this.fns.forEach(f => f('cmd'));
    });
    return premier;
  },
  setProduit(p) { const { doc, setDoc } = this.f; const { id, ...d } = p; setDoc(doc(this.db, 'produits', id), d); return p; },
  supprimerProduit(id) { const { doc, deleteDoc } = this.f; return deleteDoc(doc(this.db, 'produits', id)); },
  setCoffret(n) { const { doc, setDoc } = this.f; return setDoc(doc(this.db, 'reglages', 'coffret'), { stock: n }); },
  async passerCommande(cmd) {
    // En production, le stock est retiré par une Cloud Function au paiement (Stripe).
    const { collection, addDoc } = this.f;
    cmd.num = Math.floor(Date.now() / 1000) % 100000; cmd.statut = 'nouvelle'; cmd.date = Date.now();
    const r = await addDoc(collection(this.db, 'commandes'), cmd); cmd.id = r.id; return cmd;
  },
  majCommande(id, champs) { const { doc, updateDoc } = this.f; return updateDoc(doc(this.db, 'commandes', id), champs); },
  supprimerCommande(id) { const { doc, deleteDoc } = this.f; return deleteDoc(doc(this.db, 'commandes', id)); },
  ecouter(fn) { this.fns.push(fn); }
};

const luArgent = n => n.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' });
