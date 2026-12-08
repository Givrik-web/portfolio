/* =========================================================
   DecantMTL — langues du site (français, anglais, arabe)
   - Le site s'ouvre dans la langue du téléphone si elle est offerte.
   - Le bouton FR / EN / ع change la langue (choix retenu).
   - Les langues offertes et la langue par défaut se règlent
     dans la gestion (Réglages > Langues du site).
   ========================================================= */
const DM_LANGS = {
  fr: { label: 'Français', short: 'FR' },
  en: { label: 'English', short: 'EN' },
  ar: { label: 'العربية', short: 'ع', rtl: true }
};
const DM_LANG_KEYS = Object.keys(DM_LANGS);
let dmLang = 'fr';

const DM_T = {
  fr: {
    newEyebrow: 'Tout juste arrivés', newH: 'Nouveautés', seeNew: 'Voir les nouveautés', seeSeason: 'Voir tous',
    seasonEyebrow: 'La sélection de la saison', seasonH_hiver: "Parfums d'hiver", seasonH_printemps: 'Parfums de printemps', seasonH_ete: "Parfums d'été", seasonH_automne: "Parfums d'automne",
    seasonAria: 'Saison', seasonAll: 'Toutes les saisons', season_hiver: 'Hiver', season_printemps: 'Printemps', season_ete: 'Été', season_automne: 'Automne', now: 'maintenant',
    promoPh: 'Code promo', promoApply: 'Appliquer', promoOk: 'Code {c} : −{x}', promoRemove: 'Retirer', promoBad: 'Ce code ne fonctionne pas.', promoLine: 'Rabais ({c})',
    minMsg: 'Commande minimum : {x}. Ajoutez encore {y}.',
    whatsapp: 'WhatsApp', byWhatsapp: 'sur WhatsApp', waHello: 'Bonjour DecantMTL ! J’ai une question.',
    faqWa: 'Nous écrire sur WhatsApp', faqPWa: 'Une autre question ? Nous répondons rapidement sur WhatsApp.', faqPPhone: 'Une autre question ? Appelez-nous ou écrivez-nous.', askWa: 'Une question ? Écris-nous sur',
    docTitle: 'DecantMTL — Parfums de luxe en décants de 10 ml · Montréal', docDesc: 'DecantMTL : décants de 10 ml de parfums authentiques (Dior, Chanel, Creed, Tom Ford…). Commande en ligne, ramassage ou livraison à Montréal.',
    top: 'Décants authentiques en 10 ml · Ramassage et livraison à Montréal',
    topFree: 'Décants authentiques en 10 ml · <b>Livraison gratuite dès {x}</b> à Montréal',
    navParfums: 'Parfums', navHow: 'Comment ça marche', navFaq: 'Questions', cart: 'Panier', cartOpen: 'Ouvrir le panier', langLabel: 'Langue',
    eyebrow: 'Décants de parfums · Montréal',
    h1: 'Le parfum<br>de luxe, <em>en&nbsp;10&nbsp;ml.</em>',
    heroP: "Portez les grandes maisons au quotidien, sans payer le flacon complet. Choisissez vos parfums, envoyez votre commande, et nous vous contactons pour la remise à Montréal.",
    seeAll: 'Voir les parfums',
    factCount: 'parfums disponibles', factFrom: 'le décant de 10 ml', factCity: 'Montréal', factMode: 'ramassage ou livraison', from: 'dès {x}',
    seal: 'AUTHENTIQUE', most: 'Le plus demandé',
    p1t: 'Le vrai parfum, en 10 ml', p1: 'Un vaporisateur facile à glisser dans votre sac, pour plusieurs semaines.',
    p2t: 'Une fraction du prix', p2: "Les grandes maisons, à partir du prix d'un lunch.",
    p3t: '100 % authentique', p3: 'Transvasé à la main depuis des bouteilles originales.',
    catEyebrow: 'Le catalogue', catH: 'Nos parfums', catP: 'Des parfums authentiques, transvasés à la main dans des vaporisateurs de 10 ml.',
    search: 'Chercher une marque, un parfum, une note…', searchAria: 'Chercher un parfum',
    famAria: 'Famille olfactive', famAll: 'Toutes les familles', sortAria: 'Trier',
    sPop: 'Les plus populaires', sNew: 'Nouveautés', sAsc: 'Prix croissant', sDesc: 'Prix décroissant',
    forWho: 'Pour qui', gAll: 'Tous', homme: 'Homme', femme: 'Femme', unisexe: 'Unisexe',
    count1: '{n} parfum', countN: '{n} parfums',
    out: 'Rupture', isNew: 'Nouveau', add: 'Ajouter', ml: '10 ml', qtyOf: 'Quantité de {x}', minus1: 'Retirer un', plus1: 'Ajouter un',
    none: 'Aucun parfum ne correspond à votre recherche.', showAll: 'Tout afficher',
    howEyebrow: 'Simple et sans paiement en ligne', howH: 'Comment ça marche', howP: 'Pas de paiement en ligne : nous confirmons tout avec vous avant la remise.',
    s1t: 'Choisissez vos parfums', s1: 'Ajoutez un ou plusieurs décants de 10 ml à votre panier.',
    s2t: 'Envoyez votre commande', s2: "Votre nom, votre numéro, et ramassage ou livraison. C'est tout.",
    s3t: 'Nous vous contactons', s3: "Nous vous contactons d'ici {d} pour confirmer votre commande et le paiement.",
    s4t: 'Vous recevez vos parfums', s4: 'Ramassage à Montréal, ou livraison à votre porte ({z}).',
    faqH: 'Questions', faqP: 'Une autre question ? Nous répondons rapidement sur Instagram.', faqBtn: 'Écrire à @decantmtl_',
    q1: "C'est quoi, un décant ?", a1: "Un décant, c'est une petite quantité d'un parfum authentique, transvasée de la bouteille d'origine dans un vaporisateur de 10 ml. Vous portez le vrai parfum, sans payer le grand format.",
    q2: 'Les parfums sont-ils authentiques ?', a2: "Oui. Chaque décant vient d'une bouteille originale achetée chez un détaillant. DecantMTL n'est affilié à aucune des maisons de parfum présentées.",
    q3: 'Combien de temps dure un décant de 10 ml ?', a3: 'Environ une centaine de vaporisations, soit plusieurs semaines si vous le portez tous les jours. Idéal pour varier vos parfums sans acheter plusieurs flacons complets.',
    q4: 'Ramassage et livraison', a4: 'Ramassage : {p}. Livraison ({z}) : {fee}. Vous choisissez en envoyant votre commande.',
    feeFree: 'gratuite', feeFrom: "{x}, gratuite dès {y} d'achat", feeShort: '{x} · gratuite dès {y}',
    q5: 'Comment se fait le paiement ?', a5: "Aucun paiement sur le site. Après votre commande, nous vous contactons pour la confirmer et convenir du paiement et de la remise.",
    footP: 'Décants de 10 ml de parfums authentiques. Ramassage et livraison à Montréal.', follow: 'Nous suivre', shop: 'Boutique', allP: 'Tous les parfums', team: 'Espace équipe',
    legal: "Les noms de marques appartiennent à leurs propriétaires ; DecantMTL n'est affilié à aucune maison de parfum.", siteBy: 'Site par',
    cartAria: 'Panier', close: 'Fermer le panier', yourCart: 'Votre panier', yourOrder: 'Votre commande', thanks: 'Merci !', keepShop: 'Continuer à magasiner', empty: 'Votre panier est vide.',
    gone: 'Plus en stock : retiré de la commande', sub: 'Sous-total', subN1: 'Sous-total ({n} décant)', subNN: 'Sous-total ({n} décants)', checkout: 'Passer la commande', payLater: 'Aucun paiement maintenant : nous vous contactons pour confirmer.',
    back: '← Modifier le panier', name: 'Nom', phone: 'Cellulaire', email: 'Courriel', optional: '(facultatif)', insta: 'Instagram', instaPh: '@votrecompte',
    contactBy: 'Être contacté par', texto: 'Texto', appel: 'Appel', instagram: 'Instagram',
    mode: 'Remise', pickup: 'Ramassage', pickupSub: 'Gratuit · Montréal', delivery: 'Livraison', free: 'Gratuit',
    addr: 'Adresse de livraison', addrPh: 'Numéro, rue, appartement, code postal', note: 'Note', notePh: 'Disponibilités, questions…',
    total: 'Total', send: 'Envoyer ma commande', sending: 'Envoi…', nothingNow: "Rien à payer maintenant. Nous vous contactons d'ici {d}.",
    missing: 'Il manque {x}.', mName: 'votre nom', mPhone: 'un numéro de cellulaire à 10 chiffres', mAddr: 'votre adresse de livraison', mInsta: 'votre Instagram', mItem: 'au moins un parfum en stock', sep: ', ',
    fail: "La commande n'a pas pu être envoyée. Vérifiez votre connexion et réessayez.",
    sent: 'Commande envoyée', byTexto: 'par texto', byAppel: 'par téléphone', byInstagram: 'sur Instagram', whatShip: 'la livraison', whatPick: 'la date de ramassage',
    doneP: "Nous vous contactons {how} d'ici {d} pour confirmer votre commande, le paiement et {what}.", ask: 'Une question ? Écris-nous sur Instagram',
    added: '{x} ajouté au panier', hours: 'h',
    zoneDef: 'Île de Montréal', pickDef: 'Montréal, adresse exacte envoyée par message'
  },
  en: {
    newEyebrow: 'Just arrived', newH: 'New in', seeNew: 'See what’s new', seeSeason: 'See all',
    seasonEyebrow: 'This season’s picks', seasonH_hiver: 'Winter scents', seasonH_printemps: 'Spring scents', seasonH_ete: 'Summer scents', seasonH_automne: 'Fall scents',
    seasonAria: 'Season', seasonAll: 'All seasons', season_hiver: 'Winter', season_printemps: 'Spring', season_ete: 'Summer', season_automne: 'Fall', now: 'now',
    promoPh: 'Promo code', promoApply: 'Apply', promoOk: 'Code {c}: −{x}', promoRemove: 'Remove', promoBad: 'This code doesn’t work.', promoLine: 'Discount ({c})',
    minMsg: 'Minimum order: {x}. Add {y} more.',
    whatsapp: 'WhatsApp', byWhatsapp: 'on WhatsApp', waHello: 'Hi DecantMTL! I have a question.',
    faqWa: 'Message us on WhatsApp', faqPWa: 'Another question? We reply fast on WhatsApp.', faqPPhone: 'Another question? Call or text us.', askWa: 'A question? Message us on',
    docTitle: 'DecantMTL — Luxury perfume in 10 ml decants · Montreal', docDesc: 'DecantMTL: 10 ml decants of authentic perfumes (Dior, Chanel, Creed, Tom Ford…). Order online, pickup or delivery in Montreal.',
    top: 'Authentic 10 ml decants · Pickup and delivery in Montreal',
    topFree: 'Authentic 10 ml decants · <b>Free delivery from {x}</b> in Montreal',
    navParfums: 'Perfumes', navHow: 'How it works', navFaq: 'FAQ', cart: 'Cart', cartOpen: 'Open the cart', langLabel: 'Language',
    eyebrow: 'Perfume decants · Montreal',
    h1: 'Luxury<br>perfume, <em>in&nbsp;10&nbsp;ml.</em>',
    heroP: "Wear the great perfume houses every day, without paying for the full bottle. Pick your perfumes, send your order, and we'll contact you for pickup or delivery in Montreal.",
    seeAll: 'See the perfumes',
    factCount: 'perfumes available', factFrom: 'per 10 ml decant', factCity: 'Montreal', factMode: 'pickup or delivery', from: 'from {x}',
    seal: 'AUTHENTIC', most: 'Most wanted',
    p1t: 'The real perfume, in 10 ml', p1: 'A spray that slips easily into your bag and lasts for weeks.',
    p2t: 'A fraction of the price', p2: 'The great houses, for about the price of lunch.',
    p3t: '100% authentic', p3: 'Hand-decanted from original bottles.',
    catEyebrow: 'The catalogue', catH: 'Our perfumes', catP: 'Authentic perfumes, hand-decanted into 10 ml sprays.',
    search: 'Search a brand, a perfume, a note…', searchAria: 'Search a perfume',
    famAria: 'Scent family', famAll: 'All families', sortAria: 'Sort',
    sPop: 'Most popular', sNew: 'Newest', sAsc: 'Price: low to high', sDesc: 'Price: high to low',
    forWho: 'For whom', gAll: 'All', homme: 'Men', femme: 'Women', unisexe: 'Unisex',
    count1: '{n} perfume', countN: '{n} perfumes',
    out: 'Sold out', isNew: 'New', add: 'Add', ml: '10 ml', qtyOf: 'Quantity of {x}', minus1: 'Remove one', plus1: 'Add one',
    none: 'No perfume matches your search.', showAll: 'Show all',
    howEyebrow: 'Simple, no online payment', howH: 'How it works', howP: 'No online payment: we confirm everything with you before you get your order.',
    s1t: 'Pick your perfumes', s1: 'Add one or more 10 ml decants to your cart.',
    s2t: 'Send your order', s2: "Your name, your number, and pickup or delivery. That's it.",
    s3t: 'We contact you', s3: 'We contact you within {d} to confirm your order and payment.',
    s4t: 'Get your perfumes', s4: 'Pickup in Montreal, or delivery to your door ({z}).',
    faqH: 'Questions', faqP: 'Another question? We reply fast on Instagram.', faqBtn: 'Message @decantmtl_',
    q1: 'What is a decant?', a1: 'A decant is a small amount of an authentic perfume, transferred from the original bottle into a 10 ml spray. You wear the real perfume without paying for the full size.',
    q2: 'Are the perfumes authentic?', a2: 'Yes. Every decant comes from an original bottle bought from a retailer. DecantMTL is not affiliated with any of the perfume houses shown.',
    q3: 'How long does a 10 ml decant last?', a3: 'About a hundred sprays, or several weeks if you wear it every day. Perfect for switching scents without buying several full bottles.',
    q4: 'Pickup and delivery', a4: 'Pickup: {p}. Delivery ({z}): {fee}. You choose when you send your order.',
    feeFree: 'free', feeFrom: '{x}, free from {y}', feeShort: '{x} · free from {y}',
    q5: 'How do I pay?', a5: 'No payment on the site. After your order, we contact you to confirm it and agree on payment and pickup or delivery.',
    footP: '10 ml decants of authentic perfumes. Pickup and delivery in Montreal.', follow: 'Follow us', shop: 'Shop', allP: 'All perfumes', team: 'Team area',
    legal: 'Brand names belong to their owners; DecantMTL is not affiliated with any perfume house.', siteBy: 'Site by',
    cartAria: 'Cart', close: 'Close the cart', yourCart: 'Your cart', yourOrder: 'Your order', thanks: 'Thank you!', keepShop: 'Keep shopping', empty: 'Your cart is empty.',
    gone: 'Out of stock: removed from the order', sub: 'Subtotal', subN1: 'Subtotal ({n} decant)', subNN: 'Subtotal ({n} decants)', checkout: 'Place my order', payLater: "Nothing to pay now: we'll contact you to confirm.",
    back: '← Edit the cart', name: 'Name', phone: 'Mobile', email: 'Email', optional: '(optional)', insta: 'Instagram', instaPh: '@youraccount',
    contactBy: 'We contact you by', texto: 'Text', appel: 'Call', instagram: 'Instagram',
    mode: 'Pickup or delivery', pickup: 'Pickup', pickupSub: 'Free · Montreal', delivery: 'Delivery', free: 'Free',
    addr: 'Delivery address', addrPh: 'Number, street, apartment, postal code', note: 'Note', notePh: 'Availability, questions…',
    total: 'Total', send: 'Send my order', sending: 'Sending…', nothingNow: "Nothing to pay now. We'll contact you within {d}.",
    missing: 'Missing: {x}.', mName: 'your name', mPhone: 'a 10-digit mobile number', mAddr: 'your delivery address', mInsta: 'your Instagram', mItem: 'at least one perfume in stock', sep: ', ',
    fail: "The order couldn't be sent. Check your connection and try again.",
    sent: 'Order sent', byTexto: 'by text', byAppel: 'by phone', byInstagram: 'on Instagram', whatShip: 'the delivery', whatPick: 'the pickup date',
    doneP: "We'll contact you {how} within {d} to confirm your order, payment and {what}.", ask: 'A question? Message us on Instagram',
    added: '{x} added to your cart', hours: 'hours',
    zoneDef: 'Island of Montreal', pickDef: 'Montreal, exact address sent by message'
  },
  ar: {
    newEyebrow: 'وصل حديثًا', newH: 'الجديد', seeNew: 'عرض الجديد', seeSeason: 'عرض الكل',
    seasonEyebrow: 'مختارات الموسم', seasonH_hiver: 'عطور الشتاء', seasonH_printemps: 'عطور الربيع', seasonH_ete: 'عطور الصيف', seasonH_automne: 'عطور الخريف',
    seasonAria: 'الموسم', seasonAll: 'كل المواسم', season_hiver: 'الشتاء', season_printemps: 'الربيع', season_ete: 'الصيف', season_automne: 'الخريف', now: 'الآن',
    promoPh: 'رمز الخصم', promoApply: 'تطبيق', promoOk: 'الرمز {c}: −{x}', promoRemove: 'إزالة', promoBad: 'هذا الرمز غير صالح.', promoLine: 'خصم ({c})',
    minMsg: 'الحد الأدنى للطلب: {x}. أضف {y}.',
    whatsapp: 'واتساب', byWhatsapp: 'على واتساب', waHello: 'مرحبًا DecantMTL! عندي سؤال.',
    faqWa: 'راسلنا على واتساب', faqPWa: 'عندك سؤال آخر؟ نرد بسرعة على واتساب.', faqPPhone: 'عندك سؤال آخر؟ اتصل بنا أو راسلنا.', askWa: 'عندك سؤال؟ راسلنا على',
    docTitle: 'DecantMTL — عطور فاخرة بحجم 10 مل · مونتريال', docDesc: 'DecantMTL: ديكانت 10 مل من عطور أصلية (ديور، شانيل، كريد، توم فورد…). اطلب عبر الإنترنت، استلام أو توصيل في مونتريال.',
    top: 'ديكانت أصلي بحجم 10 مل · استلام وتوصيل في مونتريال',
    topFree: 'ديكانت أصلي بحجم 10 مل · <b>توصيل مجاني ابتداءً من {x}</b> في مونتريال',
    navParfums: 'العطور', navHow: 'كيف نعمل', navFaq: 'الأسئلة', cart: 'السلة', cartOpen: 'فتح السلة', langLabel: 'اللغة',
    eyebrow: 'عطور ديكانت · مونتريال',
    h1: 'العطر الفاخر،<br><em>بحجم 10 مل.</em>',
    heroP: 'تعطّر بأرقى دور العطور كل يوم دون أن تدفع ثمن الزجاجة الكاملة. اختر عطورك وأرسل طلبك، وسنتواصل معك للتسليم في مونتريال.',
    seeAll: 'تصفّح العطور',
    factCount: 'عطر متوفر', factFrom: 'لديكانت 10 مل', factCity: 'مونتريال', factMode: 'استلام أو توصيل', from: 'من {x}',
    seal: 'أصلي', most: 'الأكثر طلبًا',
    p1t: 'العطر الأصلي بحجم 10 مل', p1: 'بخّاخ صغير يسهل حمله في حقيبتك ويكفيك لأسابيع.',
    p2t: 'بجزء من السعر', p2: 'أرقى دور العطور بسعر وجبة غداء تقريبًا.',
    p3t: 'أصلي 100٪', p3: 'يُعبّأ يدويًا من زجاجات أصلية.',
    catEyebrow: 'الكتالوج', catH: 'عطورنا', catP: 'عطور أصلية تُعبّأ يدويًا في بخّاخات بحجم 10 مل.',
    search: 'ابحث عن ماركة أو عطر أو نوتة…', searchAria: 'ابحث عن عطر',
    famAria: 'العائلة العطرية', famAll: 'كل العائلات', sortAria: 'الترتيب',
    sPop: 'الأكثر رواجًا', sNew: 'الأحدث', sAsc: 'السعر: من الأقل', sDesc: 'السعر: من الأعلى',
    forWho: 'لمن', gAll: 'الكل', homme: 'رجالي', femme: 'نسائي', unisexe: 'للجنسين',
    count1: 'عطر واحد', countN: 'عدد العطور: {n}',
    out: 'نفد', isNew: 'جديد', add: 'أضف', ml: '10 مل', qtyOf: 'كمية {x}', minus1: 'إزالة واحد', plus1: 'إضافة واحد',
    none: 'لا يوجد عطر يطابق بحثك.', showAll: 'عرض الكل',
    howEyebrow: 'بسيط وبدون دفع عبر الإنترنت', howH: 'كيف نعمل', howP: 'لا دفع عبر الإنترنت: نؤكد كل شيء معك قبل التسليم.',
    s1t: 'اختر عطورك', s1: 'أضف ديكانت واحدًا أو أكثر بحجم 10 مل إلى سلتك.',
    s2t: 'أرسل طلبك', s2: 'اسمك ورقمك، واستلام أو توصيل. هذا كل شيء.',
    s3t: 'نتواصل معك', s3: 'نتواصل معك خلال {d} لتأكيد طلبك وطريقة الدفع.',
    s4t: 'استلم عطورك', s4: 'استلام في مونتريال، أو توصيل إلى بابك ({z}).',
    faqH: 'أسئلة', faqP: 'عندك سؤال آخر؟ نرد بسرعة على إنستغرام.', faqBtn: 'راسلنا على إنستغرام',
    q1: 'ما هو الديكانت؟', a1: 'الديكانت كمية صغيرة من عطر أصلي تُنقل من الزجاجة الأصلية إلى بخّاخ بحجم 10 مل. تتعطّر بالعطر الحقيقي دون أن تدفع ثمن الحجم الكامل.',
    q2: 'هل العطور أصلية؟', a2: 'نعم. كل ديكانت مأخوذ من زجاجة أصلية مشتراة من متجر. DecantMTL غير تابعة لأي من دور العطور المعروضة.',
    q3: 'كم يدوم ديكانت 10 مل؟', a3: 'حوالي مئة رشّة، أي عدة أسابيع إذا استعملته كل يوم. مثالي لتنويع عطورك دون شراء عدة زجاجات كاملة.',
    q4: 'الاستلام والتوصيل', a4: 'الاستلام: {p}. التوصيل ({z}): {fee}. تختار عند إرسال طلبك.',
    feeFree: 'مجاني', feeFrom: '{x}، ومجاني ابتداءً من {y}', feeShort: '{x} · مجاني من {y}',
    q5: 'كيف أدفع؟', a5: 'لا دفع على الموقع. بعد طلبك نتواصل معك لتأكيده والاتفاق على الدفع والتسليم.',
    footP: 'ديكانت 10 مل من عطور أصلية. استلام وتوصيل في مونتريال.', follow: 'تابعنا', shop: 'المتجر', allP: 'كل العطور', team: 'مساحة الفريق',
    legal: 'أسماء الماركات ملك لأصحابها؛ DecantMTL غير تابعة لأي دار عطور.', siteBy: 'تصميم الموقع',
    cartAria: 'السلة', close: 'إغلاق السلة', yourCart: 'سلتك', yourOrder: 'طلبك', thanks: 'شكرًا!', keepShop: 'متابعة التسوق', empty: 'سلتك فارغة.',
    gone: 'نفد من المخزون: أُزيل من الطلب', sub: 'المجموع الفرعي', subN1: 'المجموع الفرعي (ديكانت واحد)', subNN: 'المجموع الفرعي ({n} ديكانت)', checkout: 'إتمام الطلب', payLater: 'لا دفع الآن: سنتواصل معك للتأكيد.',
    back: '→ تعديل السلة', name: 'الاسم', phone: 'رقم الجوال', email: 'البريد الإلكتروني', optional: '(اختياري)', insta: 'إنستغرام', instaPh: '@حسابك',
    contactBy: 'نتواصل معك عبر', texto: 'رسالة نصية', appel: 'مكالمة', instagram: 'إنستغرام',
    mode: 'التسليم', pickup: 'استلام', pickupSub: 'مجاني · مونتريال', delivery: 'توصيل', free: 'مجاني',
    addr: 'عنوان التوصيل', addrPh: 'الرقم، الشارع، الشقة، الرمز البريدي', note: 'ملاحظة', notePh: 'أوقاتك المتاحة، أسئلة…',
    total: 'المجموع', send: 'أرسل طلبي', sending: 'جارٍ الإرسال…', nothingNow: 'لا شيء للدفع الآن. سنتواصل معك خلال {d}.',
    missing: 'ينقص: {x}.', mName: 'اسمك', mPhone: 'رقم جوال من 10 أرقام', mAddr: 'عنوان التوصيل', mInsta: 'حسابك على إنستغرام', mItem: 'عطر واحد متوفر على الأقل', sep: '، ',
    fail: 'تعذّر إرسال الطلب. تحقق من اتصالك وحاول مجددًا.',
    sent: 'تم إرسال الطلب', byTexto: 'برسالة نصية', byAppel: 'بالهاتف', byInstagram: 'على إنستغرام', whatShip: 'التوصيل', whatPick: 'موعد الاستلام',
    doneP: 'سنتواصل معك {how} خلال {d} لتأكيد طلبك والدفع و{what}.', ask: 'عندك سؤال؟ راسلنا على إنستغرام',
    added: 'تمت إضافة {x} إلى السلة', hours: 'ساعة',
    zoneDef: 'جزيرة مونتريال', pickDef: 'مونتريال، يُرسل العنوان الدقيق برسالة'
  }
};

