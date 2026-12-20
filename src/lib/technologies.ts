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
} as const;

export type Technology = keyof typeof technologies;

// Resolve once per mark in Astro frontmatter, not in browser scripts.
export function technologyLogo(name: Technology) {
  const icon = icons.icons[technologies[name].icon];
  if (!icon) throw new Error(`Missing local logo for ${name}`);
  const { body, width = icons.width, height = icons.height } = icon;
  // Only the letter or outline inherits the theme color, never the flame.
  const palette = {
    Astro: { paper: '#17191e', ink: '#f8f8f8' },
    MySQL: { paper: '#00546b', ink: '#00ceff' },
  };
  const colors =
    name === 'Astro' || name === 'MySQL' ? palette[name] : undefined;
  return {
    viewBox: `0 0 ${width} ${height}`,
    body: colors
      ? body.replace(`fill="${colors.paper}"`, 'fill="currentColor"')
      : body,
    colors,
  };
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
