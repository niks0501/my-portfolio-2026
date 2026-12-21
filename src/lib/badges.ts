// Names, issuers, dates and topics come from the Open Badge records that came
// with the original images. Nothing here claims current verification.
export interface Badge {
  file: string;
  caption: string;
  title: string;
  category: 'Certification' | 'Course';
  issuer: string;
  dates: string;
  summary: string;
  credential?: CredentialKey;
}

// Stable keys join a badge, a résumé entry and a printed award. Never match by
// position or by title: Data Analytics and Data Analytics Essentials differ.
export const credentialKeys = {
  excel: 'mos-excel-2016',
  databases: 'its-databases',
  device: 'its-device-configuration-and-management',
  analytics: 'its-data-analytics',
} as const;
export type CredentialKey =
  (typeof credentialKeys)[keyof typeof credentialKeys];

// Facts about the award, plus its real printout in /images/certificates/. The
// printout hides the verification code and the middle name; no expiry date is
// calculated and no live status is claimed.
export interface Certificate {
  key: CredentialKey;
  program: string;
  subject: string;
  label: 'Awarded' | 'Achieved';
  date: string;
  expiry?: string;
  image: string;
  width: 1650;
  height: 1275;
  alt: string;
  redactionNote: string;
}

const redactionNote = 'Verification code and middle name covered.';
const printout = (key: CredentialKey) => ({
  image: `/images/certificates/${key}.webp`,
  width: 1650 as const,
  height: 1275 as const,
  redactionNote,
});

export const certificates: readonly Certificate[] = [
  {
    key: credentialKeys.excel,
    program: 'Microsoft Office Specialist',
    subject: 'Office Excel® 2016',
    label: 'Achieved',
    date: '2023-12-07',
    ...printout(credentialKeys.excel),
    alt: "Microsoft Office Specialist certificate for Office Excel 2016, achieved 7 December 2023, with the Microsoft seal and the chief executive's signature. The recipient's middle name and the verification code are covered by dark bars.",
  },
  {
    key: credentialKeys.databases,
    program: 'Information Technology Specialist',
    subject: 'Databases',
    label: 'Awarded',
    date: '2025-05-14',
    ...printout(credentialKeys.databases),
    alt: "Information Technology Specialist certificate for Databases, awarded 14 May 2025, with the program seal and the managing director's signature. The recipient's middle name and the verification code are covered by dark bars.",
  },
  {
    key: credentialKeys.device,
    program: 'Information Technology Specialist',
    subject: 'Device Configuration and Management',
    label: 'Awarded',
    date: '2025-12-15',
    expiry: 'Expires five years after issue',
    ...printout(credentialKeys.device),
    alt: "Information Technology Specialist certificate for Device Configuration and Management, awarded 15 December 2025, with the program seal, the managing director's signature and the note that it expires five years after issue. The recipient's middle name and the verification code are covered by dark bars.",
  },
  {
    key: credentialKeys.analytics,
    program: 'Information Technology Specialist',
    subject: 'Data Analytics',
    label: 'Awarded',
    date: '2026-05-25',
    expiry: 'Expires five years after issue',
    ...printout(credentialKeys.analytics),
    alt: "Information Technology Specialist certificate for Data Analytics, awarded 25 May 2026, with the program seal, the managing director's signature and the note that it expires five years after issue. The recipient's middle name and the verification code are covered by dark bars.",
  },
];

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
export function printedDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number) as [
    number,
    number,
    number,
  ];
  const monthName = months[month - 1]!;
  return {
    day: String(day),
    month: `${monthName} ${year}`,
    full: `${day} ${monthName} ${year}`,
  };
}

const certiport = 'Certiport, a Pearson VUE business';

// Four résumé certifications first, then the three courses from additionalTraining.
export const badges: readonly Badge[] = [
  {
    file: 'microsoft-office-specialist-excel-office-2016.png',
    credential: credentialKeys.excel,
    caption: 'Excel',
    title: 'Microsoft Office Specialist – Excel (Office 2016)',
    category: 'Certification',
    issuer: 'Microsoft',
    dates: 'Issued December 2023',
    summary:
      'This exam covers building and editing multi-sheet workbooks and showing data with charts, budgets and data-entry logs.',
  },
  {
    file: 'it-specialist-databases.png',
    credential: credentialKeys.databases,
    caption: 'Databases',
    title: 'IT Specialist – Databases',
    category: 'Certification',
    issuer: certiport,
    dates: 'Issued May 2025',
    summary:
      'This exam covers the basics of designing and querying relational databases such as MySQL.',
  },
  {
    file: 'it-specialist-device-configuration-and-management.png',
    credential: credentialKeys.device,
    caption: 'Device Configuration',
    title: 'IT Specialist – Device Configuration and Management',
    category: 'Certification',
    issuer: certiport,
    dates: 'December 2025 – December 2030',
    summary:
      'This exam covers the basics of setting up and managing Windows devices and mobility.',
  },
  {
    file: 'it-specialist-data-analytics.png',
    credential: credentialKeys.analytics,
    caption: 'Data Analytics',
    title: 'IT Specialist – Data Analytics',
    category: 'Certification',
    issuer: certiport,
    dates: 'May 2026 – May 2031',
    summary:
      'This exam covers how to handle data responsibly, visualize it and explain the findings.',
  },
  {
    file: 'data-analytics-essentials.png',
    caption: 'Analytics Essentials',
    title: 'Data Analytics Essentials',
    category: 'Course',
    issuer: 'Cisco',
    dates: 'Completed May 2025',
    summary:
      'This course covers how analysis turns data into value, with hands-on work in Excel, SQL and Tableau.',
  },
  {
    file: 'ccna-switching-routing-and-wireless-essentials.1.png',
    caption: 'CCNA Switching',
    title: 'CCNA Switching, Routing, and Wireless Essentials',
    category: 'Course',
    issuer: 'Cisco',
    dates: 'Completed April 2026',
    summary:
      'This course covers switching, wired and wireless LAN setup and redundancy, with labs in Cisco Packet Tracer.',
  },
  {
    file: 'apply-ai-analyze-customer-reviews.png',
    caption: 'Apply AI',
    title: 'Apply AI: Analyze Customer Reviews',
    category: 'Course',
    issuer: 'Cisco',
    dates: 'Completed October 2025',
    summary:
      'This course covers analyzing text data for themes with AI help and choosing the right tool for each task.',
  },
];
