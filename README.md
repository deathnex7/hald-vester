# Hald & Vester — Architecture & Interior Design Studio

> **Independent Portfolio Concept (`INDEPENDENT_CONCEPT`)** — Created for the Five-Niche Editorial Frontend Showcase. Hald & Vester is a fictional architectural practice with no affiliation to any real-world studio.

## Stack
- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- `lucide-react` (16/18px, `1.5` stroke)
- Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `IBM Plex Mono`)

## Features
- **Editorial Monograph Homepage:** Full-bleed hero plate switcher (`01 / 03`), asymmetric `3:2` and `3:4` featured works spread, studio ethos, tactile material sampler, and journal preview.
- **Filterable Projects Archive:** Filter by typology, completion status, year, and keyword search; toggle between Editorial Spread and Specification Index table views.
- **Architectural Case Study Dossiers:** Detailed technical metadata (`m²`, coordinates, structural system, lead partner), interactive plate gallery, and clickable material swatches.
- **Practice & Material Archive:** Studio philosophy, leadership, studio locations (Copenhagen & Zurich), and material research library.
- **Journal & Reading List:** Architectural essays and exhibitions with expandable dispatches and `localStorage` reading bookmarks.
- **Simulated Commission Inquiry:** Multi-field scope/budget validation, loading state, and clearly labeled simulated submission confirmation (no external API or personal data transmission).
- **Drafting Mode Toggle:** Switch between Warm Limestone (`:root`) and Charcoal Monograph (`.dark`) themes, persisted in `localStorage`.

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell (if `.ps1` wrappers are restricted):
```powershell
cmd /c "npm install"
cmd /c "npx tsc --noEmit"
cmd /c "npm run build"
cmd /c "npm run preview -- --port 5172"
```

## Provenance
All architectural photography is stored locally in `public/images/` and documented with source URLs and licenses in `../../assets/02-architecture/manifest.json`.
