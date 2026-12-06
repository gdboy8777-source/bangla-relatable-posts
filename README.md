# বাংলা Relatable Posts — ১০০টা ইমেজ পোস্ট

পশ্চিমবঙ্গ ও বাংলাদেশের মেয়েদের জন্য ১০০টা relatable, funny ও thought-provoking পোস্ট।
প্রতিটা পোস্ট ১০৮০×১৩৫০ (4:5) PNG, SVG ক্যারেক্টার + Remotion দিয়ে রেন্ডার করা।

- `src/data/part1..4.ts` — ১০০টা পোস্টের টেক্সট ও সিন
- `src/post/` — ক্যারেক্টার, প্রপস, ইমোজি, লেআউট (একই কম্পোনেন্ট ওয়েব গ্যালারি ও Remotion দুটোতেই চলে)
- `render/` — Remotion রেন্ডার স্ক্রিপ্ট
- `.github/workflows/render.yml` — ২০টা parallel মেশিনে (প্রতিটায় ৫টা) রেন্ডার, শেষে `posts/` ফোল্ডারে commit
- `posts/` — রেডি PNG গুলো

## টেক্সটে রঙ
`[o:শব্দ]` কমলা, `[r:শব্দ]` লাল, `[g:শব্দ]` সবুজ, `[b:শব্দ]` নীল

## লোকালি রেন্ডার
```
cd render && npm ci
node render.mjs 0 1 out        # সব
ONLY_IDS=1,2,3 node render.mjs 0 1 out
```
