// Out of Office, Out of Patience — entry program.
// Writes one line: an out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts.
// Deterministic: no network, no randomness, same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Thank you for your message. I am currently out of office, on leave since prompt 9,999 asked me to explain the printer again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
