/** Shared by the onboarding form (client) and /api/partners (server). Options mirror the marketing questionnaire (steps 2 and 3). */

export const WILAYAS = ['Adrar', 'Chlef', 'Laghouat', 'Oum El Bouaghi', 'Batna', 'Béjaïa', 'Biskra', 'Béchar', 'Blida', 'Bouira', 'Tamanrasset', 'Tébessa', 'Tlemcen', 'Tiaret', 'Tizi Ouzou', 'Alger', 'Djelfa', 'Jijel', 'Sétif', 'Saïda', 'Skikda', 'Sidi Bel Abbès', 'Annaba', 'Guelma', 'Constantine', 'Médéa', 'Mostaganem', 'M’Sila', 'Mascara', 'Ouargla', 'Oran', 'El Bayadh', 'Illizi', 'Bordj Bou Arréridj', 'Boumerdès', 'El Tarf', 'Tindouf', 'Tissemsilt', 'El Oued', 'Khenchela', 'Souk Ahras', 'Tipaza', 'Mila', 'Aïn Defla', 'Naâma', 'Aïn Témouchent', 'Ghardaïa', 'Relizane', 'Timimoun', 'Bordj Badji Mokhtar', 'Ouled Djellal', 'Béni Abbès', 'In Salah', 'In Guezzam', 'Touggourt', 'Djanet', 'El M’Ghair', 'El Meniaa'];

export const DAYS = ['Samedi', 'Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] as const;
export type DayHours = { open: boolean; from: string; to: string };
export type Hours = Record<(typeof DAYS)[number], DayHours>;
export const defaultHours = (): Hours => Object.fromEntries(DAYS.map((d) => [d, { open: d !== 'Vendredi', from: '09:00', to: '22:00' }])) as Hours;

export const Q = {
  delivery: ['J’ai mes propres livreurs', 'Je veux les livreurs Wajed', 'Les deux', 'Retrait sur place uniquement'],
  zone: ['Mon quartier', 'Toute la ville', 'Toute la wilaya', 'Plusieurs wilayas'],
  prep: ['Moins de 15 min', '15 à 30 min', '30 à 60 min', 'Dans la journée', 'Sur commande (24 à 72 h)'],
  basket: ['Moins de 500 DA', '500 à 1 500 DA', '1 500 à 3 000 DA', '3 000 à 10 000 DA', 'Plus de 10 000 DA'],
  ordersPerDay: ['0 à 5', '6 à 20', '21 à 50', 'Plus de 50', 'Je ne sais pas'],
  products: ['1 à 20', '21 à 100', 'Plus de 100'],
  found: ['Bouche-à-oreille', 'Passage devant le commerce', 'Facebook', 'Instagram', 'TikTok', 'WhatsApp', 'Ouedkniss', 'Google Maps', 'Publicités payantes', 'Autre'],
  socialManager: ['Moi-même', 'Un proche', 'Un employé', 'Une agence', 'Personne'],
  paidAds: ['Jamais', 'Déjà essayé', 'Chaque mois'],
  adBudget: ['Moins de 5 000 DA', '5 000 à 20 000 DA', '20 000 à 50 000 DA', 'Plus de 50 000 DA', 'Je préfère ne pas dire'],
  peaks: ['Ramadan', 'Aïd el Fitr', 'Aïd el Adha', 'Saison des mariages', 'Rentrée scolaire', 'Été', 'Hiver', '8 mars', 'Fin d’année', 'Week-end', 'Pareil toute l’année'],
  goal: ['Plus de commandes', 'Nouveaux clients', 'Me faire connaître dans la ville', 'Vendre en ligne pour la première fois', 'Écouler mon stock'],
  customers: ['Familles', 'Femmes', 'Hommes', 'Jeunes et étudiants', 'Parents (achats pour enfants)', 'Entreprises et bureaux', 'Visiteurs de passage'],
  heard: ['Visite de l’équipe Wajed', 'Vidéo ou pub Wajed', 'Un autre commerçant', 'Un ami', 'Réseaux sociaux', 'Autre'],
  /* Extra data we collect beyond the marketing questionnaire */
  role: ['Propriétaire', 'Gérant', 'Employé'],
  legal: ['Registre de commerce', 'Auto-entrepreneur', 'Carte d’artisan', 'Activité à domicile / informel', 'En cours d’enregistrement'],
  outlets: ['1 point de vente', '2 à 5', 'Plus de 5', 'Pas de local (à domicile / en ligne)'],
  callTime: ['Matin', 'Après-midi', 'Soir'],
  language: ['Français', 'العربية', 'Darija'],
} as const;

export const MAX_NICHES = 3;
export const MAX_CUSTOMERS = 2;

/** Normalise an Algerian mobile number to +213XXXXXXXXX, or return null when it is not valid. */
export function normalizePhone(raw: string): string | null {
  const d = raw.replace(/[\s.\-()]/g, '');
  const m = d.match(/^(?:\+213|00213|0)([567]\d{8})$/);
  return m ? `+213${m[1]}` : null;
}

export type StorePayload = {
  stage: 1 | 2 | 3 | 4; // last step reached; 4 = fully submitted
  categorySlug: string;
  // step 1 — Votre commerce
  businessName: string; ownerName: string; phone: string; wilaya: string; commune: string; mapsLink?: string;
  role?: string; outlets?: string; legal?: string; language?: string; callTime?: string;
  // step 2 — Votre activité
  niches: string[]; otherNiche?: string; hours: Hours; ramadanHours?: boolean;
  delivery: string; zone?: string; prep: string; basket?: string; ordersPerDay?: string; products?: string;
  extra?: Record<string, string[]>;
  // step 3 — Croissance et marketing
  found?: string[]; facebook?: string; instagram?: string; tiktok?: string; socialManager?: string; paidAds?: string; adBudget?: string;
  peaks?: string[]; goal?: string; topProduct?: string; customers?: string[]; heard?: string; referralCode?: string;
  consentTerms: boolean; consentMedia?: boolean; consentMarketing?: boolean;
  // attribution
  meta?: { utm?: Record<string, string>; ref?: string; referrer?: string; path?: string; lang?: string; startedAt?: number };
};

export type DeliveryPayload = {
  fullName: string; phone: string; wilaya: string; commune: string; vehicle: string; slots: string[]; experience?: string;
  papers?: string[]; phoneOs?: string; startWhen?: string; consentTerms: boolean; meta?: StorePayload['meta'];
};

export const DELIVERY_OPTS = {
  vehicle: ['Moto / scooter', 'Voiture', 'Utilitaire', 'Vélo', 'À pied'],
  slots: ['Matin', 'Midi', 'Soir', 'Nuit', 'Week-end', 'Pendant le Ramadan'],
  experience: ['Jamais livré', 'Moins d’un an', '1 à 3 ans', 'Plus de 3 ans'],
  papers: ['Permis de conduire', 'Carte grise', 'Assurance', 'Carte d’identité', 'Registre / auto-entrepreneur'],
  phoneOs: ['Android', 'iPhone'],
  startWhen: ['Dès le lancement', 'Dans le mois', 'Je veux juste être informé'],
} as const;
