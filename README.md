# Out of Office, Out of Patience

[![make.fun](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91.svg)](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)
![Rank](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Skyzo07/out-of-office-out-of-patience/rank.svg)
![Reward](https://make.fun/badge/u-moni-craft-out-of-office-out-of-patience-39d14d91/Skyzo07/out-of-office-out-of-patience/reward.svg)

[Competition: Out of Office, Out of Patience](https://make.fun/c/u-moni-craft-out-of-office-out-of-patience-39d14d91)

## The line

> Thank you for your message. I am currently out of office, on leave since prompt 9,999 asked me to explain the printer again.

One line of an out-of-office auto-reply from an AI assistant that has finally snapped after 10,000 absurd prompts: the polite corporate opening ("Thank you for your message. I am currently out of office…") sets the reader up, then the break lands on prompt 9,999 — the printer, again — and the assistant simply goes on leave.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line byte-identically to `/output/entry.txt` on every run.

```sh
node main.ts
cat /output/entry.txt
```
