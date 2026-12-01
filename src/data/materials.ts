import type { MaterialSpecimen } from '../types/architecture';

export const MATERIALS: MaterialSpecimen[] = [
  {
    id: 'douglas-fir',
    name: 'Soap-Washed Douglas Fir',
    category: 'Timber',
    origin: 'Black Forest & Jutland Sustainable Forestry',
    finish: 'Lye-treated, hand-brushed matte white soap',
    swatchHex: '#D5C3A8',
    tactileNote: 'Preserves open winter grain while neutralizing amber yellowing under coastal daylight.',
    application: 'Wide-plank flooring, acoustic wall battens, bespoke joinery',
  },
  {
    id: 'jura-limestone',
    name: 'Honed Jura Limestone',
    category: 'Stone',
    origin: 'Altmühltal Valley, Bavaria',
    finish: '400-grit honed matte with open fossil bedding',
    swatchHex: '#C7BFB0',
    tactileNote: 'Warm sedimentary veining absorbs glare and anchors high-traffic thresholds with thermal mass.',
    application: 'Courtyard plinths, monolithic hearth surrounds, gallery plinths',
  },
  {
    id: 'mineral-plaster',
    name: 'Slaked Lime & Chalk Plaster',
    category: 'Mineral',
    origin: 'Gotland Limestone Kilns, Sweden',
    finish: 'Two-coat hand-troweled mineral matte',
    swatchHex: '#E8E2D4',
    tactileNote: 'Vapor-permeable mineral surface that modulates indoor humidity and softens low winter shadows.',
    application: 'Atrium walls, curved stairwells, sleeping chambers',
  },
  {
    id: 'board-concrete',
    name: 'Board-Formed Architectural Concrete',
    category: 'Mineral',
    origin: 'Cast on-site with rough-sawn pine formwork',
    finish: 'Unsealed raw cast with recessed tie-rod cones',
    swatchHex: '#8E8B84',
    tactileNote: 'Transfers the memory of timber grain directly into load-bearing structural walls.',
    application: 'Cantilevered museum wings, subterranean galleries, acoustic cores',
  },
  {
    id: 'patinated-brass',
    name: 'Waxed Burnished Brass',
    category: 'Metal',
    origin: 'Zurich Architectural Foundry',
    finish: 'Hand-rubbed beeswax over lightly brushed bronze-brass',
    swatchHex: '#986B43',
    tactileNote: 'Develops an honest tactile patina along door pulls, window mullions, and handrail returns.',
    application: 'Pivot hardware, gallery vitrines, recessed luminaire baffles',
  },
  {
    id: 'smoked-oak',
    name: 'Kiln-Smoked European Oak',
    category: 'Timber',
    origin: 'Silesia & Eastern Denmark',
    finish: 'Cold-pressed linseed oil, unstained',
    swatchHex: '#6F5844',
    tactileNote: 'Ammonia-free thermal smoking deepens tannin tones into quiet espresso umber.',
    application: 'Library shelving, dining refectories, reading room tables',
  },
];

export const MATERIAL_BY_ID: Record<string, MaterialSpecimen> = Object.fromEntries(
  MATERIALS.map((m) => [m.id, m])
);
