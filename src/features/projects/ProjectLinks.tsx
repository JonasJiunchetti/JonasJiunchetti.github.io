import type { Project } from '@/content/structure';
import { ExternalLink } from '@/shared/ExternalLink';
import { useLanguage } from '@/shared/language';

/** The live link appears only when the project's data has one. */
export function ProjectLinks({ project }: { project: Project }) {
  const { content } = useLanguage();
  const name = content.projects.items[project.id].name;

  return (
    <p className="mt-5 flex flex-wrap gap-x-7">
      <ExternalLink href={project.codeUrl}>
        {content.projects.code}
        <span className="sr-only">: {name}</span>
      </ExternalLink>
      {project.liveUrl && (
        <ExternalLink href={project.liveUrl}>
          {content.projects.live}
          <span className="sr-only">: {name}</span>
        </ExternalLink>
      )}
    </p>
  );
}
