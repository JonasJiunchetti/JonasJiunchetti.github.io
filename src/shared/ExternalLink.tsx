import type { ReactNode } from 'react';

import { useLanguage } from './language';

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const { content } = useLanguage();
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="decoration-accent/50 hover:decoration-accent inline-flex min-h-11 items-center gap-2 font-medium underline underline-offset-6 transition-colors"
    >
      {children}
      <span className="sr-only">({content.contact.newTab})</span>
      <svg viewBox="0 0 16 16" className="text-accent size-3.5" aria-hidden="true">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </a>
  );
}
