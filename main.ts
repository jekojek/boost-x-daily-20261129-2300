// Boost X round 2300 entrypoint (Node 22, standard library only).
// It copies this entry's POSTS.json into the grader's output directory
// and exits 0. The posts themselves are the entry: three quote posts
// from @nindimus, each answering a different @makefunai pool post.
// Nothing this program writes is scored.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(botDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(src, 'utf8'));
if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}
for (const url of parsed.posts) {
  if (typeof url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
    console.error('POSTS.json holds an address that is not an X post:', url);
    process.exit(1);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, 'POSTS.json'));
