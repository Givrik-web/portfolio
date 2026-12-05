/* =========================================================
   Lueur — illustrations des parfums (SVG fait maison)
   scene(produit, uid, {decor:true}) → chaîne SVG
   ========================================================= */
(function () {
  let seed = 1, C = {};
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const R = (a, b) => a + rnd() * (b - a);

  function defs(p, u) {
    const c = p.c;
    return `<defs>
      <linearGradient id="${u}liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.liq1}"/><stop offset="1" stop-color="${c.liq2}"/></linearGradient>
      <radialGradient id="${u}liqhi" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e4f1c"/><stop offset=".18" stop-color="#d9b867"/><stop offset=".36" stop-color="#fbedb8"/><stop offset=".55" stop-color="#b8903e"/><stop offset=".78" stop-color="#e8cd85"/><stop offset="1" stop-color="#5e4216"/></linearGradient>
      <linearGradient id="${u}goldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d6" stop-opacity=".7"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
      <linearGradient id="${u}glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".03"/><stop offset=".9" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient>
      <linearGradient id="${u}hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="${u}glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${c.glow}" stop-opacity=".75"/><stop offset=".45" stop-color="${c.glow}" stop-opacity=".22"/><stop offset="1" stop-color="${c.glow}" stop-opacity="0"/></radialGradient>
      <radialGradient id="${u}shadow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity="${p.c.clair ? .28 : .6}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <filter id="${u}blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${u}soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.2"/></filter>
      ${(themeDefs[p.decor] || themeDefs.lueur)(p, u)}
    </defs>`;
  }

  /* ---------- Flacon ---------- */
  function bottle(p, u) {
    const c = p.c, lab = c.label;
    const body = 'M232 300 H368 Q402 300 402 334 V558 Q402 592 368 592 H232 Q198 592 198 558 V334 Q198 300 232 300 Z';
    const ridges = Array.from({ length: 13 }, (_, i) => `<line x1="${252 + i * 8}" y1="150" x2="${252 + i * 8}" y2="250" stroke="#4a3410" stroke-opacity=".22" stroke-width="1.2"/>`).join('');
    return `<g class="flacon">
      <ellipse cx="300" cy="598" rx="170" ry="18" fill="url(#${u}shadow)"/>
      <path d="${body}" fill="${c.liq2}" fill-opacity=".35"/>
      <path d="M214 336 Q214 322 228 322 H372 Q386 322 386 336 V560 Q386 576 370 576 H230 Q214 576 214 560 Z" fill="url(#${u}liq)"/>
      <path d="M214 336 Q214 322 228 322 H372 Q386 322 386 336 V560 Q386 576 370 576 H230 Q214 576 214 560 Z" fill="url(#${u}liqhi)"/>
      <path d="M214 340 Q300 330 386 340" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none"/>
      <rect x="198" y="572" width="204" height="20" rx="10" fill="#fff" fill-opacity=".10"/>
      <path d="${body}" fill="url(#${u}glass)" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
      <rect x="216" y="318" width="13" height="252" rx="6.5" fill="url(#${u}hl)" opacity=".75"/>
      <rect x="378" y="330" width="5" height="220" rx="2.5" fill="#fff" opacity=".28"/>
      <g class="etiquette">
        <rect x="246" y="438" width="108" height="66" rx="2" fill="#fff" fill-opacity=".10" stroke="${c.accent}" stroke-opacity=".7" stroke-width="1"/>
        <text x="300" y="469" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="21" letter-spacing="5" fill="${lab}" fill-opacity=".95">${p.etiquette || 'LUEUR'}</text>
        <text x="300" y="489" text-anchor="middle" font-family="Jost, Helvetica, sans-serif" font-size="7.5" letter-spacing="2.4" fill="${lab}" fill-opacity=".8">${String(p.sousEtiquette || p.nom).toUpperCase().slice(0, 22)}</text>
      </g>
      <rect x="274" y="268" width="52" height="36" fill="url(#${u}liq)" opacity=".55"/>
      <rect x="274" y="268" width="52" height="36" fill="url(#${u}glass)" stroke="#fff" stroke-opacity=".4"/>
      <rect x="262" y="250" width="76" height="24" rx="4" fill="url(#${u}gold)"/>
      <rect x="262" y="250" width="76" height="24" rx="4" fill="url(#${u}goldv)"/>
      <rect x="244" y="138" width="112" height="118" rx="12" fill="url(#${u}gold)"/>
      ${ridges}
      <rect x="244" y="138" width="112" height="118" rx="12" fill="url(#${u}goldv)"/>
      <rect x="252" y="142" width="96" height="5" rx="2.5" fill="#fff" opacity=".45"/>
      <rect x="266" y="146" width="9" height="104" rx="4.5" fill="#fff" opacity=".35"/>
    </g>`;
  }

  /* ---------- Photo du produit (si le commerçant en ajoute une) ---------- */
  function photo(p, u) {
    if (p.photoDetouree === false) { // photo avec son propre fond : cadre arrondi simple
      return `<g class="flacon"><defs><clipPath id="${u}card"><rect x="110" y="70" width="380" height="540" rx="28"/></clipPath></defs>
        <ellipse cx="300" cy="618" rx="190" ry="16" fill="url(#${u}shadow)"/>
        <image href="${p.photo}" x="110" y="70" width="380" height="540" preserveAspectRatio="xMidYMid slice" clip-path="url(#${u}card)"/></g>`;
    }
    // flacon détouré : posé sur un sol clair, ombre de contact et léger reflet
    return `<g class="flacon">
      <ellipse cx="300" cy="590" rx="140" ry="13" fill="url(#${u}shadow)"/>
      <ellipse cx="300" cy="589" rx="78" ry="5" fill="#000" opacity=".2"/>
      <image href="${p.photo}" x="120" y="90" width="360" height="500" preserveAspectRatio="xMidYMax meet"/>
    </g>`;
  }

  /* ---------- Petits éléments ---------- */
  const petal = (r) => `M0 0 C ${-r * .62} ${-r * .28} ${-r * .72} ${-r * 1.08} 0 ${-r * 1.22} C ${r * .72} ${-r * 1.08} ${r * .62} ${-r * .28} 0 0 Z`;
  function rose(u, cx, cy, s, rot = 0) {
    let g = `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">`;
    const rings = [[7, 46, 0], [6, 36, 25], [5, 26, 10], [4, 17, 40], [3, 10, 15]];
    rings.forEach(([n, r, off], k) => {
      for (let i = 0; i < n; i++) g += `<path d="${petal(r)}" transform="rotate(${off + i * 360 / n})" fill="url(#${u}pet${k % 2})" stroke="${C.d3}" stroke-opacity=".35" stroke-width=".8"/>`;
    });
    return g + `<circle r="5" fill="${C.d3}"/><path d="M-4 -2 Q0 -7 5 -1" stroke="${C.d1}" stroke-opacity=".5" fill="none"/></g>`;
  }
  const loosePetal = (u, x, y, s, r, cls = '') => `<g class="${cls}"><path d="${petal(34)}" transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${s * .8})" fill="url(#${u}pet0)" stroke="${C.d3}" stroke-opacity=".3"/></g>`;

  function leaf(x, y, s, r, fill, vein = true) {
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C 30 -46 104 -50 140 0 C 104 50 30 46 0 0 Z" fill="${fill}"/>${vein ? '<path d="M4 0 Q70 -4 136 0" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>' + [30, 55, 80, 105].map(v => `<path d="M${v} -1 Q${v + 14} -14 ${v + 24} -26 M${v} 1 Q${v + 14} 14 ${v + 24} 26" stroke="#000" stroke-opacity=".14" stroke-width="1.4" fill="none"/>`).join('') : ''}</g>`;
  }
  const MAPLE = '0,-52 -9,-35 -20,-40 -16,-15 -35,-28 -40,-20 -48,-24 -42,-6 -50,0 -26,14 -30,24 -6,18 -3,44 3,44 6,18 30,24 26,14 50,0 42,-6 48,-24 40,-20 35,-28 16,-15 20,-40 9,-35';
  function lime(u, x, y, r, rot) {
    let g = `<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="${r}" fill="#6c9a1a"/><circle r="${r * .9}" fill="#f3f7c8"/><circle r="${r * .82}" fill="#cde65a"/>`;
    for (let i = 0; i < 10; i++) g += `<path d="M0 0 L${r * .74} -${r * .2} A ${r * .76} ${r * .76} 0 0 1 ${r * .74} ${r * .2} Z" transform="rotate(${i * 36})" fill="#e3f27a" stroke="#f6fbd6" stroke-width="2"/>`;
    return g + `<circle r="${r * .1}" fill="#f6fbd6"/></g>`;
  }
  function flower(x, y, s, rot) {
    let g = `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">`;
    for (let i = 0; i < 5; i++) g += `<ellipse cx="0" cy="-17" rx="10" ry="18" transform="rotate(${i * 72})" fill="#fffaf0" stroke="#e9d6ae" stroke-width="1"/>`;
    for (let i = 0; i < 5; i++) g += `<ellipse cx="0" cy="-10" rx="4" ry="8" transform="rotate(${i * 72 + 36})" fill="#f7e7bd" opacity=".8"/>`;
    return g + `<circle r="6" fill="#e2b84a"/><circle r="3" fill="#b9862a"/></g>`;
  }
  function flake(x, y, s, cls) {
    let g = `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85">`;
    for (let i = 0; i < 6; i++) g += `<g transform="rotate(${i * 60})"><line x1="0" y1="0" x2="0" y2="-18"/><line x1="0" y1="-10" x2="-5" y2="-15"/><line x1="0" y1="-10" x2="5" y2="-15"/></g>`;
    return g + '</g>';
  }
  function crystal(u, x, y, h, w, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M${-w / 2} 0 V${-h} L0 ${-h - w * .9} L${w / 2} ${-h} V0 Z" fill="url(#${u}cry)"/><path d="M0 0 V${-h - w * .9}" stroke="#fff" stroke-opacity=".35"/><path d="M${-w / 2} ${-h} L0 ${-h - w * .9} L0 ${-h}" fill="#fff" fill-opacity=".18"/></g>`;
  }
  const sparkle = (x, y, s, cls = '') => `<path class="${cls}" d="M${x} ${y - s} Q${x + s * .15} ${y - s * .15} ${x + s} ${y} Q${x + s * .15} ${y + s * .15} ${x} ${y + s} Q${x - s * .15} ${y + s * .15} ${x - s} ${y} Q${x - s * .15} ${y - s * .15} ${x} ${y - s} Z" fill="#fff"/>`;
  const particles = (n, col, cls) => Array.from({ length: n }, (_, i) => `<circle class="${cls} d${i % 4}" cx="${R(40, 560).toFixed(0)}" cy="${R(60, 560).toFixed(0)}" r="${R(1, 3.2).toFixed(1)}" fill="${col}" opacity="${R(.3, .8).toFixed(2)}"/>`).join('');

  /* ---------- Défs propres à chaque ambiance ---------- */
  const themeDefs = {
    roses: (p, u) => `<linearGradient id="${u}pet0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.liq1}"/><stop offset=".6" stop-color="${C.d2}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>
      <linearGradient id="${u}pet1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.d1}"/><stop offset=".55" stop-color="${C.d2}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>`,
    eau: (p, u) => `<linearGradient id="${u}w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.d2}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>
      <linearGradient id="${u}w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.d1}"/><stop offset=".3" stop-color="${C.d2}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>`,
    soie: (p, u) => `<linearGradient id="${u}silk" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#fffdf8"/><stop offset=".4" stop-color="${C.d2}"/><stop offset=".7" stop-color="#fffaf0"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>
      <linearGradient id="${u}silk2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.d2}"/><stop offset=".5" stop-color="#fffdf7"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>`,
    foret: (p, u) => `<linearGradient id="${u}moss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.d2}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>
      <linearGradient id="${u}ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity=".22"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></linearGradient>
      <linearGradient id="${u}maple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6a23a"/><stop offset=".6" stop-color="#d4421e"/><stop offset="1" stop-color="#8e1f12"/></linearGradient>`,
    lueur: (p, u) => `<linearGradient id="${u}ped" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.d3}"/><stop offset=".45" stop-color="${C.d1}"/><stop offset="1" stop-color="${C.d3}"/></linearGradient>
      <radialGradient id="${u}bok" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.d1}" stop-opacity=".55"/><stop offset="1" stop-color="${C.d1}" stop-opacity="0"/></radialGradient>`,
    nuit: (p, u) => `<linearGradient id="${u}cry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.accent}" stop-opacity=".95"/><stop offset=".5" stop-color="${C.d1}" stop-opacity=".85"/><stop offset="1" stop-color="${C.d3}" stop-opacity=".95"/></linearGradient>
      <radialGradient id="${u}moon" cx=".4" cy=".4" r=".6"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#d9d2f2"/></radialGradient>
      <mask id="${u}cres"><circle cx="470" cy="140" r="46" fill="#fff"/><circle cx="492" cy="124" r="42" fill="#000"/></mask>
      <linearGradient id="${u}snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf9ff"/><stop offset="1" stop-color="${C.d1}"/></linearGradient>`
  };

  /* ---------- Décors : derrière / devant le flacon ---------- */
  const decor = {
    roses: (p, u) => ({
      back: rose(u, 128, 520, 1.35, 12) + rose(u, 488, 556, 1.0, -20) + rose(u, 520, 210, .55, 40)
        + loosePetal(u, 92, 230, 1, 40, 'fl1') + loosePetal(u, 150, 140, .7, -30, 'fl2') + loosePetal(u, 470, 330, .8, 120, 'fl1'),
      front: loosePetal(u, 210, 630, 1.1, 75) + loosePetal(u, 420, 622, .9, -60) + loosePetal(u, 520, 420, .9, 200, 'fl2') + loosePetal(u, 70, 400, .8, 160, 'fl1')
        + particles(16, C.accent, 'pt')
    }),
    eau: (p, u) => ({
      back: `<path d="M-10 470 C 90 420 160 470 240 438 C 330 400 430 370 520 410 C 566 430 600 424 620 414 L620 660 L-10 660 Z" fill="url(#${u}w1)" opacity=".9"/>
        <path d="M380 420 C 440 300 560 290 600 360 C 560 330 500 340 470 400 Z" fill="url(#${u}w2)" opacity=".95"/>
        <path d="M600 360 C 560 330 500 340 470 400" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/>`
        + lime(u, 470, 230, 44, 18) + lime(u, 118, 300, 30, -30),
      front: `<path d="M-10 566 C 70 522 150 600 262 564 C 360 534 450 520 620 576 L620 660 L-10 660 Z" fill="url(#${u}w2)"/>
        <path d="M-10 566 C 70 522 150 600 262 564 C 360 534 450 520 620 576" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-dasharray="40 8 14 6 60 10" fill="none"/>
        <path d="M-10 612 C 120 590 250 640 380 606 S 560 600 620 620 L620 660 L-10 660Z" fill="${C.d3}" opacity=".8"/>`
        + Array.from({ length: 22 }, (_, i) => `<ellipse class="pt d${i % 4}" cx="${(i % 2 ? R(140, 200) : R(405, 470)).toFixed(0)}" cy="${R(400, 560).toFixed(0)}" rx="${R(2, 6).toFixed(1)}" ry="${R(3, 8).toFixed(1)}" fill="#dff4ff" opacity="${R(.4, .85).toFixed(2)}"/>`).join('')
        + lime(u, 520, 600, 34, 60)
    }),
    soie: (p, u) => ({
      back: `<path d="M30 640 C 150 480 250 540 320 410 C 390 280 500 250 590 120 L612 156 C 530 300 430 330 368 446 C 296 580 190 560 76 660 Z" fill="url(#${u}silk)"/>
        <path d="M30 640 C 150 480 250 540 320 410 C 390 280 500 250 590 120" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>
        <path d="M0 360 C 90 300 160 380 250 300 C 320 236 360 220 430 230 L430 252 C 370 246 330 262 268 320 C 180 400 100 330 0 392 Z" fill="url(#${u}silk2)" opacity=".85"/>`
        + flower(520, 330, 1.2, 10) + flower(90, 250, .9, 30) + particles(14, C.d3, 'pt'),
      front: `<path d="M96 622 Q240 590 372 630" stroke="#3a2414" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M100 619 Q240 588 368 626" stroke="#7a5233" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".7"/>
        <path d="M300 640 Q430 600 540 618" stroke="#2e1c10" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M304 637 Q430 598 536 615" stroke="#6b4529" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7"/>`
        + flower(150, 590, 1.1, -12) + flower(470, 590, .95, 20)
    }),
    foret: (p, u) => ({
      back: [[-60, 160], [30, 120], [120, 130], [210, 150]].map(([x, w]) => `<path d="M${300 + x} -10 L${300 + x + w} -10 L${300 + x * 2.2 + w * 1.6} 660 L${300 + x * 2.2} 660 Z" fill="url(#${u}ray)"/>`).join('')
        + leaf(300, 600, 1.9, -150, C.d3) + leaf(300, 600, 1.8, -30, C.liq2) + leaf(300, 600, 1.5, -118, C.d2) + leaf(300, 600, 1.5, -62, C.d2)
        + leaf(300, 610, 1.3, -170, C.d3) + leaf(300, 610, 1.3, -10, C.d3) + particles(18, C.accent, 'pt'),
      front: `<ellipse cx="300" cy="618" rx="290" ry="52" fill="url(#${u}moss)"/>`
        + Array.from({ length: 70 }, (_, i) => { const x = R(20, 580), dy = Math.sqrt(Math.max(0, 1 - ((x - 300) / 290) ** 2)) * 46; return `<circle cx="${x.toFixed(0)}" cy="${(618 - dy * R(.55, 1)).toFixed(0)}" r="${R(5, 13).toFixed(1)}" fill="${[C.d2, C.liq1, C.liq2, C.d1, C.d2][i % 5]}"/>`; }).join('')
        + leaf(80, 600, .8, -40, C.d2) + leaf(520, 610, .7, -150, C.liq2)
        + `<g transform="translate(470 560) rotate(-24) scale(.95)"><polygon points="${MAPLE}" fill="url(#${u}maple)"/><path d="M0 40 V-40" stroke="#7a1a0e" stroke-width="1.5" opacity=".6"/></g>`
        + `<g transform="translate(128 548) rotate(30) scale(.6)"><polygon points="${MAPLE}" fill="url(#${u}maple)" opacity=".9"/></g>`
    }),
    lueur: (p, u) => ({
      back: `<circle cx="300" cy="380" r="230" fill="none" stroke="${C.d1}" stroke-opacity=".22"/><circle cx="300" cy="380" r="270" fill="none" stroke="${C.d1}" stroke-opacity=".12"/>`
        + Array.from({ length: 9 }, (_, i) => `<circle class="fl${i % 2 + 1}" cx="${R(40, 560).toFixed(0)}" cy="${R(80, 520).toFixed(0)}" r="${R(14, 46).toFixed(0)}" fill="url(#${u}bok)"/>`).join('')
        + particles(22, C.accent, 'pt'),
      front: `<ellipse cx="300" cy="606" rx="200" ry="26" fill="url(#${u}ped)" opacity=".95"/><path d="M100 606 V628 A200 26 0 0 0 500 628 V606" fill="${C.d3}" opacity=".9"/><ellipse cx="300" cy="606" rx="200" ry="26" fill="none" stroke="#fff" stroke-opacity=".35"/>`
    }),
    nuit: (p, u) => ({
      back: Array.from({ length: 60 }, (_, i) => `<circle class="${i % 3 ? '' : 'tw d' + (i % 4)}" cx="${R(0, 600).toFixed(0)}" cy="${R(0, 420).toFixed(0)}" r="${R(.6, 2).toFixed(1)}" fill="#fff" opacity="${R(.3, .9).toFixed(2)}"/>`).join('')
        + `<circle cx="470" cy="140" r="70" fill="${C.accent}" opacity=".12"/><circle cx="470" cy="140" r="46" fill="url(#${u}moon)" mask="url(#${u}cres)"/>`
        + sparkle(120, 120, 10, 'tw d1') + sparkle(530, 300, 7, 'tw d2') + sparkle(80, 380, 6, 'tw d3')
        + crystal(u, 118, 600, 120, 40, -16) + crystal(u, 160, 610, 80, 32, 8) + crystal(u, 80, 615, 60, 26, -32)
        + crystal(u, 480, 605, 100, 36, 14) + crystal(u, 520, 612, 64, 28, 30),
      front: `<path d="M-10 600 C 80 570 180 600 300 588 C 420 576 520 566 620 590 L620 660 L-10 660 Z" fill="url(#${u}snow)"/>
        <path d="M-10 600 C 80 570 180 600 300 588 C 420 576 520 566 620 590" stroke="#fff" stroke-width="2" fill="none" opacity=".9"/>`
        + flake(90, 220, 1, 'fl1') + flake(530, 420, .8, 'fl2') + flake(200, 110, .6, 'fl2') + flake(420, 260, .5, 'fl1') + flake(60, 470, .7, 'fl2')
        + particles(20, '#ffffff', 'pt')
    })
  };

  window.scene = function (p, uid, opts = {}) {
    seed = p.id.length * 97 + 13;
    const u = uid + '-';
    C = p.c;
    const d = opts.decor === false || (p.photo && opts.photo !== false) ? { back: '', front: '' } : (decor[p.decor] || decor.lueur)(p, u);
    return `<svg viewBox="0 0 600 660" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flacon ${p.nom}" preserveAspectRatio="xMidYMid meet">
      ${defs(p, u)}
      <circle cx="300" cy="400" r="300" fill="url(#${u}glow)"/>
      <g class="deco-back">${d.back}</g>
      ${p.photo && opts.photo !== false ? photo(p, u) : bottle(p, u)}
      <g class="deco-front">${d.front}</g>
    </svg>`;
  };
})();
