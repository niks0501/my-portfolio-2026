import { icons } from '@iconify-json/logos';

export const technologies = {
  Laravel: {
    icon: 'laravel',
    example: 'I built the PorSca checkout API with Laravel.',
  },
  Vue: { icon: 'vue', example: 'I used Vue for the Pig-Sikap farm interface.' },
  React: {
    icon: 'react',
    example: 'Dirty2Data uses React for its CSV cleanup interface.',
  },
  'TensorFlow Lite': {
    icon: 'tensorflow',
    example: 'CaneGuard runs its disease model on the phone, even offline.',
  },
  MySQL: {
    icon: 'mysql-icon',
    example: 'Pig-Sikap records expenses and sales against each farm cycle.',
  },
  PHP: {
    icon: 'php',
    example: 'Lumbangan uses PHP to handle document requests and approvals.',
  },
  Bootstrap: {
    icon: 'bootstrap',
    example: 'The Lumbangan team used Bootstrap for the resident interface.',
  },
  Java: {
    icon: 'java',
    example: 'I built the enrollment desktop interface with JavaFX.',
  },
  Python: {
    icon: 'python',
    example:
      'My transcription CLI uses Python to process long interviews in chunks.',
  },
  Astro: {
    icon: 'astro-icon',
    example:
      'Astro turns each project entry into a case page on this portfolio.',
  },
  'GitHub Actions': {
    icon: 'github-actions',
    example: 'PorSca runs automated API checks through GitHub Actions.',
  },
  Git: {
    icon: 'git-icon',
    example: 'I use Git to track changes to this portfolio.',
  },
  Go: {
    icon: 'go',
    example:
      'I wrote Arboveil’s command-line tool and local preview service in Go.',
  },
  SQLite: {
    icon: 'sqlite',
    example:
      'Arboveil can start each worktree with a copy of a SQLite database.',
  },
  PostgreSQL: {
    icon: 'postgresql',
    example:
      'Arboveil uses PostgreSQL templates to prepare separate test databases.',
  },
  MariaDB: {
    icon: 'mariadb-icon',
    example: 'Arboveil can give each worktree its own MariaDB database.',
  },
  Redis: {
    icon: 'redis',
    example:
      'Arboveil keeps Redis keys apart with separate databases or worktree prefixes.',
  },
  Rust: {
    icon: 'rust',
    example:
      'I used Rust to record audio and recover interrupted recordings in Talaris.',
  },
  Tauri: {
    icon: 'tauri',
    example: 'Tauri connects the Talaris tray app to its Rust engine.',
  },
  TypeScript: {
    icon: 'typescript-icon',
    example:
      'I used TypeScript for the transcript and quote controls in Talaris.',
  },
  Vite: { icon: 'vite', example: 'Vite builds the Talaris desktop interface.' },
  'Node.js': {
    icon: 'nodejs-icon',
    example: 'Node.js runs the tests for the Talaris desktop interface.',
  },
} as const;

export type Technology = keyof typeof technologies;

// Resolve once per mark in Astro frontmatter, not in browser scripts.
export function technologyLogo(name: Technology) {
  const icon = icons.icons[technologies[name].icon];
  if (!icon) throw new Error(`Missing local logo for ${name}`);
  const { body, width = icons.width, height = icons.height } = icon;
  return { viewBox: [0, 0, width, height].join(' '), body };
}

function mark(
  technology: Technology,
  example: string = technologies[technology].example,
  label: string = technology,
) {
  return { technology, label, example };
}

export const projectTechnologies = {
  'pig-sikap': [
    mark(
      'Laravel',
      'Pig-Sikap ties sales and expenses to each production cycle.',
    ),
    mark('Vue'),
    mark('MySQL'),
  ],
  arboveil: [mark('Go'), mark('SQLite'), mark('Redis')],
  talaris: [mark('Rust'), mark('Tauri'), mark('TypeScript')],
  caneguard: [
    mark(
      'React',
      'I used React Native and Expo for CaneGuard’s offline mobile app.',
      'React Native',
    ),
    mark('TensorFlow Lite'),
    mark('Laravel', 'Laravel powers the CaneGuard reporting dashboard.'),
  ],
  'porsca-pos': [
    mark('Laravel'),
    mark(
      'MySQL',
      'PorSca stores its inventory and checkout records in MySQL 8.',
    ),
    'PayMongo',
  ],
  dirty2data: [
    mark('Laravel', 'Dirty2Data uses Laravel for its CSV cleanup workflow.'),
    mark('React'),
    'Inertia',
  ],
  'lumbangan-system': [
    mark('PHP'),
    mark(
      'MySQL',
      'Lumbangan stores resident requests and approval records in MySQL.',
    ),
    mark('Bootstrap'),
  ],
  'enrollment-management-system': [
    mark(
      'Java',
      'I used JavaFX for the enrollment and schedule screens.',
      'JavaFX',
    ),
    mark('MySQL', 'The enrollment system stores scheduling data in MySQL.'),
    'OR-Tools',
  ],
  'whisper-transcriber': [mark('Python'), 'Diarization · subtitles'],
} as const;
