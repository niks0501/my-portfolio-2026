import { credentialKeys, type CredentialKey } from './badges';

export const profile = {
  field: 'Software engineering',
  status: 'Fourth-year BSIT student',
  intro:
    'I’m a full-stack developer studying business analytics. I build web and mobile apps, from the screens people use to the APIs behind them.',
  locality: 'Balayan',
  region: 'Batangas',
  education: {
    degree:
      'Bachelor of Science in Information Technology, Major in Business Analytics',
    school:
      'Batangas State University – The National Engineering University, ARASOF-Nasugbu Campus',
    dates: '2023–present · Expected graduation: July 2027',
  },
  stack: ['Laravel', 'React Native', 'MySQL'],
  capstone: {
    name: 'CaneGuard',
    dates: '2026–present',
    role: 'Full-stack developer',
  },
} as const;

export const experience = [
  { ...profile.capstone, role: `Capstone · ${profile.capstone.role}` },
  {
    name: 'PorSca POS',
    dates: '2026',
    role: 'Laravel REST API and PayMongo QR Ph integration',
  },
  {
    name: 'LumbanganSystem',
    dates: '2025–present',
    role: 'Team project · Request tracking screens and workflow',
  },
  {
    name: 'Enrollment Management System',
    dates: '2024–2025',
    role: 'JavaFX enrollment and scheduling with Google OR-Tools',
  },
] as const;

export const location = `${profile.locality}, ${profile.region}, Philippines`;

export const skills = {
  Languages: [
    'Java',
    'PHP',
    'JavaScript',
    'Python',
    'SQL',
    'C++',
    'HTML5',
    'CSS3',
  ],
  'Frameworks and libraries': [
    'Laravel',
    'React Native',
    'Expo',
    'JavaFX',
    'Java Swing',
    'Bootstrap',
    'TensorFlow Lite',
    'Google OR-Tools',
  ],
  'Databases and access': ['MySQL', 'JDBC', 'PDO'],
  'Tools and DevOps': [
    'Git',
    'GitHub',
    'GitHub Actions (CI/CD)',
    'Postman',
    'Playwright',
    'Sentry',
    'Docker',
    'AWS Lightsail',
    'Maven',
    'IntelliJ IDEA',
    'NetBeans',
    'VS Code',
    'Jaspersoft Studio',
  ],
  Concepts: [
    'REST APIs',
    'MVC architecture',
    'Role-based access control',
    'Offline data synchronization',
    'Payment gateway integration',
  ],
  Networking: [
    'Cisco Packet Tracer',
    'TCP/IP',
    'LAN/WAN configuration',
    'Subnetting (VLSM)',
  ],
} as const;

export const alsoUsed = [
  'Vue',
  'React',
  'Tailwind',
  'Astro',
  'Power BI',
  'KNIME',
] as const;

export const certifications: readonly {
  name: string;
  year: number;
  credential?: CredentialKey;
}[] = [
  { name: 'PhilNITS IT Passport (IP) Certification', year: 2026 },
  {
    name: 'IT Specialist – Databases',
    year: 2025,
    credential: credentialKeys.databases,
  },
  {
    name: 'IT Specialist – Data Analytics',
    year: 2026,
    credential: credentialKeys.analytics,
  },
  {
    name: 'IT Specialist – Device Configuration and Management',
    year: 2025,
    credential: credentialKeys.device,
  },
  {
    name: 'Microsoft Office Specialist – Excel',
    year: 2023,
    credential: credentialKeys.excel,
  },
] as const;

export const additionalTraining = [
  'Cisco · Data Analytics Essentials',
  'CCNA · Switching, Routing, and Wireless Essentials',
  'Apply AI to Analyze Customer Reviews',
] as const;
