/**
 * Post-build fix for the static export's segment-prefetch files.
 *
 * `next build` (16.3.x, output: 'export') writes nested files such as
 *   out/services/__next.services/__PAGE__.txt
 * but the client router requests the flattened name
 *   /services/__next.services.__PAGE__.txt
 * so every <Link> prefetch 404s and navigation falls back to a slower path. This copies each
 * nested file to the flattened name the router asks for. Remove once Next exports them itself.
 */
import { copyFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = 'out';
if (!existsSync(OUT)) process.exit(0);

let copied = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === '_next') continue;
      walk(p);
      continue;
    }
    if (!name.endsWith('.txt')) continue;
    const parts = relative(OUT, p).split(sep);
    const i = parts.findIndex((x) => x.startsWith('__next.'));
    if (i < 0 || i === parts.length - 1) continue; // already flat (e.g. __next._tree.txt)
    const flat = join(OUT, ...parts.slice(0, i), parts.slice(i).join('.'));
    if (!existsSync(flat)) {
      copyFileSync(p, flat);
      copied++;
    }
  }
};
walk(OUT);
console.log(`segment prefetch: ${copied} flattened file(s) written`);
