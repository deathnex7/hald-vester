# DESIGN_BRIEF.md — Hald & Vester Architecture & Interior Studio

- **Mode:** `INDEPENDENT_CONCEPT` (Original brand & implementation inspired by Nordic editorial minimalism; zero affiliation with Norm Architects or `normcph.com`).
- **Studio Identity:** **Hald & Vester** — Architecture, Interiors & Spatial Craft (Copenhagen & Zurich).
- **Character Trio:** Quiet, Tectonic, Tactile.
- **World:** Warm Jura limestone, soap-washed Douglas fir, patinated bronze, lime plaster, and Nordic daylight.
- **Target Audience:** Private residential patrons, cultural foundations, hospitality founders, and museum curators seeking calm, site-specific architecture and interior craft.

---

## 1. Visual Direction & Color System
- **Light Mode (`Warm Limestone`, default):**
  - Canvas `#F5F1E5`, Elevated Paper `#F9F7F1`, Sand Surface `#EAE5D9`, Charcoal Ink `#383839`, Slate Muted `#716D65`, Burnished Bronze Accent `#986B43`, Hairline `rgba(56,56,57,0.14)`.
- **Dark Mode (`Charcoal Monograph`, `.dark` toggle):**
  - Canvas `#191715`, Elevated `#211E1C`, Charcoal Sand `#2A2723`, Chalk Ink `#EFEADF`, Muted `#9D968A`, Warm Brass Accent `#C59563`.
- **Anti-Slop Commitment:** Zero neon glows, zero purple-to-blue gradients, zero uppercase wide-tracked micro-labels, zero emoji icons, zero floating decorative blobs. Depth relies on tonal paper shifts and `1px` hairlines.

## 2. Typography System
- **Display Serif:** `Cormorant Garamond` (weights `400, 500`) — editorial poise for project titles and architectural thesis statements; sentence case, `-0.02em` tracking.
- **Interface Sans:** `Plus Jakarta Sans` (weights `400, 500, 600`) — high legibility (`15–16px` body, `1.6` line-height) across navigation, descriptions, and forms.
- **Technical Mono:** `IBM Plex Mono` (`400, 500`, `tabular-nums`) — architectural metrics (`m²`, coordinates, year, completion status, plate index `01 / 03`).

## 3. Page Inventory & Interactive Flows
1. **Home (`/`):**
   - Full-bleed architectural hero (`82vh`) with single decisive statement, 1 supporting line, 1 primary CTA, and a quiet `01 / 03` plate switcher.
   - Asymmetric Editorial Monograph Grid pairing `3:2` wide plates and `3:4` portrait detail plates with typology/year/area lines.
   - Studio Ethos split + Interactive 4-Material Tactile Palette Strip (Douglas Fir, Jura Limestone, Lime Plaster, Patinated Brass).
   - Latest Journal Dispatches & Commission Inquiry CTA.
2. **Projects Gallery (`/projects`):**
   - Multi-dimensional filtering: Typology (`All`, `Residential`, `Cultural`, `Hospitality`, `Workspace`), Status (`All`, `Built`, `In Construction`, `Concept`), Year filter, real-time Search, Clear Filters, and View Toggle (`Editorial Grid` vs `Specification Index` table).
   - Persists active filter state cleanly in URL hash/localStorage (`hv_arch_filters_v1`).
3. **Project Case Study Detail (`/projects/:slug`):**
   - Full architectural dossier: Hero plate + interactive multi-plate gallery switcher, architectural specifications (Location, Coordinates, Gross Area `m²`, Completion Year, Status, Lead Partner, Structural System), project narrative, interactive **Materials Palette** selector, and next/previous project navigation.
4. **Practice / Studio (`/practice`):**
   - Practice methodology (Site & Light, Tactile Matter, Enduring Joinery), Copenhagen & Zurich studios, partner leadership bios, and interactive Material Archive explorer.
5. **Journal & Exhibitions (`/journal`):**
   - Monograph dispatches, Venice/Zurich lecture summaries, and expandable reading notes (saved/bookmarked reading list persisted in `localStorage`).
6. **Commission Inquiry (`/inquire`):**
   - Interactive architectural project inquiry form (Client/Organization Name, Email, Project Typology, Site Location, Gross Area `m²`, Target Budget Band, Target Horizon, Brief Notes).
   - Full client-side validation, loading state, and **clearly simulated confirmation state** (explicitly states no external email/submission occurred; saves non-sensitive demo draft locally).

## 4. Responsive, Accessibility & Motion Policy
- **Breakpoints:** `375px` (single column, slide-out accessible mobile drawer), `768px` (2-column editorial spread), `1440px` (12-column asymmetric monograph grid capped at `1440px`).
- **Motion:** Single easing curve `cubic-bezier(0.22, 1, 0.36, 1)`; `prefers-reduced-motion: reduce` disables transitions and image scale transforms.
- **Accessibility:** Semantic landmarks (`header`, `main`, `nav`, `footer`), `Escape` closes drawers/modals, keyboard-navigable plate switchers and filters, visible focus rings (`2px solid var(--accent-bronze)`).
