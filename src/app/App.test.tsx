import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { App } from './App';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

function browserLanguage(language: string) {
  vi.spyOn(navigator, 'language', 'get').mockReturnValue(language);
}

test('shows the name as the main heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Jonas Jiunchetti' })).toBeVisible();
});

test.each([
  ['pt-BR', 'pt-BR', 'Vamos conversar'],
  ['pt-PT', 'pt-BR', 'Vamos conversar'],
  ['fr-FR', 'en', 'Let’s talk'],
])('a browser in %s opens the page in %s', (browser, lang, heading) => {
  browserLanguage(browser);
  render(<App />);

  expect(screen.getByRole('heading', { name: heading })).toBeVisible();
  expect(document.documentElement.lang).toBe(lang);
});

test('the chosen language changes the title and stays after opening the page again', () => {
  browserLanguage('en-US');
  const { unmount } = render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'PT, Português' }));
  expect(document.title).toBe('Jonas Jiunchetti, desenvolvedor full stack');

  unmount();
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Vamos conversar' })).toBeVisible();
});

test('the language still changes when storage is blocked', () => {
  browserLanguage('en-US');
  const blocked = () => {
    throw new DOMException('blocked', 'SecurityError');
  };
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'PT, Português' }));
  expect(screen.getByRole('heading', { name: 'Vamos conversar' })).toBeVisible();
});
