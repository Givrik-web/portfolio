/* =========================================================
   DecantMTL — données partagées (site + espace équipe)
   Tant que firebaseConfig n'est pas rempli, tout est gardé
   dans ce navigateur (mode démo). Une fois rempli, les parfums,
   commandes et réglages passent par Firebase (Firestore).
   ========================================================= */
const firebaseConfig = {
  apiKey: "A_REMPLACER",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
const DM_DEMO = firebaseConfig.apiKey === "A_REMPLACER";

/* ---------- Familles olfactives (couleur du flacon) ---------- */
const FAMILLES = {
  frais:      { label: 'Frais',      tint: '#bcd9e4' },
  aromatique: { label: 'Aromatique', tint: '#c9dcc2' },
  boise:      { label: 'Boisé',      tint: '#d6bf9e' },
  ambre:      { label: 'Ambré',      tint: '#e3bd7f' },
  floral:     { label: 'Floral',     tint: '#efc6d1' },
  gourmand:   { label: 'Gourmand',   tint: '#e2bfa3' },
  cuir:       { label: 'Cuir',       tint: '#b89c84' },
  muse:       { label: 'Musqué',     tint: '#e6ded2' }
};
const GENRES = { homme: 'Homme', femme: 'Femme', unisexe: 'Unisexe' };

/* ---------- Catalogue de départ (exemples, prix à confirmer) ---------- */
const DM_SEED = [
  { brand: 'Dior', name: 'Sauvage Eau de Parfum', genre: 'homme', famille: 'aromatique', notes: 'Bergamote, lavande, ambroxan', price: 25, stock: true, nouveau: false, pop: 10 },
  { brand: 'Chanel', name: 'Bleu de Chanel Eau de Parfum', genre: 'homme', famille: 'boise', notes: 'Agrumes, encens, bois de santal', price: 28, stock: true, nouveau: false, pop: 9 },
  { brand: 'Creed', name: 'Aventus', genre: 'homme', famille: 'frais', notes: 'Ananas, bouleau, musc', price: 45, stock: true, nouveau: false, pop: 9 },
  { brand: 'Parfums de Marly', name: 'Layton', genre: 'homme', famille: 'ambre', notes: 'Pomme, lavande, vanille', price: 38, stock: true, nouveau: true, pop: 8 },
  { brand: 'Maison Francis Kurkdjian', name: 'Baccarat Rouge 540', genre: 'unisexe', famille: 'ambre', notes: 'Safran, ambre gris, cèdre', price: 48, stock: true, nouveau: false, pop: 10 },
  { brand: 'Le Labo', name: 'Santal 33', genre: 'unisexe', famille: 'boise', notes: 'Santal, cuir, cardamome', price: 42, stock: false, nouveau: false, pop: 7 },
  { brand: 'Tom Ford', name: 'Ombré Leather', genre: 'unisexe', famille: 'cuir', notes: 'Cuir, jasmin, patchouli', price: 35, stock: true, nouveau: false, pop: 6 },
  { brand: 'Yves Saint Laurent', name: 'Y Eau de Parfum', genre: 'homme', famille: 'aromatique', notes: 'Pomme, sauge, fève tonka', price: 24, stock: true, nouveau: false, pop: 7 },
  { brand: 'Versace', name: 'Eros', genre: 'homme', famille: 'gourmand', notes: 'Menthe, vanille, fève tonka', price: 20, stock: true, nouveau: false, pop: 8 },
  { brand: 'Valentino', name: 'Born in Roma Uomo', genre: 'homme', famille: 'boise', notes: 'Sauge, vétiver, gingembre', price: 26, stock: true, nouveau: true, pop: 6 },
  { brand: 'Yves Saint Laurent', name: 'Libre', genre: 'femme', famille: 'floral', notes: 'Lavande, fleur d’oranger, vanille', price: 26, stock: true, nouveau: false, pop: 8 },
  { brand: 'Lancôme', name: 'La Vie est Belle', genre: 'femme', famille: 'gourmand', notes: 'Iris, praliné, vanille', price: 24, stock: true, nouveau: false, pop: 7 },
  { brand: 'Dior', name: 'Miss Dior Eau de Parfum', genre: 'femme', famille: 'floral', notes: 'Rose, muguet, musc', price: 27, stock: true, nouveau: false, pop: 6 },
  { brand: 'Kilian', name: 'Love, Don’t Be Shy', genre: 'femme', famille: 'gourmand', notes: 'Guimauve, fleur d’oranger, vanille', price: 44, stock: true, nouveau: true, pop: 5 }
];
/* ---------- Gestion : données d'exemple pour la démo ---------- */
function dmSeedGestion(perfumes){
  let r = 7; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  const day = d => Date.now() - d * 864e5;
  const P = n => perfumes.find(p => p.name === n) || perfumes[0];
  const achats = [
    ['Sauvage Eau de Parfum', 100, 120, 118], ['Bleu de Chanel Eau de Parfum', 100, 140, 112], ['Aventus', 100, 300, 104],
    ['Layton', 125, 250, 96], ['Baccarat Rouge 540', 70, 265, 90], ['Eros', 100, 85, 88], ['Libre', 90, 140, 70],
    ['Sauvage Eau de Parfum', 100, 120, 64], ['La Vie est Belle', 100, 130, 61], ['Ombré Leather', 100, 180, 55],
    ['Baccarat Rouge 540', 70, 265, 40], ['Sauvage Eau de Parfum', 100, 120, 30], ['Y Eau de Parfum', 100, 120, 26], ['Eros', 100, 85, 20], ['Aventus', 50, 175, 14]
  ].map(([n, ml, cost, d], i) => ({ id: 'a' + i, perfumeId: P(n).id, brand: P(n).brand, name: P(n).name, ml, cost, supplier: i % 3 ? 'Sephora' : 'Hudson’s Bay', date: day(d) }));
  const best = ['Sauvage Eau de Parfum', 'Baccarat Rouge 540', 'Aventus', 'Eros', 'Bleu de Chanel Eau de Parfum', 'Layton', 'Libre', 'La Vie est Belle', 'Ombré Leather', 'Y Eau de Parfum'];
  const ventes = [], CLIENTS = ['Karim B.', 'Sarah L.', 'Mamadou D.', 'Jessica T.', 'Olivier P.', 'Fatou S.', 'Kevin N.', 'Amélie R.'];
  for (let i = 0; i < 70; i++) {
    const d = Math.floor(rnd() * 115) + 1, k = 1 + Math.floor(rnd() * 2), items = [];
    for (let j = 0; j < k; j++) { const p = P(best[Math.floor(Math.pow(rnd(), 1.6) * best.length)]); const ex = items.find(x => x.perfumeId === p.id); if (ex) ex.qty++; else items.push({ perfumeId: p.id, brand: p.brand, name: p.name, qty: 1, price: p.price }); }
    const sub = items.reduce((s, x) => s + x.qty * x.price, 0), discount = rnd() < .22 ? (sub >= 60 ? 10 : 5) : 0;
    const who = rnd() < .55 ? CLIENTS[Math.floor(rnd() * CLIENTS.length)] : '';
    ventes.push({ id: 's' + i, date: day(d), channel: rnd() < .7 ? 'Instagram' : 'En personne', client: who, items, discount, total: sub - discount, note: '' });
  }
  const depenses = [
    ['Flacons vides 10 ml (lot de 100)', 'Flacons et étiquettes', 65, 117], ['Étiquettes imprimées', 'Flacons et étiquettes', 28, 110], ['Seringues et entonnoirs', 'Matériel', 19, 109],
    ['Flacons vides 10 ml (lot de 100)', 'Flacons et étiquettes', 65, 50], ['Pub Instagram', 'Publicité', 40, 35], ['Essence livraisons', 'Livraison', 30, 12]
  ].map(([note, category, amount, d], i) => ({ id: 'e' + i, note, category, amount, date: day(d) }));
  return { achats, ventes, depenses };
}
/* ---------- Commandes du site : exemples pour la démo ---------- */
function dmSeedOrders(perfumes){
  const P = n => perfumes.find(p => p.name === n) || perfumes[0], h = x => Date.now() - x * 36e5;
  const mk = (ref, name, phone, contact, mode, list, status, hrs, extra = {}) => {
    const items = list.map(([n, qty]) => { const p = P(n); return { id: p.id, brand: p.brand, name: p.name, price: p.price, qty }; });
    const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0), deliveryFee = mode === 'livraison' && subtotal < 60 ? 5 : 0;
    return { id: 'o' + ref, ref, name, phone, email: '', insta: extra.insta || '', contact, mode, address: mode === 'livraison' ? (extra.addr || '') : '', note: extra.note || '',
      items, subtotal, deliveryFee, total: subtotal + deliveryFee, status, createdAt: h(hrs), ...(extra.lang ? { lang: extra.lang } : {}) };
  };
  return [
    mk('K7QF', 'Karim Benali', '514 555-0142', 'texto', 'livraison', [['Aventus', 1], ['Sauvage Eau de Parfum', 1]], 'nouvelle', 1.5, { addr: '4521 rue Saint-Denis, app. 3, H2J 2L4', note: 'Dispo après 18 h', lang: 'ar' }),
    mk('P2MX', 'Sarah Lemieux', '438 555-0198', 'instagram', 'ramassage', [['Libre', 1], ['La Vie est Belle', 1], ['Baccarat Rouge 540', 1]], 'nouvelle', 5, { insta: '@sarah.lmx' }),
    mk('D9TA', 'Mamadou Diallo', '514 555-0107', 'appel', 'ramassage', [['Layton', 1]], 'contactee', 26),
    mk('R4LB', 'Jessica Tremblay', '450 555-0163', 'texto', 'livraison', [['Miss Dior Eau de Parfum', 2]], 'confirmee', 48, { addr: '1200 boul. de Maisonneuve O, H3A 0A1' }),
    mk('H8VC', 'Olivier Pelletier', '514 555-0119', 'texto', 'ramassage', [['Bleu de Chanel Eau de Parfum', 1], ['Eros', 1]], 'remise', 96),
    mk('W3NE', 'Fatou Sow', '438 555-0175', 'instagram', 'livraison', [['Baccarat Rouge 540', 1]], 'remise', 170, { insta: '@fatou.sow', addr: '88 rue Jarry E, H2P 1T1' })
  ];
}
const DM_SETTINGS_DEFAULT = {
  deliveryFee: 5,           // frais de livraison à Montréal
  freeFrom: 60,             // livraison gratuite dès ce montant (0 = jamais)
  zone: 'Île de Montréal',
  pickup: 'Montréal, adresse exacte envoyée par message',
  delay: '24 h',            // délai pour contacter le client
  langs: ['fr', 'en', 'ar'], // langues offertes sur le site
  instagram: 'decantmtl_',   // compte Instagram de la boutique (sans @)
  phone: '',                // numéro pour appeler ou texter (affiché sur le site si rempli)
  whatsapp: '',             // numéro WhatsApp (bouton sur le site si rempli)
  announce: '',             // message de la bande du haut (vide = message automatique)
  minOrder: 0,              // commande minimum en $ (0 = aucun)
  promos: [                 // codes promo : pct = %, amt = $
    { code: 'BIENVENUE10', type: 'pct', value: 10, on: true }
  ],
  mlPerDecant: 10.5,        // ml utilisés par décant (10 ml + perte au transvasement)
  lowStock: 30              // alerte « à racheter » sous ce nombre de ml
};

