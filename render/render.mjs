// Usage: node render.mjs <shardIndex> <shardCount> [outDir]
// Each GitHub Actions machine renders its own share of the 100 posts.
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const here = path.dirname(fileURLToPath(import.meta.url));
const shard = Number(process.argv[2] ?? 0);
const shards = Number(process.argv[3] ?? 1);
const outDir = path.resolve(process.argv[4] ?? path.join(here, 'out'));
const total = Number(process.env.TOTAL_POSTS ?? 100);
const only = process.env.ONLY_IDS ? process.env.ONLY_IDS.split(',').map(Number) : null;

fs.mkdirSync(outDir, { recursive: true });

const ids = [];
for (let id = 1; id <= total; id++) if ((id - 1) % shards === shard) ids.push(id);
const todo = only ? ids.filter((i) => only.includes(i)) : ids;
console.log(`shard ${shard}/${shards} -> posts`, todo.join(', '));

const serveUrl = await bundle({
  entryPoint: path.join(here, 'entry.tsx'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {
      ...c.resolve,
      alias: {
        ...(c.resolve?.alias ?? {}),
        react: path.join(here, 'node_modules/react'),
        'react-dom': path.join(here, 'node_modules/react-dom'),
        remotion: path.join(here, 'node_modules/remotion'),
      },
    },
  }),
});

for (const id of todo) {
  const inputProps = { id };
  const composition = await selectComposition({ serveUrl, id: 'Post', inputProps });
  const output = path.join(outDir, `post-${String(id).padStart(3, '0')}.png`);
  await renderStill({
    composition,
    serveUrl,
    output,
    inputProps,
    imageFormat: 'png',
    timeoutInMilliseconds: 120000,
  });
  console.log('rendered', output);
}
