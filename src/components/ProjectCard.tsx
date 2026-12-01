import { ArrowUpRight } from 'lucide-react';
import type { ArchitecturalProject } from '../types/architecture';

interface ProjectCardProps {
  project: ArchitecturalProject;
  aspect?: 'landscape' | 'portrait';
  onSelect: (slug: string) => void;
}

export function ProjectCard({ project, aspect = 'landscape', onSelect }: ProjectCardProps) {
  const aspectClass = aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[3/2]';

  return (
    <article className="group flex flex-col">
      <a
        href={`#/projects/${project.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onSelect(project.slug);
        }}
        className="block focus-visible:outline-none"
      >
        <div className={`relative w-full overflow-hidden rounded-[4px] bg-[var(--surface-sand)] ${aspectClass}`}>
          <img
            src={project.coverImage}
            alt={`${project.title} — ${project.subtitle}`}
            loading="lazy"
            className="plate-image h-full w-full object-cover"
          />
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-serif-display text-2xl text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-bronze)]">
            {project.title}
          </h3>
          <span className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--ink-muted)] transition-colors group-hover:text-[var(--ink-primary)]">
            {project.year}
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.summary}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-xs text-[var(--ink-muted)]">
          <span>{project.typology}</span>
          <span aria-hidden="true">|</span>
          <span>{project.location}</span>
          <span aria-hidden="true">|</span>
          <span>{project.areaSqm} m²</span>
        </div>
      </a>
    </article>
  );
}
