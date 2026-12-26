'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { peaksFromSeason, type Category } from '@/lib/categories';
import { MAX_CUSTOMERS, MAX_NICHES, Q, WILAYAS, defaultHours, normalizePhone, type Hours, type StorePayload } from '@/lib/partners';
import { Field, HoursEditor, Multi, QBlock, Single } from './fields';
import { Arrow, ease } from '../ui';
import CatIcon from './CatIcon';

type State = {
  businessName: string; ownerName: string; phone: string; wilaya: string; commune: string;
  niches: string[]; otherNiche: string; hours: Hours; ramadanHours: boolean;
  delivery: string; zone: string; prep: string; basket: string; ordersPerDay: string; products: string; extra: string[];
  found: string[]; facebook: string; instagram: string; tiktok: string; socialManager: string; paidAds: string; adBudget: string;
  peaks?: string[]; goal: string; topProduct: string; customers: string[]; heard: string; referralCode: string;
  role: string; outlets: string; legal: string; language: string; callTime: string; mapsLink: string;
  consentTerms: boolean; consentMedia: boolean; consentMarketing: boolean; website: string; // website = honeypot
};
type Errors = Partial<Record<keyof State, string>>;

const STEPS = ['Votre commerce', 'Votre activité', 'Croissance', 'Confirmation'];
const MINUTES_LEFT = [3, 2, 1, 0];

const blank = (initial: string[]): State => ({
  businessName: '', ownerName: '', phone: '', wilaya: '', commune: '', niches: initial, otherNiche: '', hours: defaultHours(), ramadanHours: false,
  delivery: '', zone: '', prep: '', basket: '', ordersPerDay: '', products: '', extra: [],
  found: [], facebook: '', instagram: '', tiktok: '', socialManager: '', paidAds: '', adBudget: '',
  goal: '', topProduct: '', customers: [], heard: '', referralCode: '',
  role: '', outlets: '', legal: '', language: '', callTime: '', mapsLink: '',
  consentTerms: false, consentMedia: false, consentMarketing: false, website: '',
});

const uid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);

