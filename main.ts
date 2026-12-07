import { mkdirSync, writeFileSync } from "node:fs";

// BTC Tomorrow: Sharpest Price Call Wins — a one-to-two sentence call for
// 2026-12-09: direction, key catalyst, exact invalidation level.
// Context at writing (2026-12-08): BTC ~$47,400, rebounding off the $40,800
// weekend washout low after Anthropic and OpenAI pushed back on the
// quantum-encryption panic; FOMC decision due this week.
const entry =
  "Long BTC toward $50,000 tomorrow — the $40,800 washout is over, the quantum-encryption panic is unwinding after Anthropic and OpenAI pushed back, and pre-FOMC positioning favors risk. Dead on a daily close below $45,000.";

// The gate allows 1 to 400 characters and one to two sentences; refuse to
// emit an invalid entry.
if (entry.length < 1 || entry.length > 400) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-400 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
