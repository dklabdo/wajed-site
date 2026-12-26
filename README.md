# Wajed — landing page (Next.js)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- **Stack:** Next.js 16 (App Router) · React 19 · Motion (animations) · Lenis (smooth scroll) · three.js + React Three Fiber (3D mascot)
- **Brand:** `#06C029` / `#9CFF40`, logo + mascot rebuilt as vectors from `wajed.pdf` (`lib/logo-paths.json`). The brand font **Brose** isn't bundled — Exo 2 is used as a stand‑in (`app/layout.tsx`). To use Brose, add the font file and set `--font-display`.
- **App screens:** real screenshots in `public/screens/` (shown in `components/Phone.tsx`; tall captures auto-scroll).
- **TODO:** real App Store / Google Play links (`StoreButtons` in `components/ui.tsx`), Terms/Privacy pages, Arabic/French translations.
