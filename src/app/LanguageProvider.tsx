import { type ReactNode, useEffect, useMemo, useState } from 'react';

import {
  contents,
  firstLanguage,
  type Language,
  LanguageContext,
  rememberLanguage,
} from '@/shared/language';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrent] = useState<Language>(firstLanguage);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title = contents[language].meta.title;
  }, [language]);

  const state = useMemo(
    () => ({
      language,
      setLanguage: (next: Language) => {
        rememberLanguage(next);
        setCurrent(next);
      },
    }),
    [language],
  );

  return <LanguageContext value={state}>{children}</LanguageContext>;
}
