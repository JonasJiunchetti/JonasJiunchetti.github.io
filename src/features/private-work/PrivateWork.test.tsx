import { fireEvent, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import { renderInPage } from '@/test/render';

import { PrivateWork } from './PrivateWork';

const tab = (name: string) => screen.getByRole('tab', { name });

test('choosing a delivery shows its text', () => {
  renderInPage(<PrivateWork />);
  expect(screen.getAllByRole('tab')).toHaveLength(6);
  expect(screen.getByRole('tabpanel', { name: 'Payment gateway' })).toHaveTextContent('Pix');

  fireEvent.click(tab('Back office'));
  expect(tab('Back office')).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel', { name: 'Back office' })).toHaveTextContent(
    'permissions by role',
  );
});

test('arrow keys, Home and End move the choice and the focus', () => {
  renderInPage(<PrivateWork />);

  for (const [key, name] of [
    ['ArrowDown', 'Appointment workflow'],
    ['ArrowUp', 'Payment gateway'],
    ['ArrowUp', 'Digitally signed documents'],
    ['ArrowDown', 'Payment gateway'],
    ['End', 'Digitally signed documents'],
    ['Home', 'Payment gateway'],
  ] as const) {
    fireEvent.keyDown(screen.getByRole('tab', { selected: true }), { key });
    expect(screen.getByRole('tab', { selected: true })).toBe(tab(name));
    expect(tab(name)).toHaveFocus();
  }
});
