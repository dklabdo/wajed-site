'use client';
import { useState } from 'react';
import { DAYS, type Hours } from '@/lib/partners';

export function Single({ options, value, onChange }: { options: readonly string[]; value?: string; onChange: (v: string) => void }) {
  return (
    <div className="chips" role="radiogroup">
      {options.map((o) => (
        <button type="button" key={o} role="radio" aria-checked={value === o} className={`chip-o ${value === o ? 'on' : ''}`} onClick={() => onChange(value === o ? '' : o)}>{o}</button>
      ))}
    </div>
  );
}

export function Multi({ options, value = [], onChange, max, extra }: { options: readonly string[]; value?: string[]; onChange: (v: string[]) => void; max?: number; extra?: React.ReactNode }) {
  const toggle = (o: string) => {
    if (value.includes(o)) return onChange(value.filter((x) => x !== o));
    if (max && value.length >= max) return onChange([...value.slice(1), o]); // replace the oldest pick instead of blocking the tap
    onChange([...value, o]);
  };
  return (
    <div className="chips">
      {options.map((o) => (
        <button type="button" key={o} aria-pressed={value.includes(o)} className={`chip-o ${value.includes(o) ? 'on' : ''}`} onClick={() => toggle(o)}>{o}</button>
      ))}
      {extra}
    </div>
  );
}

/** A questionnaire item: French + Arabic label, "why we ask" line and a "Passer" button for optional ones. */
export function QBlock({ no, fr, ar, optional, why, error, onSkip, children, id, wide }: { wide?: boolean; no: string; fr: string; ar: string; optional?: boolean; why?: string; error?: string; onSkip?: () => void; children: React.ReactNode; id?: string }) {
  const [skipped, setSkipped] = useState(false);
  return (
    <div className={`q ${wide ? 'wide' : ''} ${error ? 'has-err' : ''} ${skipped ? 'skipped' : ''}`} id={id}>
      <div className="q-head">
        <div>
          <span className="q-no">{no}</span>
          <h4 className="q-title">{fr} <span className="q-ar" lang="ar" dir="rtl">{ar}</span></h4>
        </div>
        {optional ? (
          <button type="button" className="q-skip" onClick={() => { setSkipped(!skipped); if (!skipped) onSkip?.(); }}>{skipped ? 'Répondre' : 'Passer'}</button>
        ) : <span className="q-req">Obligatoire</span>}
      </div>
      {!skipped && <>
        {why && <p className="q-why">{why}</p>}
        {children}
      </>}
      {error && <p className="q-err" role="alert">{error}</p>}
    </div>
  );
}

export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className={`fld ${error ? 'has-err' : ''}`}>
      <span className="fld-l">{label}</span>
      {children}
      {hint && !error && <small className="fld-h">{hint}</small>}
      {error && <small className="fld-e" role="alert">{error}</small>}
    </label>
  );
}

export function HoursEditor({ value, onChange }: { value: Hours; onChange: (h: Hours) => void }) {
  const upd = (d: (typeof DAYS)[number], patch: Partial<Hours[typeof d]>) => onChange({ ...value, [d]: { ...value[d], ...patch } });
  const copyAll = () => {
    const src = DAYS.map((d) => value[d]).find((x) => x.open) ?? value[DAYS[0]];
    onChange(Object.fromEntries(DAYS.map((d) => [d, { ...value[d], from: src.from, to: src.to }])) as Hours);
  };
  return (
    <div className="hours">
      {DAYS.map((d) => (
        <div className={`h-row ${value[d].open ? '' : 'off'}`} key={d}>
          <button type="button" role="switch" aria-checked={value[d].open} className="h-sw" onClick={() => upd(d, { open: !value[d].open })}><i /></button>
          <b>{d}</b>
          {value[d].open ? (
            <span className="h-t"><input type="time" aria-label={`${d} ouverture`} value={value[d].from} onChange={(e) => upd(d, { from: e.target.value })} /> – <input type="time" aria-label={`${d} fermeture`} value={value[d].to} onChange={(e) => upd(d, { to: e.target.value })} /></span>
          ) : <span className="h-closed">Fermé</span>}
        </div>
      ))}
      <button type="button" className="h-copy" onClick={copyAll}>Copier le même horaire sur tous les jours</button>
    </div>
  );
}
