import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useState } from 'react';

import type { Content } from '@/content/en';

const SECONDS_PER_WORD = 2.6;

export function RotatingWords({ texts }: { texts: Content['introduction'] }) {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stopped = paused || Boolean(reducedMotion);

  useEffect(() => {
    if (stopped) return;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % texts.rotating.length),
      SECONDS_PER_WORD * 1000,
    );
    return () => clearInterval(timer);
  }, [stopped, texts.rotating.length]);

  const words = texts.rotating[index];

  return (
    <div className="mt-2 flex items-center gap-1 text-[1.0625rem] md:gap-2 md:text-2xl">
      <p>
        <span className="sr-only">
          {texts.rotatingPrefix} {texts.rotating.join(', ')}.
        </span>
        <span aria-hidden="true" className="flex flex-wrap gap-x-[0.3em] whitespace-nowrap">
          {texts.rotatingPrefix}
          <span className="relative inline-flex overflow-hidden pb-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={words}
                data-testid="rotating-word"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-110%' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {words}
              </m.span>
            </AnimatePresence>
          </span>
        </span>
      </p>
      {!reducedMotion && (
        <button
          type="button"
          aria-label={paused ? texts.play : texts.pause}
          onClick={() => setPaused(!paused)}
          className="text-ink-muted hover:text-ink grid size-11 shrink-0 place-items-center transition-colors"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true" fill="currentColor">
            <path d={paused ? 'M4 2.5v11l9-5.5z' : 'M4 3h2.5v10H4zM9.5 3H12v10H9.5z'} />
          </svg>
        </button>
      )}
    </div>
  );
}