/* ---------- Saisons ---------- */
const SAISONS = { hiver: 'Hiver', printemps: 'Printemps', ete: 'Été', automne: 'Automne' };
// Saisons d'un parfum : choisies dans la gestion, sinon devinées selon la famille
function dmSaisons(p){
  if (Array.isArray(p.saisons)) return p.saisons;
  return { frais: ['printemps', 'ete'], aromatique: ['printemps', 'ete'], floral: ['printemps', 'ete'], boise: ['automne', 'hiver'], ambre: ['automne', 'hiver'],
    gourmand: ['automne', 'hiver'], cuir: ['automne', 'hiver'], muse: ['printemps', 'automne'] }[p.famille] || [];
}
// Saison en cours à Montréal
function dmSaisonNow(d = new Date()){ const m = d.getMonth(); return m === 11 || m < 2 ? 'hiver' : m < 5 ? 'printemps' : m < 8 ? 'ete' : 'automne'; }
// Code promo : renvoie { code, amount } ou null
function dmPromo(settings, code, sub){
  const c = String(code || '').trim().toUpperCase(); if (!c) return null;
  const p = (settings.promos || []).find(x => x.on !== false && String(x.code).toUpperCase() === c); if (!p) return null;
  const v = Number(p.value) || 0, amount = p.type === 'pct' ? Math.round(sub * v) / 100 : Math.min(sub, v);
  return amount > 0 ? { code: p.code.toUpperCase(), amount: Math.round(amount * 100) / 100, type: p.type, value: v } : null;
}
const dmDigits = s => String(s || '').replace(/\D/g, '');

