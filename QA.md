# QA Report — 02-architecture (`Hald & Vester`)

- **Verdict:** PASSED
- **Mode:** `INDEPENDENT_CONCEPT` (Original concept brand `Hald & Vester`; no affiliation with reference)
- **Reference URL:** https://normcph.com/ (`Norm Architects`)
- **Preview Server:** `http://localhost:5172` (kept running via `npx vite preview --port 5172 --strictPort`)
- **Production Build:** `cmd /c "npm run build"` (`tsc -b && vite build`) exited `0` (2166 modules, `dist/` emitted cleanly in `299ms`).

## Screenshots
- Desktop (`1440x900`): `G:\all gemini work\projects\five-niche-challenge\screenshots\02-architecture\desktop.png`
- Mobile (`375x812`): `G:\all gemini work\projects\five-niche-challenge\screenshots\02-architecture\mobile.png`

## Viewport & Layout Verification
| Viewport | Overflow (`scrollWidth > innerWidth`) | Broken Images | Fonts Loaded | Console / Page Errors |
| --- | --- | --- | --- | --- |
| `1440x900` (Desktop) | None (`1440 <= 1440`) | `0` (all home, projects, practice, journal, and detail images loaded) | `Cormorant Garamond:500`, `Plus Jakarta Sans:400/500/600`, `IBM Plex Mono:400` | `0` console, `0` page errors, `0` failed requests (post favicon fix) |
| `768x1024` (Tablet) | None (`768 <= 768`) | `0` | Same | `0` |
| `375x812` (Mobile) | None (`375 <= 375`) across `#/`, `#/projects`, `#/practice`, `#/journal`, `#/inquire` | `0` | Same | `0` |

## Reference Comparison Notes (`https://normcph.com/`)
- Reference inspected at `1440x900` and `375x812`: warm limestone ground (`rgb(245, 241, 229)` / `#F5F1E5`), full-bleed architectural hero, quiet top bar, asymmetric `3:2` and `3:4` editorial plate pacing.
- `Hald & Vester` matches the exact `#F5F1E5` limestone ground (`rgb(245, 241, 229)`), charcoal ink, minimal header, and photographic pacing while improving typography legibility (`Cormorant Garamond` `60px`/`36px` hero, `Plus Jakarta Sans` UI copy) and adding a protective tonal hero scrim + crisp `01 / 03` plate switcher.

## Interaction Checks
- **Theme Toggle:** Switches cleanly between Warm Limestone (`rgb(245, 241, 229)`) and Charcoal Monograph (`rgb(25, 23, 21)`).
- **Projects & Specification Index (`#/projects`):** Typology filter (`Cultural`), view mode toggle (`Editorial Grid` <-> `Specification Index` table), and dossier navigation (`#/projects/skagen-dune-house`) verified.
- **Commission Inquiry (`#/inquire`):** Empty submit triggers inline validation; valid brief produces clearly labeled simulated reference (`Simulated Inquiry Logged · HV-3571`).
