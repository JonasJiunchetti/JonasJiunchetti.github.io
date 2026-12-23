import { LazyMotion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { Contact } from '@/features/contact/Contact';
import { Experience } from '@/features/experience/Experience';
import { Introduction } from '@/features/introduction/Introduction';
import { PrivateWork } from '@/features/private-work/PrivateWork';
import { Projects } from '@/features/projects/Projects';
import { Services } from '@/features/services/Services';
import { useLanguage } from '@/shared/language';

import { Footer } from './Footer';
import { Header } from './Header';
import { LanguageProvider } from './LanguageProvider';

const loadFeatures = () => import('./motion-features').then((module) => module.default);

export function App() {
  // The browser looks for the address's section before the page is drawn, so go there afterwards.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <LanguageProvider>
      <LazyMotion strict features={loadFeatures}>
        <MotionConfig reducedMotion="user">
          <SkipLink />
          <Header />
          <main id="content" tabIndex={-1} className="overflow-x-clip outline-none">
            <Introduction />
            <PrivateWork />
            <Projects />
            <Services />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </MotionConfig>
      </LazyMotion>
    </LanguageProvider>
  );
}

function SkipLink() {
  const { content } = useLanguage();
  return (
    <a
      href="#content"
      className="bg-accent text-surface fixed top-3 left-3 z-50 -translate-y-20 rounded-full px-5 py-3 font-medium focus:translate-y-0"
    >
      {content.nav.skip}
    </a>
  );
}
