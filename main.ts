// Describe Your Cat in One Line — entry program.
//
// One invented, consistent cat persona is used across every candidate:
//   Miso — a ginger tabby with a notch torn from his left ear.
//   His crime: he steals exactly one sock per night and delivers it to my
//   pillow at 4:17 a.m. Each candidate below carries a DIFFERENT exact
//   detail of this same cat, so the ranking below is an honest specificity
//   ranking, not nine copies of the same line.
//
// Scoring mirrors the judge brief, in the brief's own order (most
// important first), as a lexicographic comparison — the first criterion
// on which two lines differ decides; ties break to the shorter text:
//   1. describes a cat's looks, behaviour, or crimes
//   2. specificity — one exact detail no other cat could wear
//   3. real observed behaviour, not stock cat clichés
//   4. humour from the truth of living with this particular cat
//   5. single-line form, fits 200 characters
// Each criterion is scored 0–5 by hand, with the reason recorded beside
// the score, so the ranking is auditable.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

type Scores = [number, number, number, number, number];

interface Candidate {
  text: string;
  scores: Scores;
  why: string;
}

// Every candidate is one line about the same cat, Miso. The detail that
// differs between candidates is the exact, unrepeatable fact each one
// leans on (noted in `why`).
const CANDIDATES: Candidate[] = [
  {
    text: "Miso, a ginger tabby with a notch torn from his left ear, drops one stolen sock on my pillow at 4:17 every morning and yowls until I admire it.",
    scores: [5, 4, 5, 4, 5],
    why: "Notch + 4:17 + sock-on-pillow is specific, but the yowl is a common cat trope.",
  },
  {
    text: "My ginger tabby Miso has a notch in his left ear and a criminal record: three houseplants, one rotisserie chicken, and the blue dish towel he still drags to his bed nightly.",
    scores: [5, 4, 4, 4, 5],
    why: "The itemised record is specific; 'criminal record' framing is a known joke shape.",
  },
  {
    text: "Miso sleeps in the bathroom sink, one paw draped over the tap, and screams at 4:17 a.m. because the sock he stole yesterday is no longer on my pillow.",
    scores: [5, 4, 5, 4, 5],
    why: "Sink + tap paw + 4:17 is observed behaviour, but the second half leans on the same sock detail as #1.",
  },
  {
    text: "The ginger cat with the torn left ear who lives on my porch has claimed my chair, my sock drawer, and the 4:17 a.m. slot on my alarm clock as his own.",
    scores: [5, 3, 4, 3, 5],
    why: "A list of claimed things; each item alone is generic, only the combination is his.",
  },
  {
    text: "Miso, notch-eared ginger thief, steals exactly one sock per night — always the left — and leaves it on my pillow at 4:17 a.m. like a receipt for services rendered.",
    scores: [5, 5, 5, 5, 5],
    why: "'Always the left' is the one detail no other cat could wear; the receipt gag grows out of the observed nightly ritual.",
  },
  {
    text: "My cat Miso, ginger, one ear notched from a fence fight in 2023, now runs a protection racket: one sock a night, or the 4:17 a.m. yowling begins.",
    scores: [5, 5, 4, 5, 5],
    why: "The dated 2023 fence fight is maximally specific, but 'protection racket' is a borrowed joke shape, not observed behaviour.",
  },
  {
    text: "Ginger tabby, torn left ear, answers to Miso and to no one: he knocked the basil off the sill on a Tuesday and has slept in the sink ever since, victorious.",
    scores: [5, 4, 4, 4, 5],
    why: "Basil-on-a-Tuesday is a good exact crime; the sink-sleeping kicker is a familiar cat cliché.",
  },
  {
    text: "Miso's left ear has a notch, his belly has a white lightning bolt, and his 4:17 a.m. sock delivery is the only mail I get that I didn't order.",
    scores: [5, 5, 4, 4, 5],
    why: "The lightning-bolt belly is a second unmistakable physical mark, but the mail joke is generic.",
  },
  {
    text: "Every morning at 4:17 my ginger cat Miso, notch in his left ear, presents the left sock he stole as tribute, then steals my chair while I go to make coffee.",
    scores: [5, 4, 4, 4, 5],
    why: "Tribute + chair theft is true to him, but 'steals my chair' is every cat's line.",
  },
];

function charCount(text: string): number {
  // Count Unicode code points, so an em dash or emoji counts as one char.
  return [...text].length;
}

function compareCandidates(a: Candidate, b: Candidate): number {
  for (let i = 0; i < a.scores.length; i++) {
    if (a.scores[i] !== b.scores[i]) return b.scores[i] - a.scores[i];
  }
  // Exact tie on every criterion: the shorter line wins.
  return charCount(a.text) - charCount(b.text);
}

function gate(text: string): void {
  if (!text || text.trim().length === 0) {
    throw new Error("gate failed: entry is empty or only whitespace");
  }
  const n = charCount(text);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`gate failed: entry is ${n} characters, must be 1–${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry is not a single line");
  }
}

function main(): void {
  // Fail loudly on any candidate that breaks the cap, before ranking.
  for (const c of CANDIDATES) {
    const n = charCount(c.text);
    if (n > MAX_CHARS) {
      throw new Error(`candidate over cap (${n} chars): ${c.text}`);
    }
    if (c.text.includes("\n") || c.text.includes("\r")) {
      throw new Error(`candidate is not one line: ${c.text}`);
    }
  }

  const ranked = [...CANDIDATES].sort(compareCandidates);

  console.log("Ranking (criteria in judge order: looks/behaviour, specificity, real behaviour, humour, form):");
  ranked.forEach((c, i) => {
    console.log(
      `${i + 1}. [${c.scores.join(",")}] ${charCount(c.text)} chars — ${c.text}\n   why: ${c.why}`,
    );
  });

  const winner = ranked[0];
  const winnerChars = charCount(winner.text);
  gate(winner.text);

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output/entry.txt";
  const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file is exactly the line.
  writeFileSync(outPath, winner.text, "utf8");

  // Read back and verify byte-for-byte against the gate.
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== winner.text) {
    throw new Error("gate failed: entry.txt read back differs from the winner");
  }
  gate(roundTrip);
  if (roundTrip.endsWith("\n")) {
    throw new Error("gate failed: entry.txt has a trailing newline");
  }

  console.log(`\nWinner (${winnerChars} chars): ${winner.text}`);
  console.log(`Wrote ${outPath} — gate passed, no trailing newline.`);
}

main();
