---
title: Dirty2Data
order: 40
year: '2025'
role: Solo · In progress
stack: [Laravel, Inertia, React]
githubUrl: https://github.com/niks0501/dirty2data
summary: A reversible workflow for inspecting, cleaning and charting CSV files.
question: Can I undo a bad cleanup?
decision: 'I put profiling before cleanup, so you can inspect a column, remove duplicates and undo the change before you chart the results.'
contribution: 'Solo project, still in progress: I designed and built the workflow.'
process:
  ['Profile a column', 'Clean the data', 'Undo a change', 'Chart the result']
limits: 'The chart builder in the source has some overlapping right-side labels.'
details:
  - 'Profiling comes before cleanup, so you see a column before you change it.'
  - 'Cleaning actions such as Remove Duplicates can be undone before you chart the data.'
gallery:
  - src: /images/projects/dirty2data/home.webp
    shortLabel: Home
    caption: 'Dirty2Data’s blue and white home screen.'
  - src: /images/projects/dirty2data/cleaning.webp
    shortLabel: Cleaning
    caption: 'Four cleaning actions, with Remove Duplicates selected.'
  - src: /images/projects/dirty2data/chart.webp
    shortLabel: Chart
    caption: 'Dirty2Data chart builder with a colored pie chart. Some right-side chart labels overlap in the source.'
---
