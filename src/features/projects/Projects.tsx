import type { ReactNode } from 'react';

import { type ProjectId, projects } from '@/content/structure';
import { useLanguage } from '@/shared/language';
import { Section } from '@/shared/Section';

import { BiBuilderDrawing } from './BiBuilderDrawing';
import { DocRagDrawing } from './DocRagDrawing';
import { ProjectLinks } from './ProjectLinks';

const drawings: Record<ProjectId, ReactNode> = {
  biBuilder: <BiBuilderDrawing />,
  docRag: <DocRagDrawing />,
};

export function Projects() {
  const { content } = useLanguage();
  const texts = content.projects;

  return (
    <Section id="projects" title={texts.title} note={texts.note}>
      <div className="grid gap-20 md:gap-28">
        {projects.map((project) => {
          const item = texts.items[project.id];
          return (
            <article
              key={project.id}
              className="group grid items-center gap-8 md:grid-cols-[1fr_1.35fr] md:gap-14 md:even:grid-cols-[1.35fr_1fr]"
            >
              <div className="md:group-even:order-2">
                <h3 className="text-3xl font-light tracking-tight md:text-4xl">{item.name}</h3>
                <p className="mt-4 text-xl leading-snug">{item.problem}</p>
                <p className="text-ink-muted mt-4">{item.built}</p>
                <p className="text-ink-muted mt-5 font-mono text-sm">
                  <span className="sr-only">{texts.technologies}: </span>
                  {project.technologies.join(', ')}
                </p>
                <ProjectLinks project={project} />
              </div>
              <figure className="min-w-0">
                <div
                  role="img"
                  aria-label={item.drawingAlt}
                  className="bg-panel border-line rounded-2xl border p-4 md:p-7"
                >
                  {drawings[project.id]}
                </div>
                <figcaption className="text-ink-muted mt-3 text-sm">
                  {texts.illustration}
                </figcaption>
              </figure>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
