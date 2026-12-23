import { useState } from 'react';

import { links } from '@/content/structure';
import { ExternalLink } from '@/shared/ExternalLink';
import { useLanguage } from '@/shared/language';
import { Section } from '@/shared/Section';

export function Contact() {
  const { content } = useLanguage();
  const texts = content.contact;
  const [result, setResult] = useState<'copied' | 'copyFailed'>();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setResult('copied');
    } catch {
      setResult('copyFailed');
    }
  };

  return (
    <Section id="contact" title={texts.title} note={texts.text}>
      <a
        href={`mailto:${links.email}`}
        className="decoration-accent/40 hover:decoration-accent text-[clamp(1.2rem,5.2vw,3.75rem)] leading-tight font-light tracking-tight break-words underline decoration-1 underline-offset-[0.2em] transition-colors"
      >
        {links.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="button"
          onClick={copy}
          className="border-line hover:border-accent min-h-12 rounded-full border px-6 font-medium transition-colors"
        >
          {texts.copy}
        </button>
        <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        <ExternalLink href={links.github}>GitHub</ExternalLink>
        <p role="status" className="text-accent">
          {result && texts[result]}
        </p>
      </div>
    </Section>
  );
}