/* Familles olfactives */
const DM_FAM_T = {
  en: { frais: 'Fresh', aromatique: 'Aromatic', boise: 'Woody', ambre: 'Amber', floral: 'Floral', gourmand: 'Gourmand', cuir: 'Leather', muse: 'Musky' },
  ar: { frais: 'منعش', aromatique: 'عشبي', boise: 'خشبي', ambre: 'عنبري', floral: 'زهري', gourmand: 'حلو', cuir: 'جلدي', muse: 'مسكي' }
};

/* Notes courantes : traduites toutes seules ; une note inconnue reste telle quelle */
const DM_NOTES = {
  'bergamote': ['bergamot', 'برغموت'], 'lavande': ['lavender', 'خزامى'], 'ambroxan': ['ambroxan', 'أمبروكسان'], 'agrumes': ['citrus', 'حمضيات'],
  'encens': ['incense', 'بخور'], 'bois de santal': ['sandalwood', 'خشب الصندل'], 'santal': ['sandalwood', 'صندل'], 'ananas': ['pineapple', 'أناناس'],
  'bouleau': ['birch', 'خشب البتولا'], 'musc': ['musk', 'مسك'], 'musc blanc': ['white musk', 'مسك أبيض'], 'pomme': ['apple', 'تفاح'], 'vanille': ['vanilla', 'فانيليا'],
  'safran': ['saffron', 'زعفران'], 'ambre gris': ['ambergris', 'عنبر رمادي'], 'ambre': ['amber', 'عنبر'], 'cedre': ['cedar', 'أرز'], 'cuir': ['leather', 'جلد'],
  'cardamome': ['cardamom', 'هيل'], 'jasmin': ['jasmine', 'ياسمين'], 'patchouli': ['patchouli', 'باتشولي'], 'sauge': ['sage', 'مريمية'],
  'feve tonka': ['tonka bean', 'حبوب التونكا'], 'tonka': ['tonka', 'تونكا'], 'menthe': ['mint', 'نعناع'], 'vetiver': ['vetiver', 'نجيل الهند'], 'gingembre': ['ginger', 'زنجبيل'],
  "fleur d'oranger": ['orange blossom', 'زهر البرتقال'], 'neroli': ['neroli', 'نيرولي'], 'iris': ['iris', 'سوسن'], 'praline': ['praline', 'برالين'], 'rose': ['rose', 'ورد'],
  'muguet': ['lily of the valley', 'زنبق الوادي'], 'guimauve': ['marshmallow', 'مارشميلو'], 'oud': ['oud', 'عود'], 'bois de oud': ['oud wood', 'خشب العود'],
  'poivre': ['pepper', 'فلفل'], 'poivre rose': ['pink pepper', 'فلفل وردي'], 'poivre noir': ['black pepper', 'فلفل أسود'], 'citron': ['lemon', 'ليمون'],
  'mandarine': ['mandarin', 'يوسفي'], 'orange': ['orange', 'برتقال'], 'pamplemousse': ['grapefruit', 'جريب فروت'], 'tubereuse': ['tuberose', 'مسك الروم'],
  'caramel': ['caramel', 'كراميل'], 'cafe': ['coffee', 'قهوة'], 'tabac': ['tobacco', 'تبغ'], 'miel': ['honey', 'عسل'], 'violette': ['violet', 'بنفسج'],
  'framboise': ['raspberry', 'توت العليق'], 'poire': ['pear', 'كمثرى'], 'cassis': ['blackcurrant', 'كشمش أسود'], 'amande': ['almond', 'لوز'],
  'cannelle': ['cinnamon', 'قرفة'], 'myrrhe': ['myrrh', 'مر'], 'sel marin': ['sea salt', 'ملح البحر'], 'notes marines': ['marine notes', 'نوتات بحرية'],
  'basilic': ['basil', 'ريحان'], 'geranium': ['geranium', 'غرنوقي'], 'lys': ['lily', 'زنبق'], 'pivoine': ['peony', 'فاوانيا'], 'magnolia': ['magnolia', 'ماغنوليا'],
  'figue': ['fig', 'تين'], 'noix de coco': ['coconut', 'جوز الهند'], 'cacao': ['cocoa', 'كاكاو'], 'chocolat': ['chocolate', 'شوكولاتة'], 'rhum': ['rum', 'رم'],
  'cypres': ['cypress', 'سرو'], 'pin': ['pine', 'صنوبر'], 'labdanum': ['labdanum', 'لادن'], 'benjoin': ['benzoin', 'جاوي'], 'fleurs blanches': ['white flowers', 'زهور بيضاء'],
  'pistache': ['pistachio', 'فستق'], 'cerise': ['cherry', 'كرز'], 'peche': ['peach', 'خوخ'], 'fraise': ['strawberry', 'فراولة'], 'the': ['tea', 'شاي'], 'the noir': ['black tea', 'شاي أسود'],
  'bois': ['woods', 'أخشاب'], 'bois ambre': ['amber woods', 'أخشاب عنبرية'], 'mousse de chene': ['oakmoss', 'طحلب البلوط'], 'elemi': ['elemi', 'إليمي'], 'aldehydes': ['aldehydes', 'ألدهيدات']
};
const dmNorm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'").trim();

