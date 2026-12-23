import { createContext, useContext } from 'react';

import { type Content, en } from '@/content/en';
import { pt } from '@/content/pt';

export type Language = 'en' | 'pt';

export const contents: Record<Language, Content> = { en, pt };

const STORAGE_KEY = 'language';

function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'pt';
}

/** The visitor's earlier choice, then the browser's preferred language, then English. */
export function firstLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage can be blocked; the browser language still applies.
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be blocked; the choice then lasts until the page is closed.
  }
}

interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const LanguageContext = createContext<LanguageState | null>(null);

export function useLanguage() {
  const state = useContext(LanguageContext);
  if (!state) throw new Error('useLanguage needs a LanguageProvider');
  return { ...state, content: contents[state.language] };
}
