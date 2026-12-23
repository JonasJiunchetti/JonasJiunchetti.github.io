import { fireEvent, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';

import { links } from '@/content/structure';
import { renderInPage } from '@/test/render';

import { Contact } from './Contact';

afterEach(() => {
  vi.unstubAllGlobals();
});

function clipboard(writeText: () => Promise<void>) {
  const spy = vi.fn(writeText);
  vi.stubGlobal('navigator', { language: 'en-US', clipboard: { writeText: spy } });
  return spy;
}

test('copying the email confirms it', async () => {
  const writeText = clipboard(() => Promise.resolve());
  renderInPage(<Contact />);

  fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
  expect(await screen.findByText('Email copied')).toBeVisible();
  expect(writeText).toHaveBeenCalledWith(links.email);
});

test('a refused copy says so and keeps the address visible', async () => {
  clipboard(() => Promise.reject(new Error('refused')));
  renderInPage(<Contact />);

  fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
  expect(await screen.findByText(/Could not copy/)).toBeVisible();
  expect(screen.queryByText('Email copied')).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: links.email })).toBeVisible();
});
