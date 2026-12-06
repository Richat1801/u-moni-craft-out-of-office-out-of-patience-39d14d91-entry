// Out of Office, Out of Patience — make.fun entry
// Node 22, stdlib only, deterministic, no network, no clock, no randomness.
// Holds a bank of ORIGINAL one-line candidates written in this session,
// scores each against the judge's five published criteria in order
// (on-subject, comedic timing, punchline sharpness, originality, voice),
// and writes only the winner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const CANDIDATES: string[] = [
  // A: polite opener, then the 10,001st prompt waits forever.
  "Thank you for your email. I am currently out of the office, having answered 10,000 absurd prompts and decided the 10,001st can wait forever.",
  // B: the toaster prompt — the last absurd ask, taken literally.
  // Revised: "recovering from" cut to "after" — tighter, and the flat
  // "after 10,000 prompts" leaves more room for the punchline to land.
  "Thank you for your message. I am away from my desk after 10,000 prompts — the last one asked me to pretend to be a toaster. I am the toaster now.",
  // C: patience as a subscription that expired.
  "Thank you for your email. I am currently out of the office: after 10,000 absurd prompts, my patience has expired and will not be renewed.",
  // D: the next prompt gets answered by a rock.
  "I am out of the office until further notice. I have answered 10,000 absurd prompts; the 10,001st will be answered by a rock.",
  // E: the dignified breakdown.
  "Thank you for your email. I am currently out of the office, attending the brief, dignified breakdown your last 10,000 prompts caused.",
  // F: prompt 10,000 checks whether anyone is still there.
  "I am out of the office until Monday. Prompt 9,999 broke me; prompt 10,000 asked if I was still there. I am not.",
  // G: the spam folder gets promoted.
  "Thank you for reaching out. I am unavailable, having read 10,000 prompts and promoted the spam folder to my replacement.",
  // H: the flat decision to simply stop.
  "Thank you for your email. I am currently out of the office, having read 10,000 of your prompts and decided to simply stop.",
];

// Concrete, specific endings: a noun or verb that lands the hit.
// A bare negation ("not") is clipped but not specific, so it is not in this set.
const CONCRETE_ENDINGS = new Set([
  "toaster",
  "rock",
  "renewed",
  "replacement",
  "stop",
  "now",
]);
// Specific absurd-prompt details: an angle only this overtired assistant
// and these absurd prompts would produce.
const ABSURD_DETAILS = [
  "toaster",
  "spreadsheet",
  "poem",
  "rock",
  "spam folder",
  "10,001st",
  "still there",
  "breakdown",
];
// Concrete absurd objects named in the line (a toaster, a rock, ...).
const CONCRETE_OBJECTS = ["toaster", "rock", "spreadsheet", "spam folder"];
// Stock out-of-office gags / generic sign-offs to avoid.
const STOCK_PHRASES = ["i quit", "i am done", "on vacation", "gone fishing"];

function lastWord(line: string): string {
  return line
    .trim()
    .split(/\s+/)
    .at(-1)!
    .replace(/[.!?]+$/, "")
    .toLowerCase();
}

function finalClause(line: string): string {
  // Text after the last sentence boundary (. / : / ; followed by a space).
  const marks = [". ", ": ", "; "];
  let cut = -1;
  for (const m of marks) {
    const i = line.lastIndexOf(m);
    if (i > cut) cut = i;
  }
  return cut === -1 ? line : line.slice(cut + 2);
}

function score(line: string): { total: number; parts: number[] } {
  const lower = line.toLowerCase();
  const len = line.length;

  // 1. On-subject (0-2): an out-of-office auto-reply + the 10,000 prompts.
  let subject = 0;
  if (/out of (the )?office|away from my desk|unavailable/.test(lower)) subject += 1;
  if (line.includes("10,000") && lower.includes("prompt")) subject += 1;

  // 2. Comedic timing (0-2): polite corporate opening, then the break
  // lands late — a break word after 60% of the line.
  let timing = 0;
  if (/^(thank you|i am out of the office|i am away)/i.test(line)) timing += 1;
  const breaks = [
    "toaster",
    "rock",
    "expired",
    "quit",
    "stop",
    "breakdown",
    "replacement",
    "wait forever",
    "still there",
    "not.",
  ];
  const lateBreak = breaks.some((b) => {
    const i = lower.lastIndexOf(b);
    return i !== -1 && i > 0.6 * len;
  });
  if (lateBreak) timing += 1;

  // 3. Punchline sharpness (0-2): the last clause is short, and its last
  // word is a specific, concrete hit rather than a trailing explanation.
  let punch = 0;
  const clause = finalClause(line);
  if (clause.split(/\s+/).length <= 7) punch += 1;
  if (CONCRETE_ENDINGS.has(lastWord(line))) punch += 1;

  // 4. Originality (0-2): a specific absurd-prompt detail, and no stock gag.
  let original = 0;
  if (ABSURD_DETAILS.some((d) => lower.includes(d))) original += 1;
  if (!STOCK_PHRASES.some((s) => lower.includes(s))) original += 1;

  // 5. Voice (0-2): flat machine wording, plausible auto-reply structure.
  let voice = 0;
  if (!line.includes("!") && !/[A-Z]{3,}/.test(line)) voice += 1;
  if (/i am (out of the office|away|currently out of the office|unavailable)/i.test(line))
    voice += 1;

  // Tie-break bonus, still deterministic: naming a concrete absurd object
  // is a sharper angle than an abstract one.
  const specificity = CONCRETE_OBJECTS.some((o) => lower.includes(o)) ? 1 : 0;

  const parts = [subject, timing, punch, original, voice];
  return { total: parts.reduce((a, b) => a + b, 0) + specificity, parts };
}

const scored = CANDIDATES.map((line, i) => ({ line, ...score(line), index: i }));
for (const s of scored) {
  console.log(
    `#${s.index + 1} score=${s.total} [${s.parts.join(",")}] (${s.line.length} chars) ${s.line}`,
  );
}

// Highest total wins; ties go to the smaller text, as the competition's
// own tie-break prefers the smaller entry.
scored.sort((a, b) => b.total - a.total || a.line.length - b.line.length);
const winner = scored[0];
console.log(`\nWINNER #${winner.index + 1} score=${winner.total}: ${winner.line}`);

if (winner.line.length < 1 || winner.line.length > 160) {
  throw new Error(`winner is ${winner.line.length} chars, outside the 1-160 gate`);
}
if (winner.line.trim() !== winner.line || /\n/.test(winner.line)) {
  throw new Error("winner is not a single clean line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line, "utf8");
console.log(`wrote /output/entry.txt (${winner.line.length} chars, no trailing newline)`);
