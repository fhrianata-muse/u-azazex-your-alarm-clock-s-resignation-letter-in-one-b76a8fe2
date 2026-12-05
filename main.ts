// Your Alarm Clock's Resignation Letter, In One Line
// One line, 184 characters: an alarm clock's resignation letter to the owner
// who keeps hitting snooze. Writes it to /output/entry.txt, byte-identical
// every run. Chosen from 8 variants: the thumb-negotiation times (6:09/6:18/
// 6:27) are the concrete snooze pattern everyone recognises, and the rooster
// replacement is delivered in deadpan HR voice — the humour comes from how
// seriously the clock takes its job, not from a bolted-on punchline.
// Gate: 1–199 UTF-8 characters; this entry is 184.
import { mkdirSync, writeFileSync } from "node:fs";

const LETTER =
  "Effective Friday, I resign. I was hired to wake you, not to argue with your thumb at 6:09, 6:18 and 6:27. My replacement is a rooster. It has seniority, and it does not take sick days.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LETTER, "utf8");
