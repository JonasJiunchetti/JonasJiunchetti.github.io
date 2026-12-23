import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { en } from '@/content/en';
import { renderInPage } from '@/test/render';

import { RotatingWords } from './RotatingWords';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

/** While words swap, the leaving one is still on the page; the newest comes last. */
const shown = () => screen.getAllByTestId('rotating-word').map((word) => word.textContent);

test('the words change until they are paused', () => {
  renderInPage(<RotatingWords texts={en.introduction} />);
  expect(shown()).toEqual(['payment gateways']);

  act(() => vi.advanceTimersByTime(2700));
  expect(shown()).toContain('appointment workflows');

  fireEvent.click(screen.getByRole('button', { name: 'Pause the changing words' }));
  act(() => vi.advanceTimersByTime(20_000));
  expect(shown()).not.toContain('back offices');
  expect(screen.getByRole('button', { name: 'Resume the changing words' })).toBeVisible();
});

test('screen readers get the whole list once', () => {
  renderInPage(<RotatingWords texts={en.introduction} />);
  expect(
    screen.getByText(
      'I build payment gateways, appointment workflows, back offices, dashboards, AI assistants.',
    ),
  ).toBeInTheDocument();
});
