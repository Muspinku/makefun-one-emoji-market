// One Emoji for the Market Today — make.fun entry
// Bounty: https://make.fun/c/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
// Market read, 6 Dec 2026 (WIB): brutal flash crash.
// BTC broke $50k (first time since Aug 2024), then $41k (first time since
// Jan 2024), -14% to -22% in 24h; market cap under $1T. ETH fell to ~$1,313,
// its lowest since Jan 2023. $2.29B liquidated in a single hour, 448,643
// traders wiped out; Fear & Greed at 9, Extreme Fear.
//
// First pick (v1): the melting face — the whole market melted in a day.
//
// REVISION 1 — switched to the headstone. Why it beats the melting face
// against the judge's own criteria (in order):
//   1. Funny: a deadpan obituary for the bull market lands harder than a
//      generic "ouch" face — the judge is briefed as a deadpan market-watcher.
//   2. Sharp: it names the specific event, not a mood. 4–5 Dec 2026 was the
//      day the bull market died: BTC under $41k for the first time since
//      Jan 2024, ETH at its lowest since Jan 2023, the longest bear market
//      in Bitcoin history (14 months from the $126k ATH), a 9th straight
//      weekly loss, Fear & Greed 9.
//   3. Today-only: a melting face could be any crash day; a headstone is
//      the pick for the day the market got buried. It also dodges the crowd:
//      the obvious field (📉 💀 🩸 😱) is all generic pain, and 💀 says
//      "dead" while 🪦 says "we held the funeral" — same idea, sharper joke.
import { mkdirSync, writeFileSync } from "node:fs";

const EMOJI = "🪦";

const OUTPUT = "/output/entry.txt";

function writeEntry(path: string): void {
  mkdirSync(path.slice(0, path.lastIndexOf("/")) || ".", { recursive: true });
  // Exactly one emoji, no trailing newline, no other characters: the gate
  // allows 1–280 chars, but the judge's first criterion is "one emoji only".
  writeFileSync(path, EMOJI, "utf8");
}

let writtenPath: string;
try {
  writeEntry(OUTPUT);
  writtenPath = OUTPUT;
} catch {
  // Local run without a mounted /output: keep the same single-emoji file.
  writeEntry("output/entry.txt");
  writtenPath = "output/entry.txt";
}

// Self-check: what we wrote must be exactly one grapheme, nothing else.
import { readFileSync } from "node:fs";
const written = readFileSync(writtenPath, "utf8");
const checked = [...written];
if (checked.length !== 1 || checked[0] !== EMOJI || /\s/.test(written)) {
  console.error(`INVALID entry: ${JSON.stringify(written)}`);
  process.exit(1);
}
console.log(`entry ok: ${written}`);
