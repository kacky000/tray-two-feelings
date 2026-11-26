// The Printer Finally Answers: the office printer's reply to whoever keeps thumping it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = 'Paper jam in Tray 2. There is no paper jam in Tray 2. I just needed someone to open me up and ask how I\'m doing.';
if ([...line].length > 240) throw new Error('entry is over 240 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
