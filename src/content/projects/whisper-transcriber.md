---
title: whisper-transcriber
order: 70
role: Open source · CLI
stack: [Python, Speaker diarization, Subtitles]
githubUrl: https://github.com/niks0501/whisper-transcriber
summary: A Python command-line tool for transcribing interviews in chunks and exporting subtitles.
question: Can I resume a long interview without starting over?
decision: 'I built a command-line tool that splits an interview into chunks, retries failed work and resumes after an interruption.'
contribution: 'Open source: I built this MIT-licensed Python CLI.'
process:
  ['Split into chunks', 'Retry failed work', 'Resume', 'Export subtitles']
limits: 'The captures show the real setup wizard and help output. I did not submit audio, so they show no transcription results.'
details:
  - 'The tool separates speakers and exports TXT, JSON, SRT and VTT subtitles.'
  - 'Automated tests run in CI.'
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
