'use client';
import { useEffect, useRef, useState } from 'react';
import { DELIVERY_OPTS, WILAYAS, normalizePhone } from '@/lib/partners';
import { Field, Multi, QBlock, Single } from './fields';
import { Arrow } from '../ui';

const uid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);

export default function DeliveryForm() {
  const [s, setS] = useState({ fullName: '', phone: '', wilaya: '', commune: '', vehicle: '', slots: [] as string[], experience: '', papers: [] as string[], phoneOs: '', startWhen: '', consentTerms: false });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [srv, setSrv] = useState('');
  const id = useRef('');
  const meta = useRef<Record<string, unknown>>({});
  const set = <K extends keyof typeof s>(k: K, v: (typeof s)[K]) => setS((p) => ({ ...p, [k]: v }));
  useEffect(() => {
    id.current = uid();
    const q = new URLSearchParams(location.search); const utm: Record<string, string> = {};
    q.forEach((v, k) => { if (k.startsWith('utm_')) utm[k] = v.slice(0, 100); });
    meta.current = { utm, ref: q.get('ref') ?? undefined, referrer: document.referrer || undefined, path: location.pathname, lang: navigator.language };
  }, []);

  const submit = async () => {
    const e: Record<string, string> = {};
    if (s.fullName.trim().length < 2) e.fullName = 'Indiquez votre nom.';
    if (!normalizePhone(s.phone)) e.phone = 'Numéro mobile algérien, ex. 0550 12 34 56.';
    if (!s.wilaya) e.wilaya = 'Choisissez votre wilaya.';
    if (!s.vehicle) e.vehicle = 'Choisissez votre véhicule.';
    if (!s.consentTerms) e.consentTerms = 'Cochez cette case pour finaliser.';
    setErr(e);
    if (Object.keys(e).length) { requestAnimationFrame(() => document.querySelector('.has-err')?.scrollIntoView({ behavior: 'smooth', block: 'center' })); return; }
    setBusy(true); setSrv('');
    try {
      const r = await fetch('/api/partners', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ leadId: id.current, type: 'delivery', data: { ...s, meta: meta.current } }) });
      const j = await r.json(); if (!j.ok) throw new Error(j.error);
      setDone(true);
    } catch (x) { setSrv(x instanceof Error && x.message ? x.message : 'Connexion impossible, réessayez.'); } finally { setBusy(false); }
  };

  if (done) return (
    <div className="pform success" id="formulaire">
      <div className="ok-mark">✓</div>
      <h3 className="display">C’est noté, <em className="acc">{s.fullName.split(' ')[0]}</em> !</h3>
      <p>Vous êtes sur la liste des livreurs de lancement à {s.wilaya}. L’équipe Wajed vous écrit sur WhatsApp au <b>{s.phone}</b> avec la suite.</p>
    </div>
  );

  return (
    <div className="pform" id="formulaire">
      <div className="pf-grid">
        <h3 className="pf-h">Devenez <em>livreur Wajed</em></h3>
        <p className="pf-sub">1 minute. Vos réponses nous aident à répartir les livreurs quartier par quartier.</p>
        <Field label="Nom et prénom" error={err.fullName}><input autoComplete="name" value={s.fullName} onChange={(e) => set('fullName', e.target.value)} /></Field>
        <Field label="Numéro WhatsApp" error={err.phone}><input type="tel" inputMode="tel" autoComplete="tel" value={s.phone} onChange={(e) => set('phone', e.target.value)} placeholder="05 50 12 34 56" /></Field>
        <div className="pf-two">
          <Field label="Wilaya" error={err.wilaya}><select value={s.wilaya} onChange={(e) => set('wilaya', e.target.value)}><option value="">Choisir…</option>{WILAYAS.map((w, i) => <option key={w} value={w}>{String(i + 1).padStart(2, '0')} · {w}</option>)}</select></Field>
          <Field label="Commune / quartier"><input value={s.commune} onChange={(e) => set('commune', e.target.value)} /></Field>
        </div>
        <QBlock no="•" fr="Votre véhicule" ar="مركبتك" error={err.vehicle}><Single options={DELIVERY_OPTS.vehicle} value={s.vehicle} onChange={(v) => set('vehicle', v)} /></QBlock>
        <QBlock no="•" fr="Quand pouvez-vous livrer ?" ar="متى تستطيع التوصيل؟" optional why="Pour planifier les besoins aux heures de pointe." onSkip={() => set('slots', [])}><Multi options={DELIVERY_OPTS.slots} value={s.slots} onChange={(v) => set('slots', v)} /></QBlock>
        <QBlock no="•" fr="Expérience en livraison" ar="الخبرة" optional onSkip={() => set('experience', '')}><Single options={DELIVERY_OPTS.experience} value={s.experience} onChange={(v) => set('experience', v)} /></QBlock>
        <QBlock no="•" fr="Documents que vous avez déjà" ar="الوثائق" optional why="Pour préparer votre dossier, sans rien envoyer maintenant." onSkip={() => set('papers', [])}><Multi options={DELIVERY_OPTS.papers} value={s.papers} onChange={(v) => set('papers', v)} /></QBlock>
        <QBlock no="•" fr="Votre téléphone" ar="هاتفك" optional onSkip={() => set('phoneOs', '')}><Single options={DELIVERY_OPTS.phoneOs} value={s.phoneOs} onChange={(v) => set('phoneOs', v)} /></QBlock>
        <QBlock no="•" fr="Vous pouvez commencer…" ar="متى تبدأ؟" optional onSkip={() => set('startWhen', '')}><Single options={DELIVERY_OPTS.startWhen} value={s.startWhen} onChange={(v) => set('startWhen', v)} /></QBlock>
        <div className={`consents ${err.consentTerms ? 'has-err' : ''}`}>
          <label className="check big"><input type="checkbox" checked={s.consentTerms} onChange={(e) => set('consentTerms', e.target.checked)} /> <span>J’accepte les <a href="#">conditions d’utilisation</a> et la <a href="#">politique de confidentialité</a> de Wajed. <em className="req">Obligatoire</em></span></label>
          {err.consentTerms && <p className="q-err" role="alert">{err.consentTerms}</p>}
        </div>
      </div>
      {srv && <p className="pf-error" role="alert">{srv}</p>}
      <div className="pf-actions"><button type="button" className="btn btn-green pf-next" disabled={busy} onClick={submit}>{busy ? 'Envoi…' : 'Je veux livrer avec Wajed'} <Arrow /></button></div>
      <p className="pf-fine">Gratuit, sans engagement.</p>
    </div>
  );
}
