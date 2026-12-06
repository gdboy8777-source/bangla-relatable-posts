// Regenerate the 2160×2700 PNGs using the exact artwork and embedded fonts in index.html.
// From the parent amagolpo/ folder, run npm ci and npx playwright install chromium; then run node gram-bangla/render-posts.mjs
// Optionally set ONLY_IDS=101,102 to render just a few files.
import { chromium } from 'playwright';
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const marker = 'um.createRoot(document.getElementById("root")).render(u.jsx(ot.StrictMode,{children:u.jsx(tx,{})}));';
const hook = `window.__loadPosts = posts => sl.push(...posts); window.__renderPost = async id => {
  await document.fonts.ready;
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;left:-2000px;top:0;width:1080px;height:1350px';
  document.body.appendChild(host);
  const root = um.createRoot(host);
  try {
    const post = sl.find(p => p.id === id);
    if (!post) throw new Error('Unknown post: ' + id);
    root.render(u.jsx(Md, { post, detail:'full' }));
    await new Promise(r => setTimeout(r, 150));
    const svg = host.querySelector('svg');
    if (!svg) throw new Error('SVG not rendered');
    const blob = await Fm(svg);
    return await new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } finally { root.unmount(); host.remove(); }
};`;
const html = await readFile(path.join(dir, '..', 'index.html'), 'utf8');
if (html.split(marker).length !== 2) throw new Error('Cannot locate renderer in backed-up site');
const temp = await mkdtemp(path.join(tmpdir(), 'amagolpo-'));
let browser;
try {
  const pagePath = path.join(temp, 'render.html');
  await writeFile(pagePath, html.replace(marker, marker + hook));
  await mkdir(path.join(dir, 'posts'), { recursive: true });
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.goto(pathToFileURL(pagePath).href);
  await page.waitForFunction(() => typeof window.__renderPost === 'function');
  const posts = JSON.parse(await readFile(path.join(dir, 'posts.json'), 'utf8'));
  await page.evaluate(posts => window.__loadPosts(posts), posts);
  const ids = process.env.ONLY_IDS ? process.env.ONLY_IDS.split(',').map(Number) : posts.map(post => post.id);
  if (ids.some(id => !posts.some(post => post.id === id))) throw new Error('Unknown post ID');
  for (const id of ids) {
    const data = await page.evaluate(id => window.__renderPost(id), id);
    const target = path.join(dir, 'posts', `amagolpo-${String(id).padStart(3, '0')}.png`);
    await writeFile(target, Buffer.from(data.split(',')[1], 'base64'));
    console.log('Rendered', target);
  }
} finally {
  if (browser) await browser.close();
  await rm(temp, { recursive: true, force: true });
}
