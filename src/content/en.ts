import type { DeliveryId, ProjectId } from './structure';

export const en = {
  meta: {
    title: 'Jonas Jiunchetti, full stack developer',
  },
  nav: {
    label: 'Sections',
    skip: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    work: 'Client work',
    projects: 'Projects',
    services: 'Services',
    experience: 'Experience',
    contact: 'Contact',
  },
  introduction: {
    role: 'Full stack developer',
    photoAlt: 'Portrait of Jonas Jiunchetti',
    rotatingPrefix: 'I build',
    rotating: [
      'payment gateways',
      'appointment workflows',
      'back offices',
      'dashboards',
      'AI assistants',
    ],
    pause: 'Pause the changing words',
    play: 'Resume the changing words',
    text: 'I build web products from the first conversation with the client to tested code in production. My focus is backend with PHP/Laravel, with React and TypeScript on the front, and I also build AI applications with Python and RAG. Before software I spent about three years in supply chain, so I start from the business problem.',
    seeWork: 'See my work',
    contact: 'Get in touch',
  },
  privateWork: {
    title: 'Work delivered for companies',
    note: 'A telemedicine platform, built as part of a team. The code is private, so this describes only what was delivered.',
    listLabel: 'Deliveries',
    resultLabel: 'Result',
    items: {
      payments: {
        name: 'Payment gateway',
        built:
          'Card and Pix checkout, plus payment links that expire. Mercado Pago, InfinitePay and Vindi integrated behind one common interface.',
        result:
          'Customers can pay from a link without logging in, and the provider can change without rewriting the checkout rules.',
      },
      appointments: {
        name: 'Appointment workflow',
        built:
          'Booking with real-time availability, a queue for requests without a fixed time, and a status flow from booking to completion.',
        result: 'Appointments close or expire on their own.',
      },
      backOffice: {
        name: 'Back office',
        built:
          'Admin panel for schedules, request queues, prices and payouts, with permissions by role.',
        result:
          'Staff change schedules, prices and payouts themselves, and orders already paid keep their original price.',
      },
      reports: {
        name: 'Reports and analytics',
        built:
          'Dashboard of volume and revenue with filters by period and category, plus CSV and PDF exports.',
        result: 'Managers see volume, revenue and average ticket in one place.',
      },
      notifications: {
        name: 'Notifications and reminders',
        built: 'Scheduled reminders before and at the start of each appointment.',
        result:
          'Reminders follow every change of time or status, and ones that get stuck are recovered automatically.',
      },
      documents: {
        name: 'Digitally signed documents',
        built: 'PDF documents signed with a digital certificate and verifiable by QR code.',
        result:
          'Anyone can check that a document is authentic, and every edit is signed again and recorded.',
      },
    } satisfies Record<DeliveryId, { name: string; built: string; result: string }>,
  },
  projects: {
    title: 'Projects you can read',
    note: 'Both are open source. You can go through the code, the tests and the decisions behind them.',
    code: 'See the code',
    live: 'Open the app',
    technologies: 'Technologies',
    illustration: 'Illustration with sample data',
    items: {
      biBuilder: {
        name: 'BI Builder',
        problem:
          'Ask a question about your data in plain language and get SQL, a chart and a dashboard.',
        built:
          'The SQL written by the AI is validated before it runs: read-only, with a row limit.',
        drawingAlt:
          'The question “What is the total revenue by product type?” becomes an SQL query and a bar chart with three product types.',
      },
      docRag: {
        name: 'DocRAG',
        problem: 'Chat with your company’s documents.',
        built: 'Answers stream in with numbered citations, or say that nothing was found.',
        drawingAlt:
          'A question about a refund deadline gets an answer with two numbered citations, each one pointing to a page of a document.',
      },
    } satisfies Record<
      ProjectId,
      { name: string; problem: string; built: string; drawingAlt: string }
    >,
  },
  drawings: {
    ask: 'What is the total revenue by product type?',
    validated: 'Read-only, checked',
    chartTitle: 'Total revenue by product type',
    docQuestion: 'How long does a customer have to ask for a refund?',
    docAnswerStart: 'Up to 30 days after delivery',
    docAnswerEnd: ', as long as the product is unused',
    docSources: 'Sources',
    docSourceOne: 'refund-policy.pdf, page 2',
    docSourceTwo: 'terms-of-sale.pdf, page 7',
  },
  services: {
    title: 'What I can build for your company',
    items: [
      'Online payments',
      'Booking and appointment flows',
      'Back offices',
      'Reports and dashboards',
      'Automatic notifications',
      'AI assistants that answer from your own documents or data',
    ],
    invitation: 'Tell me how the process works today and we start from there.',
    contact: 'Start a conversation',
  },
  experience: {
    title: 'Experience and skills',
    workTitle: 'Work',
    jobs: [
      {
        role: 'Junior Full Stack Developer',
        company: 'Contínuo Tecnologia',
        period: 'Jun 2026 – present',
      },
      {
        role: 'Supply Chain Analyst, then Coordinator',
        company: 'GT-Oil Lubrificantes',
        period: 'Jan 2024 – May 2026',
      },
      {
        role: 'Procurement Analyst',
        company: 'GT-Oil Lubrificantes',
        period: 'Nov 2022 – Mar 2023',
      },
    ],
    skillsTitle: 'Skills',
    skills: [
      { area: 'Backend', items: 'PHP/Laravel, Python/FastAPI, Java/Spring Boot, REST APIs' },
      { area: 'Frontend', items: 'React, TypeScript' },
      { area: 'Data', items: 'PostgreSQL, MySQL, Redis' },
      { area: 'AI', items: 'RAG, embeddings, LangGraph, Claude Code, Spec-Driven Development' },
      { area: 'Infrastructure', items: 'Docker, Linux, Git, GitHub Actions' },
    ],
    educationTitle: 'Education and courses',
    education: [
      {
        name: 'Building Agentic AI Applications with LLMs',
        place: 'NVIDIA DLI',
        period: 'Nov 2026',
      },
      { name: 'Imersão IA for Devs', place: 'Full Cycle', period: 'Sep 2026' },
      { name: 'Java Backend', place: 'Santander Bootcamp, DIO', period: 'Oct 2023' },
      { name: 'Java Spring Profissional', place: 'DevSuperior', period: 'May 2023' },
      {
        name: 'Bachelor’s in Information Technology (on hold)',
        place: 'UNIVESP',
        period: 'Jul 2023 – Mar 2024',
      },
      { name: 'Bachelor’s in Chemistry', place: 'UFF', period: '2015 – 2021' },
    ],
    languagesTitle: 'Languages',
    languages: 'Portuguese (native) and English (advanced)',
    downloadCv: 'Download CV (PDF)',
  },
  contact: {
    title: 'Let’s talk',
    text: 'For a job, a project or a question about the code. Email and LinkedIn both reach me.',
    copy: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Could not copy. Select the address above.',
    newTab: 'opens in a new tab',
  },
};

export type Content = typeof en;
