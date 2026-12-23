import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/** Decorative ring of light around the photo: a still CSS version, replaced by WebGL when possible. */
export function LightRing() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [live, setLive] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (reducedMotion || !element) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    import('./light-ring-shader')
      .then(({ startLightRing }) => {
        if (cancelled) return;
        stop = startLightRing(element, () => setLive(false));
        setLive(stop !== undefined);
      })
      .catch(() => {
        // The still version stays when the file does not load.
      });

    return () => {
      cancelled = true;
      stop?.();
      setLive(false);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute -inset-[55%]">
      <div
        data-testid="still-light"
        className={`absolute inset-0 bg-[radial-gradient(circle_closest-side,transparent_44%,rgb(168_239_225/0.1)_47%,rgb(211_251_243/0.75)_50.5%,rgb(120_205_220/0.28)_54%,rgb(90_170_190/0.1)_68%,transparent_96%)] transition-opacity duration-1000 ${live ? 'opacity-0' : 'opacity-100'}`}
      />
      <canvas
        ref={canvas}
        data-live={live}
        className={`absolute inset-0 size-full transition-opacity duration-1000 ${live ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
