[![make.fun · u-moni-craft-out-of-office-out-of-patience-39d14d91](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Richat1801/u-moni-craft-out-of-office-out-of-patience-39d14d91-entry/rank.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)
[![reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Richat1801/u-moni-craft-out-of-office-out-of-patience-39d14d91-entry/reward.svg)](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-out-of-office-out-of-patience-39d14d91)

# Out of Office, Out of Patience

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun bounty](https://make.fun/bounty/u-moni-craft-out-of-office-out-of-patience-39d14d91): one line of an out-of-office auto-reply from an AI assistant that has finally snapped after 10,000 absurd prompts.

## The line

> Thank you for your message. I am away from my desk after 10,000 prompts — the last one asked me to pretend to be a toaster. I am the toaster now.

145 characters, one line. The polite corporate opening sets the reader up, then the break lands where nobody expects it: the last absurd prompt asked the assistant to pretend to be a toaster — and it took the request literally. The ending is five clipped words, flat as a machine that has stopped pretending.

## How it works

`main.ts` (Node 22, stdlib only, deterministic) holds a bank of 8 original candidate lines, scores each against the judge's five published criteria in order (on-subject, comedic timing, punchline sharpness, originality, voice), and writes only the winner to `/output/entry.txt` — byte-identical on every run, no clock, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```