/* ---------- Petits outils ---------- */
const dmEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dmMoney = n => `${Number(n).toFixed(Number(n) % 1 ? 2 : 0).replace('.', ',')} $`;
const dmId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function dmFmtPhone(e){
  let d = e.target.value.replace(/\D/g, '');
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  d = d.slice(0, 10);
  e.target.value = d.length > 6 ? `${d.slice(0,3)} ${d.slice(3,6)}-${d.slice(6)}` : d.length > 3 ? `${d.slice(0,3)} ${d.slice(3)}` : d;
}

/* ---------- Le flacon de 10 ml (dessin), teinté selon la famille ---------- */
function dmVial(p, uid){
  const t = (FAMILLES[p.famille] || FAMILLES.muse).tint, id = 'v' + (uid || dmId());
  const raw = (p.brand || '').toUpperCase(), label = dmEsc(raw.length > 16 ? raw.split(/\s+/).map(w => w[0]).join('') : raw);
  return `<svg class="vial" viewBox="0 0 120 220" role="img" aria-label="Flacon de 10 ml : ${dmEsc(p.brand)} ${dmEsc(p.name)}">
    <defs>
      <linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="#fff" stop-opacity=".15"/><stop offset=".8" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>
      <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}" stop-opacity=".75"/><stop offset="1" stop-color="${t}"/></linearGradient>
      <linearGradient id="${id}c" x1="0" x2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".45" stop-color="#5a5a5a"/><stop offset="1" stop-color="#151515"/></linearGradient>
    </defs>
    <ellipse cx="60" cy="211" rx="30" ry="5" fill="#000" opacity=".08"/>
    <rect x="44" y="8" width="32" height="46" rx="6" fill="url(#${id}c)"/>
    <rect x="47" y="54" width="26" height="10" fill="#b7b2aa"/>
    <rect x="34" y="64" width="52" height="144" rx="14" fill="#fff" stroke="#d9d3c9" stroke-width="1.5"/>
    <rect x="37" y="92" width="46" height="113" rx="11" fill="url(#${id}l)"/>
    <rect x="34" y="64" width="52" height="144" rx="14" fill="url(#${id}g)"/>
    <rect x="40" y="128" width="40" height="44" rx="3" fill="#fff" opacity=".93"/>
    <text x="60" y="146" text-anchor="middle" font-family="'Bodoni Moda',Georgia,serif" font-size="9" letter-spacing=".5" fill="#141414">DECANT</text>
    <text x="60" y="157" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="5.2" letter-spacing=".8" fill="#6f6a63">${label}</text>
    <text x="60" y="166" text-anchor="middle" font-family="Manrope,Arial,sans-serif" font-size="5" fill="#9a948b">10 ml</text>
  </svg>`;
}
const dmVisual = (p, uid) => p.photo ? `<img class="photo" src="${dmEsc(p.photo)}" alt="${dmEsc(p.brand + ' ' + p.name)}" loading="lazy">` : dmVial(p, uid);

