// Everything on the site comes from here, so updating the portfolio means editing this file.

export const profile = {
  name: 'Haytham Musa',
  role: 'Full-Stack Developer',
  location: 'Zarqa, Jordan',
  email: 'haytham.a.borini@gmail.com',
  cv: '/Haytham_Musa_CV.pdf',
  photo: '/haytham.jpg',
  links: {
    github: 'https://github.com/haythambr',
    linkedin: 'https://www.linkedin.com/in/haytham-borini',
    upwork: 'https://www.upwork.com/freelancers/~011ccb23db4631a7f0',
  },
  // The words that rotate in the hero: the production bugs my projects are built to prevent.
  never: ['double-book', 'oversell', 'charge twice', 'lose a webhook'],
  summary:
    'Full-stack developer with 3+ years of professional experience building web applications with PHP (Laravel, Yii), and more recently React, TypeScript and NestJS. I build complete products end to end: database design, REST APIs, queues, third-party integrations and responsive front ends, with a focus on the parts that break in production.',
};

export const stats = [
  { value: 3, suffix: '+', label: 'years shipping production software' },
  { value: 3, suffix: '', label: 'full products in my portfolio' },
  { value: 150, suffix: '+', label: 'automated tests across them' },
];

export const values = [
  {
    title: 'Correct under pressure',
    text: 'Two people booking the last slot, a payment webhook sent twice, a token stolen and reused. I design for those cases first, then test them.',
  },
  {
    title: 'Code the next developer can read',
    text: 'Thin controllers, business rules in one place, clear names and a README that explains how to run it. Handover should take a day, not a month.',
  },
  {
    title: 'Clear, regular updates',
    text: 'You will know what I am working on, what is done and what is blocking me, in plain words, without having to ask.',
  },
];

export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'EHS',
    period: 'Oct 2024 – Present',
    points: [
      'Build projects and modules for the company’s healthcare systems, from requirements to production.',
      'Design new modules end to end: data model, business logic and user interface.',
      'Integrate third-party services and external systems into the healthcare platform.',
      'Develop and deploy in containerised Linux environments.',
    ],
    stack: ['Yii2', 'PHP', 'REST APIs', 'MySQL', 'Docker'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'CSC Beyond',
    period: 'Aug 2023 – Oct 2024',
    points: [
      'Delivered end-to-end web solutions for multiple clients with different business needs.',
      'Built an AI voice-calling platform integrated with a CRM and calendars, plus e-commerce and rental platforms.',
      'Integrated third-party services and APIs, and managed server setup and deployments.',
    ],
    stack: ['Laravel', 'Node.js', 'React', 'MySQL', 'APIs'],
  },
];

export interface Project {
  name: string;
  tagline: string;
  description: string;
  hardPart: string;
  stack: string[];
  repo: string;
  images: { src: string; alt: string }[];
  accent: string;
}

export const projects: Project[] = [
  {
    name: 'Stockroom',
    tagline: 'Full-stack online shop that never oversells',
    description:
      'React + TypeScript storefront with search, filters, cart, checkout and order tracking, an admin back office for orders and stock, all on a NestJS + Prisma + PostgreSQL API with Swagger docs.',
    hardPart:
      'When two shoppers buy the last item at the same moment, exactly one succeeds. Stock is taken with a conditional row update inside a transaction, payment webhooks are signed and applied once, and reused refresh tokens sign the thief out everywhere.',
    stack: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'Tailwind', 'Docker', 'CI'],
    repo: 'https://github.com/haythambr/stockroom',
    images: [
      { src: '/projects/shop-home.png', alt: 'Stockroom shop home page with product grid' },
      { src: '/projects/shop-order.png', alt: 'Order page with a placed, paid, shipped, delivered timeline' },
      { src: '/projects/shop-admin.png', alt: 'Admin order list with status filters' },
    ],
    accent: '#E8642C',
  },
  {
    name: 'Clinic Booking System',
    tagline: 'Online booking and a shared diary for a small clinic',
    description:
      'Patients book in under a minute without an account and get confirmation and reminder emails. Staff run the day from a role-based area: team diary, check-ins, patient history, working hours, leave and services.',
    hardPart:
      'A slot finder walks every doctor’s working hours, leave and existing visits, and the booking locks the doctor’s row (SELECT … FOR UPDATE) so the same slot can never be booked twice.',
    stack: ['Laravel', 'PHP', 'MySQL', 'jQuery', 'Docker'],
    repo: 'https://github.com/haythambr/clinic-booking',
    images: [
      { src: '/projects/clinic-home.png', alt: 'Clinic home page: see a doctor this week' },
      { src: '/projects/clinic-dashboard.png', alt: 'Reception dashboard with today’s visits' },
      { src: '/projects/clinic-diary.png', alt: 'Team diary with one column per clinician' },
    ],
    accent: '#3FA37C',
  },
  {
    name: 'AI Call Assistant',
    tagline: 'Turns AI phone calls into booked appointments',
    description:
      'Multi-account Laravel app: import contacts, launch calling campaigns now or on a schedule, and watch a live call desk. OpenAI summarises each call and extracts intent, sentiment and agreed times.',
    hardPart:
      'A signed webhook receives each call, queued jobs do the work, duplicate deliveries are ignored, and Google Calendar is checked for free/busy first, so a slot taken meanwhile is flagged instead of double-booked.',
    stack: ['Laravel', 'OpenAI API', 'Google Calendar API', 'Queues', 'Webhooks'],
    repo: 'https://github.com/haythambr/ai-call-assistant',
    images: [
      { src: '/projects/call-overview.png', alt: 'Call assistant overview with today’s calls' },
      { src: '/projects/call-campaign.png', alt: 'A live calling campaign' },
      { src: '/projects/call-desk.png', alt: 'Call desk replaying a call with its summary' },
    ],
    accent: '#5B7BFF',
  },
];

export const skills = [
  { group: 'Back end', items: ['Laravel', 'Yii2', 'Node.js', 'NestJS', 'Express', 'Prisma', 'REST APIs', 'Queues', 'Webhooks', 'JWT auth'] },
  { group: 'Front end', items: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'JavaScript', 'jQuery', 'HTML & CSS'] },
  { group: 'Data', items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'] },
  { group: 'Integrations', items: ['OpenAI API', 'Google Calendar API', 'Payment webhooks', 'CRMs'] },
  { group: 'Tools', items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'Linux', 'Swagger / OpenAPI', 'PHPUnit', 'Jest'] },
];

export const marquee = ['Laravel', 'React', 'TypeScript', 'NestJS', 'Node.js', 'PostgreSQL', 'MySQL', 'Prisma', 'Tailwind', 'Docker', 'OpenAI', 'REST APIs', 'Yii2', 'GitHub Actions'];

export const education = {
  degree: 'B.Sc. Computer Information Systems',
  school: 'Al al-Bayt University',
  period: '2019 – 2023',
  note: 'GPA 3.32 / 4.00',
};

export const achievements = [
  { title: 'ACM Amman Collegiate Programming Contest', detail: '10th place · 2022' },
  { title: 'ACM Jordanian Collegiate Programming Contest', detail: '34th place · 2021' },
];
