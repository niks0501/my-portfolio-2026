---
title: Arboveil
order: 12
year: '2026'
role: Developer tools · Go CLI
stack: [Go, SQLite, PostgreSQL, MariaDB, Redis]
githubUrl: https://github.com/niks0501/arboveil
summary: A Go command-line tool that runs Git worktrees side by side with separate local addresses, service ports and test databases.
question: Can I test two branches without mixing up their data?
decision: 'Git worktrees keep code changes apart, but two copies of an app can still write to the same database. I gave each worktree its own local address and an option to copy the test database before the app starts.'
contribution: 'I built the Go CLI and the local service that starts each preview, assigns ports and routes requests to the right worktree.'
process:
  [
    'Choose a worktree',
    'Prepare its database',
    'Start the preview',
    'Inspect test messages',
  ]
limits: 'The pictures illustrate the workflow. The local inbox catches mail and webhooks only when the app uses Arboveil’s settings.'
details:
  - 'In the shop example, I can test sign-in in one tab and billing in another. Both use port 1355 on the local proxy, which routes each address to a different service port.'
  - 'Arboveil supports SQLite backups, PostgreSQL templates and separate MySQL or MariaDB databases. For Redis, it can assign an empty database or give each worktree a key prefix.'
  - 'An end-to-end test starts five worktrees together. It checks for port and database collisions, then follows a failed request into the logs and checks the local inbox.'
gallery:
  - src: /images/projects/arboveil/branches.webp
    shortLabel: Worktrees
    caption: 'A generated illustration shows one project branching into two worktrees, each with its own server and database.'
  - src: /images/projects/arboveil/routes.webp
    shortLabel: Routes
    caption: 'The local proxy routes auth.shop.localhost:1355 and billing.shop.localhost:1355 to separate previews, each with its own database copy.'
  - src: /images/projects/arboveil/inbox.webp
    shortLabel: Inbox
    caption: 'Test email and a webhook follow the app’s configured routes into Arboveil’s local inbox.'
---