export default function StoreForm({ category }: { category: Category }) {
  const key = `wajed-partner-${category.slug}`;
  const [s, setS] = useState<State>(() => blank([]));
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState('');
  const [restored, setRestored] = useState(false);
  const leadId = useRef('');
  const meta = useRef<StorePayload['meta']>({});
  const root = useRef<HTMLDivElement>(null);
  const set = useCallback(<K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v })), []);

  // Restore progress, capture attribution (UTM / referral code) once.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const utm: Record<string, string> = {};
    q.forEach((v, k) => { if (k.startsWith('utm_')) utm[k] = v.slice(0, 100); });
    meta.current = { utm, ref: q.get('ref') ?? undefined, referrer: document.referrer || undefined, path: location.pathname, lang: navigator.language, startedAt: Date.now() };
    leadId.current = uid();
    const initialNiche = category.niches.find((n) => n.niche === q.get('niche'))?.niche;
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (saved?.s) {
        const merged = { ...blank([]), ...saved.s, consentTerms: false, consentMedia: false, consentMarketing: false };
        if (initialNiche && !merged.niches.includes(initialNiche)) merged.niches = [...merged.niches.slice(-(MAX_NICHES - 1)), initialNiche];
        setS(merged); setStep(Math.min(saved.step ?? 0, 2)); leadId.current = saved.leadId ?? leadId.current; setRestored(true);
      }
    } catch { /* ignore corrupted storage */ }
    if (initialNiche) setS((p) => ({ ...p, niches: p.niches.includes(initialNiche) ? p.niches : [...p.niches.slice(-(MAX_NICHES - 1)), initialNiche] }));
    if (q.get('ref')) setS((p) => ({ ...p, heard: p.heard || 'Un autre commerçant', referralCode: p.referralCode || q.get('ref')!.slice(0, 20) }));
  }, [key, category.niches]);

  // The category page lets people pick a niche before the form: keep it in sync.
  useEffect(() => {
    const on = (e: Event) => {
      const n = (e as CustomEvent<string>).detail;
      setS((p) => ({ ...p, niches: p.niches.includes(n) ? p.niches : [...p.niches.slice(-(MAX_NICHES - 1)), n] }));
    };
    window.addEventListener('wajed:niche', on);
    return () => window.removeEventListener('wajed:niche', on);
  }, []);

  useEffect(() => {
    if (done || !leadId.current) return;
    const { consentTerms, consentMedia, consentMarketing, website, ...rest } = s;
    void consentTerms; void consentMedia; void consentMarketing; void website;
    try { localStorage.setItem(key, JSON.stringify({ s: rest, step, leadId: leadId.current })); } catch { /* private mode */ }
  }, [s, step, key, done]);

  // Smart defaults from the niche file: a made-to-order niche pre-fills the lead time.
  useEffect(() => {
    if (s.prep) return;
    const picked = category.niches.filter((n) => s.niches.includes(n.niche));
    if (picked.some((n) => /24-72h|précommander/i.test(n.note))) set('prep', 'Sur commande (24 à 72 h)');
  }, [s.niches, s.prep, category.niches, set]);

  const seasonSuggestion = useMemo(() => {
    const picked = category.niches.filter((n) => s.niches.includes(n.niche));
    return [...new Set(picked.flatMap((n) => peaksFromSeason(n.season)))];
  }, [s.niches, category.niches]);

  const payload = (stage: StorePayload['stage']): StorePayload => ({
    stage, categorySlug: category.slug,
    businessName: s.businessName, ownerName: s.ownerName, phone: s.phone, wilaya: s.wilaya, commune: s.commune, mapsLink: s.mapsLink || undefined,
    role: s.role || undefined, outlets: s.outlets || undefined, legal: s.legal || undefined, language: s.language || undefined, callTime: s.callTime || undefined,
    niches: s.niches, otherNiche: s.otherNiche || undefined, hours: s.hours, ramadanHours: s.ramadanHours,
    delivery: s.delivery, zone: s.zone || undefined, prep: s.prep, basket: s.basket || undefined, ordersPerDay: s.ordersPerDay || undefined, products: s.products || undefined,
    extra: s.extra.length ? { [category.extra.id]: s.extra } : undefined,
    found: s.found, facebook: s.facebook || undefined, instagram: s.instagram || undefined, tiktok: s.tiktok || undefined,
    socialManager: s.socialManager || undefined, paidAds: s.paidAds || undefined, adBudget: s.paidAds && s.paidAds !== 'Jamais' ? s.adBudget || undefined : undefined,
    peaks: s.peaks, goal: s.goal || undefined, topProduct: s.topProduct || undefined, customers: s.customers, heard: s.heard || undefined, referralCode: s.referralCode || undefined,
    consentTerms: s.consentTerms, consentMedia: s.consentMedia, consentMarketing: s.consentMarketing, meta: meta.current,
  });

  const send = (stage: StorePayload['stage']) =>
    fetch('/api/partners', { method: 'POST', headers: { 'content-type': 'application/json' }, keepalive: true, body: JSON.stringify({ leadId: leadId.current, type: 'store', data: payload(stage) }) });

  const validate = (st: number): Errors => {
    const e: Errors = {};
    if (st === 0) {
      if (s.businessName.trim().length < 2) e.businessName = 'Indiquez le nom de votre commerce.';
      if (s.ownerName.trim().length < 2) e.ownerName = 'Indiquez votre nom.';
      if (!normalizePhone(s.phone)) e.phone = 'Numéro mobile algérien, ex. 0550 12 34 56.';
      if (!s.wilaya) e.wilaya = 'Choisissez votre wilaya.';
    }
    if (st === 1) {
      if (!s.niches.length && !s.otherNiche.trim()) e.niches = 'Choisissez au moins une spécialité.';
      if (!s.delivery) e.delivery = 'Choisissez un mode de livraison.';
      if (!s.prep) e.prep = 'Choisissez un délai.';
    }
    if (st === 3 && !s.consentTerms) e.consentTerms = 'Cochez cette case pour finaliser.';
    return e;
  };

  const scrollTop = () => root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const firstError = (e: Errors) => requestAnimationFrame(() => document.querySelector('.has-err')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));

  const next = async () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) return firstError(e);
    setServerError('');
    if (step === 0) send(1).catch(() => {}); // capture the lead as soon as we have name + WhatsApp
    if (step === 1) send(2).catch(() => {});
    if (step === 1 && s.peaks === undefined) set('peaks', seasonSuggestion);
    if (step === 2) send(3).catch(() => {});
    setStep(step + 1);
    scrollTop();
  };

  const submit = async () => {
    const e = validate(3);
    setErrors(e);
    if (Object.keys(e).length) return firstError(e);
    if (s.website) { setDone(true); return; } // honeypot
    setBusy(true); setServerError('');
    try {
      const code = s.businessName.replace(/[^a-z]/gi, '').slice(0, 4).toUpperCase().padEnd(4, 'W') + leadId.current.replace(/\D/g, '').slice(0, 3).padEnd(3, '7');
      const res = await fetch('/api/partners', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ leadId: leadId.current, type: 'store', data: { ...payload(4), referralCode: undefined, referredBy: s.referralCode || undefined, ownReferralCode: code } }) });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error);
      try { localStorage.removeItem(key); } catch { /* noop */ }
      setS((p) => ({ ...p, referralCode: code }));
      setDone(true); scrollTop();
    } catch (err) {
      setServerError(err instanceof Error && err.message ? err.message : 'Connexion impossible. Vérifiez votre réseau et réessayez : vos réponses sont conservées.');
    } finally { setBusy(false); }
  };

  const reset = () => { try { localStorage.removeItem(key); } catch { /* noop */ } setS(blank([])); setStep(0); setRestored(false); };

  if (done) return <Success category={category} s={s} />;

  const pct = ((step + 1) / STEPS.length) * 100;
  const left = MINUTES_LEFT[step];

  return (
    <div className="pform" ref={root} id="formulaire">
      <div className="pf-top">
        <div className="pf-steps" aria-label="Progression">
          {STEPS.map((t, i) => <span key={t} className={i === step ? 'on' : i < step ? 'done' : ''}><i>{i + 1}</i><em>{t}</em></span>)}
        </div>
        <div className="pf-bar"><motion.i animate={{ width: `${pct}%` }} transition={{ duration: 0.6, ease }} /></div>
        <p className="pf-time">{left ? `Plus que ~${left} min` : 'Dernière étape'} · <span lang="ar" dir="rtl">نشاطك</span>{restored && <> · <button type="button" className="linkish" onClick={reset}>Recommencer</button></>}</p>
      </div>

      {restored && step > 0 && <p className="pf-restored">Heureux de vous revoir : vos réponses précédentes ont été retrouvées.</p>}

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease }}>
          {step === 0 && (
            <div className="pf-grid">
              <div className="pf-cat"><CatIcon icon={category.icon} size={64} className="pf-ic" /><span>{category.name}</span></div>
              <h3 className="pf-h">Parlons de <em>votre commerce</em></h3>
              <p className="pf-sub">4 informations suffisent pour réserver votre place. Le reste se fait en un clic.</p>
              <Field label="Nom du commerce" error={errors.businessName}><input autoComplete="organization" value={s.businessName} onChange={(e) => set('businessName', e.target.value)} placeholder="Ex. Pâtisserie El Wafa" /></Field>
              <Field label="Votre nom" error={errors.ownerName}><input autoComplete="name" value={s.ownerName} onChange={(e) => set('ownerName', e.target.value)} placeholder="Prénom et nom" /></Field>
              <Field label="Numéro WhatsApp" error={errors.phone} hint="C’est là que l’équipe Wajed vous répond, sans appel inutile."><input type="tel" inputMode="tel" autoComplete="tel" value={s.phone} onChange={(e) => set('phone', e.target.value)} placeholder="05 50 12 34 56" /></Field>
              <div className="pf-two">
                <Field label="Wilaya" error={errors.wilaya}>
                  <select value={s.wilaya} onChange={(e) => set('wilaya', e.target.value)}><option value="">Choisir…</option>{WILAYAS.map((w, i) => <option key={w} value={w}>{String(i + 1).padStart(2, '0')} · {w}</option>)}</select>
                </Field>
                <Field label="Commune / quartier"><input autoComplete="address-level2" value={s.commune} onChange={(e) => set('commune', e.target.value)} placeholder="Ex. Bab Ezzouar" /></Field>
              </div>
              <Field label="Lien Google Maps de votre commerce (optionnel)" hint="Nous placerons votre boutique au bon endroit pour les clients autour de vous."><input inputMode="url" value={s.mapsLink} onChange={(e) => set('mapsLink', e.target.value)} placeholder="https://maps.app.goo.gl/…" /></Field>
            </div>
          )}

          {step === 1 && (
            <div className="pf-grid">
              <h3 className="pf-h">Votre <em>activité</em> · <span lang="ar" dir="rtl">نشاطك</span></h3>
              <p className="pf-sub">Catégorie : <b>{category.name}</b> — déjà choisie pour vous.</p>

              <QBlock wide id="q-niche" no="2.2" fr="Votre spécialité" ar="التخصص" error={errors.niches} why="Pour choisir les contenus et les audiences qui vous correspondent. 1 à 3 choix.">
                <Multi options={category.niches.map((n) => n.niche)} value={s.niches} max={MAX_NICHES} onChange={(v) => set('niches', v)}
                  extra={<input className="chip-input" value={s.otherNiche} onChange={(e) => set('otherNiche', e.target.value)} placeholder="Autre : précisez…" maxLength={60} />} />
              </QBlock>

              <QBlock no="2.3" fr="Jours et horaires d’ouverture" ar="أيام وساعات العمل" why="L’app affiche « ouvert » ou « fermé », et vos pubs tournent quand vous pouvez servir.">
                <HoursEditor value={s.hours} onChange={(h) => set('hours', h)} />
                <label className="check"><input type="checkbox" checked={s.ramadanHours} onChange={(e) => set('ramadanHours', e.target.checked)} /> <span>J’ai des horaires spéciaux pendant le Ramadan</span></label>
              </QBlock>

              <QBlock id="q-del" no="2.4" fr="Livraison" ar="التوصيل" error={errors.delivery} why="Nous dimensionnons les livreurs Wajed quartier par quartier.">
                <Single options={Q.delivery} value={s.delivery} onChange={(v) => set('delivery', v)} />
              </QBlock>

              <QBlock no="2.5" fr="Zone de livraison" ar="منطقة التوصيل" optional why="Pour cibler vos pubs dans le bon rayon." onSkip={() => set('zone', '')}>
                <Single options={Q.zone} value={s.zone} onChange={(v) => set('zone', v)} />
              </QBlock>

              <QBlock id="q-prep" no="2.6" fr="Délai de préparation d’une commande" ar="مدة تحضير الطلب" error={errors.prep} why="Pour annoncer un délai réaliste et repérer les produits à précommander.">
                <Single options={Q.prep} value={s.prep} onChange={(v) => set('prep', v)} />
              </QBlock>

              <QBlock no="2.7" fr="Prix moyen d’une commande" ar="متوسط سعر الطلب" optional why="Pour fixer des budgets pub qui ont du sens pour vous." onSkip={() => set('basket', '')}>
                <Single options={Q.basket} value={s.basket} onChange={(v) => set('basket', v)} />
              </QBlock>

              <QBlock no="2.8" fr="Commandes par jour aujourd’hui" ar="عدد الطلبات يوميا" optional why="Notre point de départ pour mesurer la croissance que Wajed vous apporte." onSkip={() => set('ordersPerDay', '')}>
                <Single options={Q.ordersPerDay} value={s.ordersPerDay} onChange={(v) => set('ordersPerDay', v)} />
              </QBlock>

              <QBlock no="2.9" fr="Nombre de produits à vendre" ar="عدد المنتجات" optional why="Pour savoir si on vous aide à mettre votre catalogue en ligne." onSkip={() => set('products', '')}>
                <Single options={Q.products} value={s.products} onChange={(v) => set('products', v)} />
              </QBlock>

              <QBlock no="+" fr={category.extra.fr} ar={category.extra.ar} optional why={`Spécifique à ${category.name.toLowerCase()} : pour préparer votre boutique sur mesure.`} onSkip={() => set('extra', [])}>
                {category.extra.multi
                  ? <Multi options={category.extra.options} value={s.extra} onChange={(v) => set('extra', v)} />
                  : <Single options={category.extra.options} value={s.extra[0]} onChange={(v) => set('extra', v ? [v] : [])} />}
              </QBlock>
            </div>
          )}

          {step === 2 && (
            <div className="pf-grid">
              <h3 className="pf-h">Croissance et <em>marketing</em> · <span lang="ar" dir="rtl">التسويق والنمو</span></h3>
              <p className="pf-sub">Tout est facultatif : chaque réponse nous aide à mieux cibler vos vidéos et vos publicités.</p>

              <QBlock wide no="3.1" fr="Comment vos clients vous trouvent aujourd’hui ?" ar="كيف يعرفك الزبائن؟" optional why="Pour renforcer les canaux qui marchent déjà." onSkip={() => set('found', [])}>
                <Multi options={Q.found} value={s.found} onChange={(v) => set('found', v)} />
              </QBlock>

              <QBlock wide no="3.2" fr="Vos pages sur les réseaux" ar="صفحاتكم" optional why="Pour vous taguer dans les vidéos et réutiliser votre contenu." onSkip={() => { set('facebook', ''); set('instagram', ''); set('tiktok', ''); }}>
                <div className="pf-three">
                  <input aria-label="Facebook" value={s.facebook} onChange={(e) => set('facebook', e.target.value)} placeholder="Facebook (lien ou nom)" />
                  <input aria-label="Instagram" value={s.instagram} onChange={(e) => set('instagram', e.target.value)} placeholder="Instagram (lien ou nom)" />
                  <input aria-label="TikTok" value={s.tiktok} onChange={(e) => set('tiktok', e.target.value)} placeholder="TikTok (lien ou nom)" />
                </div>
              </QBlock>

              <QBlock no="3.3" fr="Qui gère vos réseaux sociaux ?" ar="من يسير صفحاتكم؟" optional why="Pour repérer ceux qui ont besoin d’un coup de main sur le contenu." onSkip={() => set('socialManager', '')}>
                <Single options={Q.socialManager} value={s.socialManager} onChange={(v) => set('socialManager', v)} />
              </QBlock>

              <QBlock no="3.4" fr="Faites-vous de la publicité payante ?" ar="هل تقوم بالإشهار الممول؟" optional why="Pour savoir si vous êtes prêt à investir dans la pub." onSkip={() => { set('paidAds', ''); set('adBudget', ''); }}>
                <Single options={Q.paidAds} value={s.paidAds} onChange={(v) => set('paidAds', v)} />
              </QBlock>

              {s.paidAds && s.paidAds !== 'Jamais' && (
                <QBlock no="3.5" fr="Votre budget pub par mois" ar="ميزانية الإشهار في الشهر" optional why="En plus de la vidéo gratuite, pour proposer des pubs adaptées." onSkip={() => set('adBudget', '')}>
                  <Single options={Q.adBudget} value={s.adBudget} onChange={(v) => set('adBudget', v)} />
                </QBlock>
              )}

              <QBlock wide no="3.6" fr="Vos meilleures périodes de vente" ar="أحسن فترات البيع" optional why="Chaque commerce reçoit son contenu avant son pic." onSkip={() => set('peaks', [])}>
                {!!seasonSuggestion.length && s.peaks && s.peaks.length > 0 && <p className="q-suggest">Pré-rempli d’après vos spécialités : corrigez si besoin.</p>}
                <Multi options={Q.peaks} value={s.peaks ?? []} onChange={(v) => set('peaks', v)} />
              </QBlock>

              <QBlock no="3.7" fr="Votre objectif principal avec Wajed" ar="هدفك الرئيسي مع واجد" optional why="Pour orienter le message de vos vidéos et de vos pubs." onSkip={() => set('goal', '')}>
                <Single options={Q.goal} value={s.goal} onChange={(v) => set('goal', v)} />
              </QBlock>

              <QBlock no="3.8" fr="Votre produit le plus vendu" ar="المنتج الأكثر مبيعا" optional why="Le produit à mettre en avant en premier. Vous pourrez nous envoyer sa photo par WhatsApp." onSkip={() => set('topProduct', '')}>
                <input value={s.topProduct} maxLength={80} onChange={(e) => set('topProduct', e.target.value)} placeholder={`Ex. ${category.niches[0]?.examples.split(',')[0] ?? 'Votre best-seller'}`} />
              </QBlock>

              <QBlock wide no="3.9" fr="Votre client type" ar="الزبون المعتاد" optional why={`Pour cibler la bonne audience dans les pubs (${MAX_CUSTOMERS} choix maximum).`} onSkip={() => set('customers', [])}>
                <Multi options={Q.customers} value={s.customers} max={MAX_CUSTOMERS} onChange={(v) => set('customers', v)} />
              </QBlock>

              <QBlock wide no="3.10" fr="Comment avez-vous connu Wajed ?" ar="كيف عرفت واجد؟" optional why="Pour savoir quels canaux font venir les commerçants." onSkip={() => { set('heard', ''); set('referralCode', ''); }}>
                <Single options={Q.heard} value={s.heard} onChange={(v) => set('heard', v)} />
                {(s.heard === 'Un autre commerçant' || s.heard === 'Un ami' || s.heard === 'Visite de l’équipe Wajed' || s.referralCode) && (
                  <input className="mt" value={s.referralCode} maxLength={20} onChange={(e) => set('referralCode', e.target.value.toUpperCase())} placeholder="Code de parrainage (si vous en avez un)" />
                )}
              </QBlock>
            </div>
          )}

          {step === 3 && (
            <div className="pf-grid">
              <h3 className="pf-h">Presque <em>terminé</em></h3>
              <p className="pf-sub">Quelques précisions pour que l’équipe vous accompagne comme il faut, puis votre accord.</p>

              <QBlock no="+" fr="Votre rôle" ar="دورك" optional why="Pour savoir à qui parler." onSkip={() => set('role', '')}><Single options={Q.role} value={s.role} onChange={(v) => set('role', v)} /></QBlock>
              <QBlock no="+" fr="Nombre de points de vente" ar="عدد نقاط البيع" optional why="Pour prévoir une ouverture multi-boutiques." onSkip={() => set('outlets', '')}><Single options={Q.outlets} value={s.outlets} onChange={(v) => set('outlets', v)} /></QBlock>
              <QBlock no="+" fr="Statut de l’activité" ar="الوضع القانوني" optional why="Pour vous guider sur les papiers utiles, sans jugement." onSkip={() => set('legal', '')}><Single options={Q.legal} value={s.legal} onChange={(v) => set('legal', v)} /></QBlock>
              <QBlock no="+" fr="Langue préférée pour échanger" ar="لغة التواصل" optional onSkip={() => set('language', '')}><Single options={Q.language} value={s.language} onChange={(v) => set('language', v)} /></QBlock>
              <QBlock no="+" fr="Meilleur moment pour vous répondre" ar="أفضل وقت للتواصل" optional onSkip={() => set('callTime', '')}><Single options={Q.callTime} value={s.callTime} onChange={(v) => set('callTime', v)} /></QBlock>

              <div className={`consents ${errors.consentTerms ? 'has-err' : ''}`}>
                <label className="check big"><input type="checkbox" checked={s.consentTerms} onChange={(e) => set('consentTerms', e.target.checked)} /> <span><b>3.11</b> J’accepte les <a href="#" target="_blank" rel="noopener">conditions d’utilisation</a> et la <a href="#" target="_blank" rel="noopener">politique de confidentialité</a> de Wajed. <em className="req">Obligatoire</em> <span lang="ar" dir="rtl" className="q-ar">أوافق على الشروط</span></span></label>
                {errors.consentTerms && <p className="q-err" role="alert">{errors.consentTerms}</p>}
                <label className="check big"><input type="checkbox" checked={s.consentMedia} onChange={(e) => set('consentMedia', e.target.checked)} /> <span><b>3.12</b> J’autorise Wajed à montrer mon commerce et mes produits dans ses vidéos et publicités. <small>Recommandé : c’est ce qui vous fait gagner de la visibilité gratuite.</small> <span lang="ar" dir="rtl" className="q-ar">أسمح باستعمال صور محلي في الإشهار</span></span></label>
                <label className="check big"><input type="checkbox" checked={s.consentMarketing} onChange={(e) => set('consentMarketing', e.target.checked)} /> <span><b>3.13</b> Je veux recevoir des conseils et des offres par WhatsApp ou SMS. <span lang="ar" dir="rtl" className="q-ar">أحب نستقبل نصائح وعروض</span></span></label>
              </div>
              <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={s.website} onChange={(e) => set('website', e.target.value)} name="website" />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {serverError && <p className="pf-error" role="alert">{serverError}</p>}

      <div className="pf-actions">
        {step > 0 && <button type="button" className="btn btn-ghost" onClick={() => { setStep(step - 1); scrollTop(); }}>Retour</button>}
        {step < 3
          ? <button type="button" className="btn btn-dark pf-next" onClick={next}>Continuer <Arrow /></button>
          : <button type="button" className="btn btn-green pf-next" disabled={busy} onClick={submit}>{busy ? 'Envoi…' : 'Rejoindre Wajed'} <Arrow /></button>}
      </div>
      <p className="pf-fine">Gratuit, sans engagement. Vos réponses restent privées et vous pourrez les modifier depuis votre profil.</p>
    </div>
  );
}

