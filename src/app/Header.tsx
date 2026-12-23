import { useEffect, useRef, useState } from 'react';

import { type Language, useLanguage } from '@/shared/language';

const sections = ['work', 'projects', 'services', 'experience', 'contact'] as const;

export function Header() {
  const { content } = useLanguage();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="bg-surface/85 border-line/70 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="page-width flex h-16 items-center justify-between gap-6">
        <a href="#introduction" className="py-2 font-medium tracking-tight whitespace-nowrap">
          Jonas Jiunchetti
        </a>

        <nav aria-label={content.nav.label} className="hidden md:block">
          <ul className="text-ink-muted flex gap-7 text-sm">
            {sections.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="hover:text-ink py-2 transition-colors">
                  {content.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? content.nav.closeMenu : content.nav.openMenu}
            onClick={() => setOpen(!open)}
            className="-mr-3 grid size-11 place-items-center md:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              <path
                d={open ? 'M6 6 18 18M18 6 6 18' : 'M4 8.5h16M4 15.5h16'}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="menu"
        hidden={!open}
        aria-label={content.nav.label}
        className="bg-surface border-line absolute inset-x-0 top-full border-b md:hidden"
      >
        <ul className="page-width py-3">
          {sections.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-xl">
                {content.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

const languages: { id: Language; short: string; name: string; tag: string }[] = [
  { id: 'en', short: 'EN', name: 'English', tag: 'en' },
  { id: 'pt', short: 'PT', name: 'Português', tag: 'pt-BR' },
];

function LanguageSwitch() {
  const { content, language, setLanguage } = useLanguage();
  return (
    <div
      role="group"
      aria-label={content.nav.languageLabel}
      className="border-line flex rounded-full border p-0.5 font-mono text-xs"
    >
      {languages.map(({ id, short, name, tag }) => (
        <button
          key={id}
          type="button"
          lang={tag}
          aria-label={`${short}, ${name}`}
          aria-pressed={language === id}
          onClick={() => setLanguage(id)}
          className="text-ink-muted hover:text-ink aria-pressed:bg-line aria-pressed:text-ink h-9 min-w-10 rounded-full px-2 transition-colors"
        >
          {short}
        </button>
      ))}
    </div>
  );
}
