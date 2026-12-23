import { ButtonLink } from '@/shared/ButtonLink';
import { useLanguage } from '@/shared/language';
import { Section } from '@/shared/Section';

export function Services() {
  const { content } = useLanguage();
  const texts = content.services;

  return (
    <Section id="services" title={texts.title}>
      <ul className="border-line border-t">
        {texts.items.map((service) => (
          <li
            key={service}
            className="border-line hover:text-accent border-b py-5 text-2xl leading-tight font-light tracking-tight transition-colors md:py-7 md:text-4xl"
          >
            {service}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
        <p className="text-lg">{texts.invitation}</p>
        <ButtonLink href="#contact" variant="outline">
          {texts.contact}
        </ButtonLink>
      </div>
    </Section>
  );
}
