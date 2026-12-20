---
title: whisper-transcriber
order: 70
role: Open source · CLI
stack: [Python, Speaker diarization, Subtitles]
githubUrl: https://github.com/niks0501/whisper-transcriber
summary: A Python command-line tool for transcribing interviews in chunks and exporting subtitles.
question: Can I resume a long interview without starting over?
decision: I built an MIT-licensed Python CLI that splits interviews into chunks, retries failed work and resumes after interruptions. It separates speakers and exports subtitles. Automated tests run in CI. The captures show the real setup wizard and help output, without submitting audio.
gallery:
  - src: /images/projects/whisper-transcriber/wizard.webp
    shortLabel: Wizard
    caption: 'The CLI wizard shows profiles, languages and transcript styles.'
  - src: /images/projects/whisper-transcriber/help.webp
    shortLabel: Help
    caption: 'The CLI help excerpt shows the audio argument, wizard and model profile options.'
  - src: /images/projects/whisper-transcriber/exports.webp
    shortLabel: Exports
    caption: 'The wizard lists transcript styles and TXT, JSON, SRT and VTT export formats.'
---