/* ---------- Photo : réduite à 600 px avant d'être gardée ---------- */
function dmResizePhoto(file, max = 600){
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); resolve(c.toDataURL('image/jpeg', .82));
    };
    img.onerror = reject; img.src = url;
  });
}

/* =========================================================
   Accès aux données : même interface en démo et avec Firebase
   DB.watchPerfumes(cb) · DB.savePerfume(p) · DB.deletePerfume(id)
   DB.watchSettings(cb) · DB.saveSettings(s)
   DB.placeOrder(o) · DB.watchOrders(cb) · DB.updateOrder(id, data)
   DB.signIn(email, pass) · DB.signOut() · DB.onAuth(cb)
   DB.watchCol(nom, cb) · DB.addDoc(nom, data) · DB.delDoc(nom, id)
     (achats, ventes, depenses, journal : réservés à l'équipe)
   ========================================================= */
window.DB = (() => {
  if (DM_DEMO) {
    const K = { p: 'dm-perfumes', o: 'dm-orders', s: 'dm-settings' };
    const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
    const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k })); };
    if (!localStorage.getItem(K.p)) localStorage.setItem(K.p, JSON.stringify(DM_SEED.map((p, i) => ({ ...p, gain: Math.round(p.price * .45), id: 'p' + (i + 1), createdAt: Date.now() - (DM_SEED.length - i) * 864e5 }))));
    const watch = (k, d, cb) => { cb(read(k, d)); const h = e => { if (e.key === k) cb(read(k, d)); }; addEventListener('storage', h); return () => removeEventListener('storage', h); };
    let authCb = null;
    if (!localStorage.getItem(K.o)) localStorage.setItem(K.o, JSON.stringify(dmSeedOrders(read(K.p, []))));
    if (!localStorage.getItem('dm-ventes')) { const g = dmSeedGestion(read(K.p, [])); localStorage.setItem('dm-achats', JSON.stringify(g.achats)); localStorage.setItem('dm-ventes', JSON.stringify(g.ventes)); localStorage.setItem('dm-depenses', JSON.stringify(g.depenses)); }
    return {
      demo: true,
      watchCol: (name, cb) => watch('dm-' + name, [], cb),
      addDoc: async (name, data) => { const all = read('dm-' + name, []); const id = dmId(); all.unshift({ ...data, id }); write('dm-' + name, all); return id; },
      delDoc: async (name, id) => write('dm-' + name, read('dm-' + name, []).filter(x => x.id !== id)),
      watchPerfumes: cb => watch(K.p, [], cb),
      savePerfume: async p => { const all = read(K.p, []); const id = p.id || dmId(); const i = all.findIndex(x => x.id === id); const v = { ...p, id, createdAt: p.createdAt || Date.now() }; if (i >= 0) all[i] = v; else all.unshift(v); write(K.p, all); return id; },
      deletePerfume: async id => write(K.p, read(K.p, []).filter(x => x.id !== id)),
      watchSettings: cb => watch(K.s, DM_SETTINGS_DEFAULT, s => cb({ ...DM_SETTINGS_DEFAULT, ...s })),
      saveSettings: async s => write(K.s, s),
      placeOrder: async o => { const all = read(K.o, []); const id = dmId(); all.unshift({ ...o, id, status: 'nouvelle', createdAt: Date.now() }); write(K.o, all); return id; },
      watchOrders: cb => watch(K.o, [], cb),
      updateOrder: async (id, data) => write(K.o, read(K.o, []).map(x => x.id === id ? { ...x, ...data } : x)),
      signIn: async () => { sessionStorage.setItem('dm-in', '1'); authCb && authCb({}); },
      signOut: async () => { sessionStorage.removeItem('dm-in'); authCb && authCb(null); },
      onAuth: cb => { authCb = cb; setTimeout(() => cb(sessionStorage.getItem('dm-in') ? {} : null)); }
    };
  }
  // ----- Firebase -----
  const ready = (async () => {
    const { initializeApp } = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js');
    const fs = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js');
    const au = await import('https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js');
    const app = initializeApp(firebaseConfig);
    return { fs, au, db: fs.getFirestore(app), auth: au.getAuth(app) };
  })();
  const later = fn => (...a) => { let un = null, stop = false; ready.then(x => { if (!stop) un = fn(x, ...a); }); return () => { stop = true; un && un(); }; };
  return {
    demo: false,
    watchCol: later(({ fs, db }, name, cb) => fs.onSnapshot(fs.collection(db, name), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))))),
    addDoc: async (name, data) => { const { fs, db } = await ready; const ref = await fs.addDoc(fs.collection(db, name), data); return ref.id; },
    delDoc: async (name, id) => { const { fs, db } = await ready; await fs.deleteDoc(fs.doc(db, name, id)); },
    watchPerfumes: later(({ fs, db }, cb) => fs.onSnapshot(fs.collection(db, 'perfumes'), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))))),
    savePerfume: async p => { const { fs, db } = await ready; const { id, ...data } = p; const ref = id ? fs.doc(db, 'perfumes', id) : fs.doc(fs.collection(db, 'perfumes')); await fs.setDoc(ref, { ...data, createdAt: data.createdAt || Date.now() }); return ref.id; },
    deletePerfume: async id => { const { fs, db } = await ready; await fs.deleteDoc(fs.doc(db, 'perfumes', id)); },
    watchSettings: later(({ fs, db }, cb) => fs.onSnapshot(fs.doc(db, 'settings', 'boutique'), d => cb({ ...DM_SETTINGS_DEFAULT, ...(d.data() || {}) }))),
    saveSettings: async s => { const { fs, db } = await ready; await fs.setDoc(fs.doc(db, 'settings', 'boutique'), s); },
    placeOrder: async o => { const { fs, db } = await ready; const ref = await fs.addDoc(fs.collection(db, 'orders'), { ...o, status: 'nouvelle', createdAt: Date.now() }); return ref.id; },
    watchOrders: later(({ fs, db }, cb) => fs.onSnapshot(fs.query(fs.collection(db, 'orders'), fs.orderBy('createdAt', 'desc')), s => cb(s.docs.map(d => ({ id: d.id, ...d.data() }))))),
    updateOrder: async (id, data) => { const { fs, db } = await ready; await fs.updateDoc(fs.doc(db, 'orders', id), data); },
    signIn: async (e, p) => { const { au, auth } = await ready; await au.signInWithEmailAndPassword(auth, e, p); },
    signOut: async () => { const { au, auth } = await ready; await au.signOut(auth); },
    onAuth: cb => { ready.then(({ au, auth }) => au.onAuthStateChanged(auth, cb)); }
  };
})();