function dmT(k, v = {}){
  const s = (DM_T[dmLang] && DM_T[dmLang][k]) ?? DM_T.fr[k] ?? k;
  return String(s).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
}
const dmFamL = k => (DM_FAM_T[dmLang] || {})[k] || (FAMILLES[k] || FAMILLES.muse).label;
const dmGenreL = k => k ? dmT(k) : '';
function dmNotesL(notes){
  if (dmLang === 'fr' || !notes) return notes || '';
  const i = dmLang === 'en' ? 0 : 1;
  const out = String(notes).split(/\s*,\s*/).filter(Boolean).map((n, j) => {
    const tr = DM_NOTES[dmNorm(n)];
    if (!tr) return n;
    const w = tr[i];
    return i === 0 && j === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  });
  return out.join(dmLang === 'ar' ? '، ' : ', ');
}
/* Prix : 25 $ en français et en arabe, $25 en anglais */
function dmMoneyL(n){
  if (dmLang !== 'en') return dmMoney(n);
  const v = Number(n); return '$' + v.toFixed(v % 1 ? 2 : 0);
}
/* Textes des réglages : si l'équipe a gardé le texte par défaut, on le traduit */
function dmSet(key, val){
  const def = { zone: 'zoneDef', pickup: 'pickDef' }[key];
  if (def && String(val || '').trim() === DM_T.fr[def]) return dmT(def);
  if (key === 'delay') { const m = String(val || '').match(/^\s*(\d+)\s*h\s*$/i); if (m && dmLang !== 'fr') return `${m[1]} ${dmT('hours')}`; }
  return val;
}

