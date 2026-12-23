import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});

// jsdom has no IntersectionObserver, which Motion uses to know what is on screen.
class NothingOnScreen implements Partial<IntersectionObserver> {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver = NothingOnScreen as unknown as typeof IntersectionObserver;
