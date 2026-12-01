export type ProjectTypology = 'Residential' | 'Cultural' | 'Hospitality' | 'Workspace';

export type ProjectStatus = 'Built' | 'In Construction' | 'Concept';

export interface MaterialSpecimen {
  id: string;
  name: string;
  category: 'Timber' | 'Stone' | 'Mineral' | 'Metal';
  origin: string;
  finish: string;
  swatchHex: string;
  tactileNote: string;
  application: string;
}

export interface ProjectPlate {
  src: string;
  caption: string;
  aspect: 'landscape' | 'portrait';
}

export interface ArchitecturalProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  typology: ProjectTypology;
  discipline: string;
  year: number;
  status: ProjectStatus;
  location: string;
  coordinates: string;
  areaSqm: number;
  leadPartner: string;
  structuralSystem: string;
  collaborators: string[];
  heroAspect: 'landscape' | 'portrait';
  coverImage: string;
  plates: ProjectPlate[];
  summary: string;
  narrative: string[];
  materialIds: string[];
  featuredOrder?: number;
}

export interface JournalDispatch {
  id: string;
  slug: string;
  title: string;
  category: 'Monograph' | 'Exhibition' | 'Material Research' | 'Lecture';
  date: string;
  readingTime: string;
  location: string;
  coverImage: string;
  excerpt: string;
  body: string[];
}

export interface InquiryFormData {
  fullName: string;
  organization: string;
  email: string;
  typology: ProjectTypology;
  siteLocation: string;
  areaBand: string;
  budgetBand: string;
  targetTimeline: string;
  brief: string;
}
