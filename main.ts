// Entry: one-line recipe for the perfect grilled cheese, at most
// 200 characters, cookable exactly as written. Concrete on the
// bread (thick sourdough), the blend (Gruyere for pull, sharp
// cheddar for bite), the fat (butter outside), low-and-slow heat
// with a lid so the middle melts before the crust darkens, and
// the trick: a one-minute rest so the cheese pull sets.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const build = 'Butter two thick sourdough slices outside, fill with ' +
  'grated Gruyere, sharp cheddar and a whisper of mustard';
const cook = 'cook low 3 min a side under a lid';
const trick = 'rest 1 min so the pull sets';

const line = `${build}; ${cook}; ${trick}.`;

if (line.includes('\n')) throw new Error('must be one line');
if ([...line].length > 200) throw new Error('over the 200 character gate');
if ((line.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error('exactly one sentence');
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
