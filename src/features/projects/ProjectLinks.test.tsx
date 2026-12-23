import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import type { Project } from '@/content/structure';
import { renderInPage } from '@/test/render';

import { ProjectLinks } from './ProjectLinks';

const project: Project = {
  id: 'docRag',
  technologies: ['Laravel'],
  codeUrl: 'https://example.com/code',
};

test('a project without a live address shows only its code', () => {
  renderInPage(<ProjectLinks project={project} />);
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByRole('link', { name: /See the code/ })).toHaveAttribute(
    'href',
    project.codeUrl,
  );
});

test('a project with a live address links to it', () => {
  renderInPage(<ProjectLinks project={{ ...project, liveUrl: 'https://example.com/app' }} />);
  expect(screen.getByRole('link', { name: /Open the app/ })).toHaveAttribute(
    'href',
    'https://example.com/app',
  );
});