function Success({ category, s }: { category: Category; s: State }) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const link = `${origin}/store/${category.slug}?ref=${s.referralCode}`;
  const text = `Je rejoins Wajed comme commerce partenaire dès le lancement. Inscris-toi aussi (${category.name}) : ${link}`;
  return (
    <motion.div className="pform success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}>
            <h3 className="display">Bienvenue, <em className="acc">{s.businessName || 'partenaire'}</em> !</h3>
      <p>Votre place de partenaire fondateur est réservée. L’équipe Wajed vous écrit sur WhatsApp au <b>{s.phone}</b> pour ouvrir votre boutique et préparer votre première vidéo.</p>
      <ol className="ok-next">
        <li><b>1.</b> Vous recevez un message WhatsApp de l’équipe.</li>
        <li><b>2.</b> On met votre catalogue en ligne avec vous{s.products === 'Plus de 100' ? ' (on vous aide en priorité, catalogue important)' : ''}.</li>
        <li><b>3.</b> On tourne votre première vidéo{s.consentMedia ? '' : ' (sous réserve de votre accord pour les vidéos)'}.</li>
      </ol>
      <div className="ref-box">
        <small>Votre code de parrainage</small>
        <b>{s.referralCode}</b>
        <p>Invitez un autre commerçant. Chaque inscription via votre lien est rattachée à vous.</p>
        <a className="btn btn-lime" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">Partager sur WhatsApp <Arrow /></a>
      </div>
      <p className="pf-fine">Une question ? Répondez simplement au message WhatsApp de Wajed.</p>
    </motion.div>
  );
}
