import type { JournalDispatch } from '../types/architecture';

export const JOURNAL_DISPATCHES: JournalDispatch[] = [
  {
    id: 'jrn-01',
    slug: 'architecture-of-thermal-mass-and-silence',
    title: 'On Thermal Mass, Daylight Slits & Quiet Rooms',
    category: 'Monograph',
    date: 'October 2026',
    readingTime: '6 min read',
    location: 'Copenhagen',
    coverImage: '/images/arch-03-concrete-interior.jpg',
    excerpt:
      'Why thick limestone plinths, unsealed plaster, and calibrated apertures reduce sensory fatigue more effectively than acoustic foam.',
    body: [
      'Contemporary interiors often suffer from an excess of visual and acoustic reflection. Glossy lacquers, synthetic laminates, and over-lit ceilings leave occupants subtly tense without knowing why.',
      'In our work across Denmark and Switzerland, we treat thermal mass and natural light calibration as primary emotional instruments. A honed Jura limestone floor absorbs midday glare; slaked Gotland lime plaster breathes and softens reverberation; a single vertical daylight slit replaces a grid of recessed downlights.',
      'When materials age honestly—oak darkening under sunlight, brass burnishing beneath a hand—the building acquires memory rather than obsolescence.',
    ],
  },
  {
    id: 'jrn-02',
    slug: 'venice-pavilion-timber-joinery-study',
    title: 'Timber Without Fasteners: Lessons from 1:1 Joinery Mockups',
    category: 'Exhibition',
    date: 'August 2026',
    readingTime: '4 min read',
    location: 'Zurich / Venice',
    coverImage: '/images/arch-04-scandi-living.jpg',
    excerpt:
      'Notes from our summer studio exhibition presenting reversible mortise-and-tenon oak framing for demountable pavilions.',
    body: [
      'Every commission in our studio begins not with a photorealistic render, but with a 1:5 timber or stone corner detail. If a threshold feels awkward in raw pine and limestone on the workbench, no atmospheric rendering will rescue it at 1:1 scale.',
      'Our Zurich exhibition documents twelve reversible timber joints developed with local cabinetmakers so interior partitions and pavilion frames can be disassembled and re-sited across generations.',
    ],
  },
  {
    id: 'jrn-03',
    slug: 'adaptive-reuse-of-baltic-granaries',
    title: 'Inhabiting Industrial Shells: The Bornholm Granary Conversion',
    category: 'Material Research',
    date: 'May 2026',
    readingTime: '5 min read',
    location: 'Bornholm',
    coverImage: '/images/arch-15-nordic-interior.jpg',
    excerpt:
      'How inserting cross-laminated timber floor plates inside century-old brick shells preserved embodied carbon while creating serene suites.',
    body: [
      'Demolishing solid masonry warehouses erases both local craft history and decades of embodied energy. At Hotel Vesterhav, we retained every load-bearing perimeter wall and roof truss, inserting independent CLT floor cassettes within the existing structural bay.',
      'The resulting contrast—thick whitewashed masonry meets crisp soap-washed fir—gives every guest room unmistakable geographic grounding.',
    ],
  },
  {
    id: 'jrn-04',
    slug: 'eth-zurich-lecture-notes-slow-tectonics',
    title: 'Slow Tectonics: Designing for Fifty Years of Patina',
    category: 'Lecture',
    date: 'February 2026',
    readingTime: '7 min read',
    location: 'ETH Zurich',
    coverImage: '/images/arch-09-timber-pavilion.jpg',
    excerpt:
      'Transcript excerpts from Kaspar Vester’s guest lecture on weatherproofing, deep window reveals, and low-maintenance stone facades.',
    body: [
      'Buildings should look better in year fifteen than on photography day. Achieving that requires obsessive attention to drips, flashings, stone sills, and sacrificial lime washes.',
      'Rather than sealing materials beneath synthetic coatings that peel after five winters, we favor raw mineral and timber assemblies that weather gracefully in rain and salt air.',
    ],
  },
];
