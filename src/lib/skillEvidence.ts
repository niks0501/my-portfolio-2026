// Each entry restates a fact written in that project's own case file. A skill
// with no entry here stays plain text; do not add one without a source line.
export const skillEvidence: Record<
  string,
  { project: string; example: string }
> = {
  Java: {
    project: 'Enrollment Management System',
    example: 'JavaFX client connected to a PHP API over HTTP with JSON.',
  },
  PHP: {
    project: 'LumbanganSystem',
    example: 'PHP MVC with PDO and MySQL for resident records.',
  },
  Python: {
    project: 'whisper-transcriber',
    example: 'Python command-line tool that transcribes interviews in chunks.',
  },
  Laravel: {
    project: 'PorSca POS',
    example: 'Laravel REST API with Sanctum for checkout.',
  },
  'React Native': {
    project: 'CaneGuard',
    example: 'Mobile app that checks sugarcane offline.',
  },
  Expo: {
    project: 'CaneGuard',
    example: 'Expo runtime for the React Native app.',
  },
  JavaFX: {
    project: 'Enrollment Management System',
    example: 'Enrollment and scheduling screens.',
  },
  Bootstrap: {
    project: 'LumbanganSystem',
    example: 'Bootstrap for resident request screens.',
  },
  'TensorFlow Lite': {
    project: 'CaneGuard',
    example: 'Offline MobileNetV2 model for disease checks.',
  },
  'Google OR-Tools': {
    project: 'Enrollment Management System',
    example:
      'Subject scheduling around time, room, faculty and section limits.',
  },
  MySQL: {
    project: 'Pig-Sikap',
    example: 'Sales and shared expenses stored per production cycle.',
  },
  PDO: {
    project: 'LumbanganSystem',
    example: 'PDO access for reading and writing resident records.',
  },
  'GitHub Actions (CI/CD)': {
    project: 'PorSca POS',
    example: 'API tests run with Newman via GitHub Actions.',
  },
  Sentry: {
    project: 'CaneGuard',
    example: 'Crash reports from the mobile app.',
  },
  'AWS Lightsail': {
    project: 'PorSca POS',
    example: 'Staging server for the checkout API.',
  },
  'REST APIs': {
    project: 'PorSca POS',
    example: 'Laravel REST API for the team’s point-of-sale app.',
  },
  'MVC architecture': {
    project: 'LumbanganSystem',
    example: 'PHP MVC structure for the barangay system.',
  },
  'Role-based access control': {
    project: 'CaneGuard',
    example: 'Role-based report access for staff.',
  },
  'Offline data synchronization': {
    project: 'CaneGuard',
    example: 'Offline scan sync to the dashboard when service returns.',
  },
  'Payment gateway integration': {
    project: 'PorSca POS',
    example: 'PayMongo QR Ph with retry protection against double charges.',
  },
  Vue: {
    project: 'Pig-Sikap',
    example: 'Vue and Laravel farm screens.',
  },
  React: {
    project: 'Dirty2Data',
    example: 'Inertia and React screens for cleaning and charting CSV files.',
  },
};
