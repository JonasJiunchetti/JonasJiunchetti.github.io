import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}

/** A page section with its heading. The heading rises into place; it is readable all the time. */
export function Section({ id, title, note, children }: Props) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="page-width -scroll-mt-10 py-20 md:-scroll-mt-20 md:py-32"
    >
      <m.div
        initial={{ y: 28 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 md:mb-16"
      >
        <h2
          id={`${id}-title`}
          className="max-w-3xl text-4xl leading-[1.08] font-light tracking-tight md:text-6xl"
        >
          {title}
        </h2>
        {note && <p className="text-ink-muted mt-5 max-w-xl text-lg">{note}</p>}
      </m.div>
      {children}
    </section>
  );
}
