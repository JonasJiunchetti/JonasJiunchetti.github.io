import { render } from '@testing-library/react';
import { LazyMotion } from 'motion/react';
import type { ReactElement } from 'react';

import { LanguageProvider } from '@/app/LanguageProvider';
import loadedFeatures from '@/app/motion-features';

/** Renders part of the page with the providers it needs. */
export function renderInPage(element: ReactElement) {
  return render(
    <LanguageProvider>
      <LazyMotion strict features={loadedFeatures}>
        {element}
      </LazyMotion>
    </LanguageProvider>,
  );
}
