---
title: CaneGuard
order: 20
year: '2026–present'
role: Capstone · Full-stack developer
stack: [React Native, Expo, TensorFlow Lite, Laravel]
githubUrl: https://github.com/niks0501/caneguard-mobile
relatedUrl: https://github.com/niks0501/caneguard-web
relatedLabel: Web dashboard
summary: Offline sugarcane disease detection and reporting for municipal staff.
question: How can a field report reach staff after an offline scan?
decision: I built a React Native and Expo app that runs MobileNetV2 offline with TensorFlow Lite and uses Sentry for crash reports. When service returns, reports sync to the Laravel and MySQL dashboard I built for Sugar Regulatory Administration staff. Staff access reports by role. My résumé reports 92.55% mean validation accuracy and 0.918 macro F1 in five-fold cross-validation of the four-class baseline, not field performance.
gallery:
  - src: /images/projects/caneguard/dashboard.webp
    shortLabel: Dashboard
    caption: 'CaneGuard dashboard excerpt with submitted reports, field validation and the next review action.'
  - src: /images/projects/caneguard/checks.webp
    shortLabel: Checks
    caption: 'CaneGuard mobile excerpt with image quality and checklist warnings for a low-confidence scan.'
  - src: /images/projects/caneguard/report.webp
    shortLabel: Report
    caption: 'CaneGuard mobile excerpt with options to report to the office or save a scan on the phone.'
---
