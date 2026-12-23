import { ButtonLink } from '@/shared/ButtonLink';
import { useLanguage } from '@/shared/language';

import { LightRing } from './LightRing';
import { RotatingWords } from './RotatingWords';

export function Introduction() {
  const { content, language } = useLanguage();
  const texts = content.introduction;

  return (
    <section
      id="introduction"
      tabIndex={-1}
      aria-labelledby="introduction-title"
      className="page-width grid items-center gap-x-12 gap-y-4 py-6 md:min-h-[min(46rem,calc(100svh-4rem))] md:grid-cols-[1.25fr_1fr] md:py-10"
    >
      <div className="relative z-10 min-w-0 md:order-1">
        <h1
          id="introduction-title"
          className="text-[clamp(2.75rem,7.2vw,6rem)] leading-[0.98] font-light tracking-[-0.045em]"
        >
          Jonas <br className="hidden md:block" />
          Jiunchetti
        </h1>
        <p className="text-accent mt-4 text-xl md:mt-5 md:text-2xl">{texts.role}</p>
        <RotatingWords key={language} texts={texts} />
        <p className="text-ink-muted mt-5 max-w-[34rem] md:mt-6">{texts.text}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href="#work">{texts.seeWork}</ButtonLink>
          <ButtonLink href="#contact" variant="outline">
            {texts.contact}
          </ButtonLink>
        </div>
      </div>

      <div className="relative -order-1 mx-auto my-8 size-40 md:order-2 md:my-0 md:size-[min(22rem,28vw)]">
        <LightRing />
        <img
          src="/images/jonas-640.webp"
          srcSet="/images/jonas-320.webp 320w, /images/jonas-640.webp 640w"
          sizes="(min-width: 768px) 22rem, 10rem"
          width="640"
          height="640"
          alt={texts.photoAlt}
          fetchPriority="high"
          className="relative size-full rounded-full mask-[radial-gradient(circle_at_50%_48%,black_52%,transparent_70%)] object-cover"
        />
      </div>
    </section>
  );
}
