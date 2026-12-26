import niches from './niches.json';

/** One row of categories.xlsx (sheet "Niches"). Regenerate lib/niches.json if the file changes. */
export type Niche = { n: number; cat: string; niche: string; examples: string; prio: 'Haute' | 'Moyenne' | 'Basse'; season: string; note: string };
export type ExtraQ = { id: string; fr: string; ar: string; multi?: boolean; options: string[] };

export type Category = {
  slug: string;
  icon?: string; // /public/icons/<icon>.png (branded 3D render); categories without one fall back to the Wajed mark
  name: string; // exactly as in categories.xlsx
  ar: string;
  headline: string; // hero line, "|" splits lines, <x> = accent
  pitch: string;
  benefits: { t: string; d: string }[];
  stat: string; // one concrete, data-based hook
  extra: ExtraQ; // category specific data we want to collect
  niches: Niche[];
};

type Meta = Omit<Category, 'niches' | 'slug'> & { slug: string };

const meta: Meta[] = [
  { slug: 'restauration', icon: 'burger', name: 'Restauration', ar: 'المطاعم',
    headline: 'Vos plats,|<livrés> plus vite.',
    pitch: 'Pizzas, tacos, couscous ou cuisine maison : Wajed met votre carte en vidéo devant des clients qui ont faim, juste à côté de chez vous.',
    benefits: [
      { t: 'Des vidéos qui donnent faim', d: 'Notre équipe filme vos plats et les diffuse dans les reels de votre quartier.' },
      { t: 'Le rush du soir, sous contrôle', d: 'Acceptez ou refusez en un tap, annoncez un délai réaliste, gardez votre classement.' },
      { t: 'Livreurs Wajed ou les vôtres', d: 'Vous gardez vos livreurs, ou vous demandez un livreur Wajed quand la commande est prête.' },
      { t: 'Menus f’tour à précommander', d: 'Chorba, bourek, plats complets : les clients réservent avant le Ramadan.' },
    ],
    stat: '9 niches à priorité haute, de la pizzeria à la cuisine maison',
    extra: { id: 'serviceModes', fr: 'Comment servez-vous vos clients ?', ar: 'كيف تخدم زبائنك؟', multi: true, options: ['Sur place', 'À emporter', 'Livraison', 'Menus f’tour', 'Plateaux entreprises'] } },
  { slug: 'desserts-boissons', icon: 'icecream', name: 'Desserts & boissons', ar: 'الحلويات والمشروبات',
    headline: 'Vos gâteaux,|<commandés> avant même la vitrine.',
    pitch: 'Pâtisserie, gâteaux sur commande, zlabia, jus et cafés : montrez vos créations en vidéo et recevez les commandes (et les précommandes) dans l’app.',
    benefits: [
      { t: 'Précommande 24 à 72 h', d: 'Gâteaux d’anniversaire, number cakes, fiançailles : un délai affiché, zéro appel à gérer.' },
      { t: 'Prêt pour vos pics', d: 'Ramadan, Aïd, mariages : votre contenu est publié avant la vague, pas pendant.' },
      { t: 'Photos et reels qui vendent', d: 'Un gâteau se vend avec les yeux. Vos réalisations passent en vidéo, tagguées à votre page.' },
      { t: 'Livraison sans casse', d: 'Livreurs Wajed ou les vôtres, avec code de retrait pour chaque commande.' },
    ],
    stat: 'Ramadan, Aïd, mariages : 6 niches à priorité haute et des pics énormes',
    extra: { id: 'madeToOrder', fr: 'Que préparez-vous surtout ?', ar: 'ماذا تحضر أكثر؟', multi: true, options: ['Gâteaux sur commande', 'Pâtisserie du jour', 'Douceurs de Ramadan', 'Boissons & jus', 'Boîtes cadeaux'] } },
  { slug: 'courses-du-quotidien', icon: 'basket', name: 'Courses du quotidien', ar: 'المقاضي اليومية',
    headline: 'Les courses du quartier,|<livrées> en un tap.',
    pitch: 'Supérettes, boucheries, primeurs, packs d’eau, butane : devenez le magasin que vos voisins commandent chaque semaine.',
    benefits: [
      { t: 'Des clients qui reviennent', d: 'Les courses sont le cœur de la récurrence : un client satisfait recommande chaque semaine.' },
      { t: 'Les produits lourds, enfin faciles', d: 'Packs d’eau, bonbonnes, cartons : la livraison a toute sa valeur ici.' },
      { t: 'Catalogue mis en ligne avec vous', d: 'Dites-nous combien de produits vous avez, on vous aide à les ajouter.' },
      { t: 'Prêt pour le Ramadan', d: 'Boucheries, grossistes, dattes : soyez visible avant la grande période de courses.' },
    ],
    stat: '9 niches à priorité haute : le socle de l’usage quotidien',
    extra: { id: 'heavyItems', fr: 'Livrez-vous des produits lourds ou volumineux ?', ar: 'هل توصل منتجات ثقيلة؟', multi: true, options: ['Packs d’eau', 'Bonbonnes de gaz', 'Cartons / gros', 'Produits frais', 'Non'] } },
  { slug: 'terroir-produits-locaux', icon: 'honey', name: 'Terroir & produits locaux', ar: 'منتجات الأرض والتراث',
    headline: 'Le goût du terroir,|<partout> en Algérie.',
    pitch: 'Miel, huile d’olive, dattes, épices, café torréfié : racontez votre savoir-faire en vidéo et vendez au-delà de votre marché.',
    benefits: [
      { t: 'Un panier moyen élevé', d: 'Miel de sidr, huile de Kabylie, dattes Deglet Nour : des produits qui se vendent à leur vraie valeur.' },
      { t: 'Votre histoire, en reels', d: 'Producteur, atelier, récolte : le contenu que les clients adorent partager.' },
      { t: 'Livraison dans plusieurs wilayas', d: 'Choisissez votre zone : votre quartier, votre ville, ou plusieurs wilayas.' },
      { t: 'Visible aux bons moments', d: 'Récolte d’hiver, Ramadan, Aïd : vos pics sont dans le calendrier.' },
    ],
    stat: '10 niches, dont le miel, l’huile et les dattes à fort panier moyen',
    extra: { id: 'origin', fr: 'D’où viennent vos produits ?', ar: 'من أين منتجاتك؟', multi: true, options: ['Ma ferme / mon atelier', 'Producteurs partenaires', 'Coopérative', 'Produits importés'] } },
  { slug: 'beaute-bien-etre', icon: 'cosmetics', name: 'Beauté & bien-être', ar: 'الجمال والعناية',
    headline: 'Votre beauté,|<en vitrine> sur tous les téléphones.',
    pitch: 'Parapharmacie, cosmétiques, parfums, soins naturels : mettez vos produits en scène et recevez des commandes de clientes fidèles.',
    benefits: [
      { t: 'Des tutos qui convertissent', d: 'Avant/après, routines, unboxing : le format reel est fait pour la beauté.' },
      { t: 'Pic de l’Aïd et des fêtes', d: 'Parfums, oud, coffrets : on prépare vos campagnes avant la saison.' },
      { t: 'Clientes de proximité et au-delà', d: 'Ciblage par quartier, par ville ou par wilaya selon votre zone de livraison.' },
      { t: 'Cadre clair sur les produits réglementés', d: 'On vous guide sur ce qui peut être vendu (médicaments exclus).' },
    ],
    stat: '3 niches à priorité haute : parapharmacie, cosmétiques et parfums',
    extra: { id: 'regulated', fr: 'Vendez-vous des produits réglementés ?', ar: 'هل تبيع منتجات مرخصة؟', options: ['Parapharmacie agréée', 'Cosmétiques / parfums', 'Produits naturels', 'Matériel médical'] } },
  { slug: 'mode-accessoires', icon: 'hoodie', name: 'Mode & accessoires', ar: 'الموضة والإكسسوارات',
    headline: 'Votre collection,|<portée> avant même l’essayage.',
    pitch: 'Prêt-à-porter, chaussures, mode traditionnelle, bijoux : un reel par modèle, une commande en trois taps.',
    benefits: [
      { t: 'Des looks en mouvement', d: 'La vidéo montre la coupe et la matière : moins de questions, plus de commandes.' },
      { t: 'Tailles et couleurs claires', d: 'Fiches produit avec variantes, pour des commandes sans mauvaise surprise.' },
      { t: 'Aïd, rentrée, mariages', d: 'Vos pics (habits de l’Aïd, karakou, location de tenues) sont préparés à l’avance.' },
      { t: 'Retours et échanges encadrés', d: 'Vous annoncez votre politique, le client sait à quoi s’attendre.' },
    ],
    stat: '4 niches à priorité haute : femme, homme, enfants et chaussures',
    extra: { id: 'returns', fr: 'Acceptez-vous échanges ou retours ?', ar: 'هل تقبل التبديل أو الإرجاع؟', options: ['Échange uniquement', 'Retour possible', 'Pas de retour'] } },
  { slug: 'tech-electronique', icon: 'watch', name: 'Tech & électronique', ar: 'التكنولوجيا والإلكترونيات',
    headline: 'Votre stock tech,|<livré> avant la fermeture.',
    pitch: 'Accessoires, smartphones, informatique, gaming : petits prix à fort volume ou paniers élevés, Wajed vous amène des acheteurs prêts à commander.',
    benefits: [
      { t: 'Petit prix, fort volume', d: 'Les accessoires téléphone sont la niche prioritaire du lancement.' },
      { t: 'Démonstrations en vidéo', d: 'Montrez le produit en main : le meilleur argument face aux annonces classiques.' },
      { t: 'Recharges et flexy', d: 'Une niche récurrente qui ramène vos clients dans l’app.' },
      { t: 'Garantie affichée', d: 'Vous indiquez votre garantie, le client commande en confiance.' },
    ],
    stat: 'Accessoires téléphone : petit prix, fort volume, priorité haute',
    extra: { id: 'warranty', fr: 'Quelle garantie proposez-vous ?', ar: 'ما هو الضمان؟', multi: true, options: ['Garantie constructeur', 'Garantie boutique', 'Produits reconditionnés', 'Aucune'] } },
  { slug: 'maison-bricolage', icon: 'drill', name: 'Maison & bricolage', ar: 'المنزل والبريكولاج',
    headline: 'Tout pour la maison,|<à la porte> du client.',
    pitch: 'Électroménager, ustensiles, déco, linge, quincaillerie : touchez les foyers qui équipent, rénovent ou préparent un mariage.',
    benefits: [
      { t: 'Paniers élevés', d: 'Les achats maison sont moins fréquents mais bien plus importants.' },
      { t: 'Ramadan, hiver, mariages', d: 'Ustensiles, linge de maison, trousseau : vos pics sont connus et préparés.' },
      { t: 'Livraison des articles encombrants', d: 'Dites-nous si vous avez besoin d’un véhicule adapté, on le prévoit par quartier.' },
      { t: 'Catalogue guidé', d: 'On vous aide à mettre en ligne même un gros catalogue.' },
    ],
    stat: '10 niches de l’électroménager à la quincaillerie',
    extra: { id: 'bulky', fr: 'Vos articles sont-ils encombrants ?', ar: 'هل منتجاتك كبيرة الحجم؟', options: ['Non, tout tient sur une moto', 'Oui, il faut un véhicule', 'Les deux'] } },
  { slug: 'auto-moto', icon: 'helmet', name: 'Auto & moto', ar: 'السيارات والدراجات',
    headline: 'Vos pièces auto,|<chez le client> en un tap.',
    pitch: 'Pièces détachées, huiles, accessoires, pneus : le client commande pendant qu’il est en panne, vous livrez sans qu’il perde sa journée.',
    benefits: [
      { t: 'Commande par référence', d: 'Le client cherche la pièce, vous confirmez la compatibilité par chat.' },
      { t: 'Livraison express', d: 'Un client en panne n’attend pas : les livreurs Wajed rapprochent le stock du client.' },
      { t: 'Huiles et accessoires', d: 'Des produits d’appel à forte récurrence.' },
      { t: 'Service à domicile', d: 'Lavage auto et dépannage rapide peuvent aussi être proposés.' },
    ],
    stat: '6 niches : pièces, huiles, pneus, accessoires, moto',
    extra: { id: 'condition', fr: 'Vous vendez du…', ar: 'تبيع…', options: ['Neuf', 'Occasion', 'Neuf et occasion'] } },
  { slug: 'fetes-occasions', icon: 'flowers', name: 'Fêtes & occasions', ar: 'الأفراح والمناسبات',
    headline: 'Chaque occasion,|<bien préparée.>',
    pitch: 'Fleuristes, coffrets cadeaux, traiteurs, articles de fête : soyez la première adresse quand un client célèbre.',
    benefits: [
      { t: 'Le 8 mars, c’est vous', d: 'Fleuristes et coffrets : un pic énorme que l’on prépare avec vous des semaines avant.' },
      { t: 'Traiteurs et mariages', d: 'Saison des mariages : recevez des commandes planifiées, pas seulement des urgences.' },
      { t: 'Cadeaux livrés avec soin', d: 'Message, créneau et livraison à la bonne heure.' },
      { t: 'Location de matériel', d: 'Tables, chaises, sono : ajoutez aussi vos services.' },
    ],
    stat: '8 niches, du 8 mars à l’Aïd el Adha',
    extra: { id: 'leadTime', fr: 'Quand vos clients commandent-ils ?', ar: 'متى يطلب زبائنك؟', options: ['Dernière minute', 'Une semaine à l’avance', 'Plusieurs semaines', 'Les deux'] } },
  { slug: 'education-loisirs', icon: 'backpack', name: 'Éducation & loisirs', ar: 'التعليم والترفيه',
    headline: 'De la rentrée au week-end,|<livrez le savoir.>',
    pitch: 'Librairies, papeteries, jouets, sport, impression : soyez celui que les étudiants et les parents appellent en premier.',
    benefits: [
      { t: 'Pic de la rentrée', d: 'Fournitures, cartables, annales : on prépare vos campagnes avant septembre.' },
      { t: 'Impression et photocopies', d: 'Un service utile aux étudiants, livré sur place ou en retrait.' },
      { t: 'Jouets pour l’Aïd', d: 'Un autre pic annuel, ciblé sur les parents.' },
      { t: 'Retrait ou livraison', d: 'Vos clients choisissent ce qui leur convient.' },
    ],
    stat: '7 niches pour étudiants, parents et sportifs',
    extra: { id: 'target', fr: 'Qui sont vos clients principaux ?', ar: 'من هم زبائنك؟', multi: true, options: ['Étudiants', 'Parents', 'Enfants', 'Sportifs', 'Entreprises'] } },
  { slug: 'animaux', icon: 'petbowl', name: 'Animaux', ar: 'الحيوانات',
    headline: 'Pour leurs compagnons,|<on livre tout.>',
    pitch: 'Croquettes, accessoires, aquariophilie, toilettage : les propriétaires d’animaux commandent régulièrement. Soyez leur adresse de confiance.',
    benefits: [
      { t: 'Achats récurrents', d: 'La nourriture se rachète tous les mois, la livraison évite de porter des sacs lourds.' },
      { t: 'Une communauté engagée', d: 'Les contenus animaux sont parmi les plus partagés.' },
      { t: 'Toilettage à domicile', d: 'Proposez aussi vos services, pas uniquement des produits.' },
      { t: 'Niche peu servie', d: 'Peu d’acteurs en ligne : prenez la place tôt.' },
    ],
    stat: '4 niches, très peu d’offres en ligne aujourd’hui',
    extra: { id: 'sells', fr: 'Que proposez-vous ?', ar: 'ماذا تقدم؟', multi: true, options: ['Alimentation', 'Accessoires', 'Animaux vivants', 'Soins & produits vétérinaires', 'Toilettage'] } },
  { slug: 'services-logistique', icon: 'deliverybag', name: 'Services & logistique', ar: 'الخدمات واللوجستيك',
    headline: 'Votre service,|<sur demande>.',
    pitch: 'Coursier, pressing, nettoyage, dépannage : recevez des demandes de clients qui veulent que ce soit fait, vite et bien.',
    benefits: [
      { t: 'Le service phare : tout envoyer', d: 'Récupérer et livrer un objet ou un colis : le cœur du modèle Wajed.' },
      { t: 'Interventions à domicile', d: 'Pressing, ménage avant Ramadan, plomberie : des demandes planifiées.' },
      { t: 'Créneaux clairs', d: 'Vos horaires et votre zone sont affichés, les demandes arrivent déjà qualifiées.' },
      { t: 'Cadre légal respecté', d: 'On vous guide sur ce qui est possible (ex. pharmacie, factures).' },
    ],
    stat: 'Le coursier « tout envoyer » est la seule niche haute de cette catégorie',
    extra: { id: 'interventionMode', fr: 'Comment intervenez-vous ?', ar: 'كيف تقدم خدمتك؟', options: ['À domicile', 'En point de collecte', 'Les deux'] } },
];

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export const categories: Category[] = meta.map((m) => {
  const list = (niches as Niche[]).filter((n) => n.cat === m.name);
  if (!list.length) throw new Error(`No niches for ${m.name}`);
  return { ...m, niches: list };
});

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const nicheSlug = (n: string) => norm(n).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const totalNiches = categories.reduce((a, c) => a + c.niches.length, 0);

