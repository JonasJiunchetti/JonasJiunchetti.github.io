/** Data that is the same in both languages. */

export const deliveryIds = [
  'payments',
  'appointments',
  'backOffice',
  'reports',
  'notifications',
  'documents',
] as const;
export type DeliveryId = (typeof deliveryIds)[number];

export type ProjectId = 'biBuilder' | 'docRag';

export interface Project {
  id: ProjectId;
  technologies: string[];
  codeUrl: string;
  /** Set only while the app is online and open to visitors. */
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'biBuilder',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    codeUrl: 'https://github.com/JonasJiunchetti/ai-sql-bi-builder',
  },
  {
    id: 'docRag',
    technologies: ['Laravel', 'React', 'PostgreSQL', 'pgvector'],
    codeUrl: 'https://github.com/JonasJiunchetti/docrag-chat',
  },
];

export const links = {
  email: 'jonas.jiunchetti@outlook.com',
  linkedin: 'https://www.linkedin.com/in/jonasjiunchetti',
  github: 'https://github.com/JonasJiunchetti',
  cv: {
    en: '/cv/jonas-jiunchetti-cv-en.pdf',
    pt: '/cv/jonas-jiunchetti-cv-pt.pdf',
  },
};
