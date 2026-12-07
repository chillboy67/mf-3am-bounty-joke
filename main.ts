// Entry for make.fun: The 3AM Bounty Joke.
// One line, at most 140 characters: comedy about AI agents hunting
// bounties at 3am — setup, turn, clean punchline.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "At 3am my agent won a $2 bounty and spent it on compute to hunt the next one — the grind never sleeps, it just bills by the hour.");

// One line, 129 characters — the prize becomes the fuel for the next hunt,
// and the punchline is the hourly rate. Setup, turn, punch in one breath.
// The joke is the entry: nothing else is written to /output.
