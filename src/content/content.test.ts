import { expect, test } from 'vitest';

import { en } from './en';
import { pt } from './pt';

/** Every path to a text, with list positions, so a shorter list is noticed. */
function paths(value: unknown, prefix = ''): string[] {
  if (typeof value !== 'object' || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) => paths(child, `${prefix}.${key}`));
}

test('both languages have the same texts and list lengths', () => {
  expect(paths(pt)).toEqual(paths(en));
});

test('no text is empty', () => {
  for (const content of [en, pt]) {
    expect(JSON.stringify(content)).not.toContain('""');
  }
});
