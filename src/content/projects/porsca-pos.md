---
title: PorSca POS
order: 30
year: '2026'
role: API & payments
stack: [Laravel, MySQL, PayMongo]
githubUrl: https://github.com/niks0501/PorSca_POS_API
relatedUrl: https://github.com/alfredc-12/PorSca_POS
relatedLabel: Team app
summary: A point-of-sale checkout API with PayMongo QR Ph payments.
question: How can a cashier retry without charging twice?
decision: I built the Laravel REST API with Sanctum and MySQL 8. For PayMongo QR Ph payments, I used idempotency and concurrency checks to guard against duplicate charges. Our team’s mobile app supports barcodes, inventory and cashier and admin roles. I set up AWS Lightsail staging and GitHub Actions to run API tests with Newman. The screens show the team’s app.
gallery:
  - src: /images/projects/porsca-pos/cart.webp
    shortLabel: Cart
    caption: 'PorSca cart excerpt with a coffee item, total, cash and QR Ph choices.'
  - src: /images/projects/porsca-pos/checkout.webp
    shortLabel: Checkout
    caption: 'PorSca checkout excerpt with an order summary, cash entry and change calculation.'
  - src: /images/projects/porsca-pos/hold.webp
    shortLabel: Hold
    caption: 'PorSca’s park-sale confirmation, cropped to the dialog and its two choices.'
---
