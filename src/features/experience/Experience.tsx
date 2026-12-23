import type { ReactNode } from 'react';

import { links } from '@/content/structure';
import { ButtonLink } from '@/shared/ButtonLink';
import { useLanguage } from '@/shared/language';
import { Section } from '@/shared/Section';

export function Experience() {
  const { content, language } = useLanguage();
  const texts = content.experience;

  return (
    <Section id="experience" title={texts.title}>
      <div className="grid gap-16 md:grid-cols-2 md:gap-x-20">
        <Group title={texts.workTitle}>
          <ol className="grid gap-7">
            {texts.jobs.map((job) => (
              <Entry key={job.role} name={job.role} place={job.company} period={job.period} />
            ))}
          </ol>
        </Group>

        <Group title={texts.skillsTitle}>
          <dl className="grid gap-5">
            {texts.skills.map(({ area, items }) => (
              <div key={area} className="grid gap-1 lg:grid-cols-[8rem_1fr]">
                <dt className="text-ink-muted">{area}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </Group>

        <Group title={texts.educationTitle}>
          <ul className="grid gap-5">
            {texts.education.map((course) => (
              <Entry key={course.name} {...course} />
            ))}
          </ul>
        </Group>

        <Group title={texts.languagesTitle}>
          <p>{texts.languages}</p>
          <ButtonLink href={links.cv[language]} download className="mt-10">
            {texts.downloadCv}
          </ButtonLink>
        </Group>
      </div>
    </Section>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="border-line mb-7 border-b pb-4 text-2xl font-light tracking-tight">{title}</h3>
      {children}
    </div>
  );
}

function Entry({ name, place, period }: { name: string; place: string; period: string }) {
  return (
    <li>
      <p className="font-medium">{name}</p>
      <p className="text-ink-muted flex flex-wrap justify-between gap-x-6">
        <span>{place}</span>
        <span className="tabular-nums">{period}</span>
      </p>
    </li>
  );
}