/** Distinct selling peaks for a category, ordered by how many niches share them. */
export function seasonPeaks(c: Category): { label: string; niches: string[] }[] {
  const map = new Map<string, string[]>();
  for (const n of c.niches) {
    for (const s of n.season.split('/').map((x) => x.trim()).filter(Boolean)) {
      if (/toute l.ann/i.test(s)) continue;
      map.set(s, [...(map.get(s) ?? []), n.niche]);
    }
  }
  return [...map].map(([label, ns]) => ({ label, niches: ns })).sort((a, b) => b.niches.length - a.niches.length);
}

/** Maps the free-text "Saisonnalité / pic" column to the options of question 3.6. */
export function peaksFromSeason(season: string): string[] {
  const out = new Set<string>();
  const t = norm(season).toLowerCase();
  if (/ramadan/.test(t)) out.add('Ramadan');
  if (/aid el adha/.test(t)) out.add('Aïd el Adha');
  else if (/aid/.test(t)) out.add('Aïd el Fitr');
  if (/mariage/.test(t)) out.add('Saison des mariages');
  if (/rentree/.test(t)) out.add('Rentrée scolaire');
  if (/ete|cotes/.test(t)) out.add('Été');
  if (/hiver/.test(t)) out.add('Hiver');
  if (/8 mars/.test(t)) out.add('8 mars');
  if (/fetes|fin d.annee/.test(t)) out.add('Fin d’année');
  if (/jours ouvres/.test(t)) return [];
  return [...out];
}
