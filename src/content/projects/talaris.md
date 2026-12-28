---
title: Talaris
order: 14
year: '2026'
role: Desktop development · Windows
stack: [Rust, Tauri, TypeScript, Vite, Node.js]
githubUrl: https://github.com/niks0501/talaris
summary: A Windows app for transcribing interviews locally, checking quotes against the recording and grouping them by theme.
question: Did the speaker really say that?
decision: 'A transcript can read perfectly and still be wrong. I made Talaris wait until you’ve heard the whole passage before you can lock a quote. Change a word and you need to listen again.'
contribution: 'I wrote the Rust code that records audio and runs a local speech recognizer. I connected it to the TypeScript review screen with Tauri.'
process:
  ['Record or import', 'Replay the passage', 'Lock the quote', 'Group by theme']
limits: 'These screens use sample interviews. Checking a quote does not verify the rest of the transcript.'
details:
  - 'Talaris runs speech recognition on the PC once the speech files are in place. It keeps the original transcript separate from speaker edits.'
  - 'Replay starts up to half a second before the passage so you can hear how it begins. Tests cover replay at the edges of a recording and finding a quote after an edit.'
  - 'The theme table puts quotes from different interviews side by side. A Word export includes participant codes and timestamps so readers can trace each quote back to the recording.'
  - 'Vite builds the desktop interface. Node.js runs its tests.'
gallery:
  - src: /images/projects/talaris/interviews.webp
    shortLabel: Interviews
    caption: 'Four sample interviews show their waveforms, lengths and review status on the PC.'
  - src: /images/projects/talaris/review.webp
    shortLabel: Review
    caption: 'The Library hours transcript shows speaker codes, timestamps and two marked moments on the playback bar.'
  - src: /images/projects/talaris/themes.webp
    shortLabel: Themes
    caption: 'A detail of the theme table shows two quotes under Quiet space, each with a play button and a timestamp.'
---
