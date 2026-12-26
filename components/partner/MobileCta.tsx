'use client';
import { useEffect, useState } from 'react';

/** Sticky bottom CTA on phones; hides itself while the form is on screen. */
export default function MobileCta({ label }: { label: string }) {
  const [hide, setHide] = useState(true);
  useEffect(() => {
    const f = () => {
      const el = document.getElementById('formulaire');
      const r = el?.getBoundingClientRect();
      setHide(window.scrollY < 500 || (!!r && r.top < window.innerHeight && r.bottom > 0));
    };
    f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f);
  }, []);
  return <a href="#formulaire" className={`mcta ${hide ? 'hide' : ''}`}>{label} →</a>;
}