/* Langues offertes (réglées dans la gestion) et choix de départ */
function dmLangsOn(settings){
  const l = (settings && Array.isArray(settings.langs) ? settings.langs : DM_LANG_KEYS).filter(k => DM_LANGS[k]);
  return l.length ? l : ['fr'];
}
function dmLangPick(settings){
  const on = dmLangsOn(settings);
  let saved = null; try { saved = localStorage.getItem('dm-lang'); } catch (e) {}
  if (saved && on.includes(saved)) return saved;
  const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']);
  for (const p of prefs) { const c = String(p).slice(0, 2).toLowerCase(); if (on.includes(c)) return c; }
  return on.includes('fr') ? 'fr' : on[0];
}
function dmLangSave(l){ try { localStorage.setItem('dm-lang', l); } catch (e) {} }

/* Applique la langue aux textes fixes de la page (data-t, data-th, data-tp, data-ta) */
function dmApplyStatic(root = document){
  const h = document.documentElement;
  h.lang = dmLang; h.dir = DM_LANGS[dmLang].rtl ? 'rtl' : 'ltr';
  if (DM_T[dmLang].docTitle && !document.getElementById('login-form')) { document.title = dmT('docTitle'); const md = document.querySelector('meta[name=description]'); if (md) md.content = dmT('docDesc'); }
  root.querySelectorAll('[data-t]').forEach(e => { e.textContent = dmT(e.dataset.t); });
  root.querySelectorAll('[data-th]').forEach(e => { e.innerHTML = dmT(e.dataset.th); });
  root.querySelectorAll('[data-tp]').forEach(e => { e.placeholder = dmT(e.dataset.tp); });
  root.querySelectorAll('[data-ta]').forEach(e => { e.setAttribute('aria-label', dmT(e.dataset.ta)); });
  if (dmLang === 'ar' && !document.getElementById('dm-ar-font')) {
    const l = document.createElement('link'); l.id = 'dm-ar-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@400;500;700&display=swap';
    document.head.appendChild(l);
  }
}
