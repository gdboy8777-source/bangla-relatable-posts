import { useEffect, useMemo, useState } from 'react';
import { posts } from './data/posts';
import { CATS, REPO_URL, WEEK_PLAN, caption, pngUrl } from './data/meta';
import { ScaledPost } from './components/ScaledPost';
import type { Cat } from './post/types';

const plain = (t: string) => t.replace(/\[(o|r|g|b):([^\]]+)\]/g, '$2');

export default function App() {
  const [tab, setTab] = useState<'gallery' | 'plan'>('gallery');
  const [cat, setCat] = useState<Cat | 'সব'>('সব');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const list = useMemo(
    () => posts.filter((p) => (cat === 'সব' || p.cat === cat) && (!q || plain(p.text).includes(q))),
    [cat, q],
  );
  const cur = open != null ? posts.find((p) => p.id === open) : undefined;
  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    posts.forEach((p) => (m[p.cat] = (m[p.cat] ?? 0) + 1));
    return m;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open == null) return;
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o && o < posts.length ? o + 1 : o));
      if (e.key === 'ArrowLeft') setOpen((o) => (o && o > 1 ? o - 1 : o));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF3E9] text-[#1B2A41]" style={{ fontFamily: "'Hind Siliguri', sans-serif" }}>
      <header className="sticky top-0 z-30 border-b border-[#1B2A41]/10 bg-[#FBF3E9]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3">
          <div className="mr-2">
            <h1 className="text-xl font-bold leading-tight sm:text-2xl">
              ১০০টা <span className="text-[#E8891A]">relatable</span> বাংলা পোস্ট
            </h1>
            <p className="text-xs text-[#1B2A41]/70 sm:text-sm">পশ্চিমবঙ্গ ও বাংলাদেশের মেয়েদের জন্য</p>
          </div>
          <nav className="flex gap-1 rounded-full bg-[#1B2A41]/5 p-1">
            {(
              [
                ['gallery', 'গ্যালারি'],
                ['plan', 'কনটেন্ট প্ল্যান'],
              ] as const
            ).map(([k, l]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === k ? 'bg-[#1B2A41] text-white' : 'text-[#1B2A41]/70 hover:text-[#1B2A41]'}`}
              >
                {l}
              </button>
            ))}
          </nav>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="ml-auto rounded-full border-2 border-[#1B2A41] px-4 py-1.5 text-sm font-bold hover:bg-[#1B2A41] hover:text-white"
          >
            GitHub repo ↗
          </a>
        </div>
      </header>

      {tab === 'gallery' ? (
        <main className="mx-auto max-w-7xl px-4 py-6">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {(['সব', ...CATS] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full border-2 px-3.5 py-1 text-sm font-semibold transition ${cat === c ? 'border-[#1B2A41] bg-[#1B2A41] text-white' : 'border-[#1B2A41]/20 hover:border-[#1B2A41]/60'}`}
              >
                {c} <span className="opacity-60">{c === 'সব' ? posts.length : counts[c]}</span>
              </button>
            ))}
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="খুঁজুন…"
              className="ml-auto w-full rounded-full border-2 border-[#1B2A41]/20 bg-white/70 px-4 py-1.5 text-sm outline-none focus:border-[#1B2A41] sm:w-56"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {list.map((p) => (
              <button
                key={p.id}
                onClick={() => setOpen(p.id)}
                className="group relative overflow-hidden rounded-xl border-2 border-[#1B2A41]/10 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-[#1B2A41]/40 hover:shadow-lg"
              >
                <ScaledPost post={p} />
                <span className="absolute left-2 top-2 rounded-full bg-[#1B2A41] px-2 py-0.5 text-[11px] font-bold text-white">#{p.id}</span>
              </button>
            ))}
          </div>
          {list.length === 0 && <p className="py-20 text-center text-[#1B2A41]/60">কিছু পাওয়া যায়নি</p>}
        </main>
      ) : (
        <main className="mx-auto max-w-4xl px-4 py-8">
          <h2 className="mb-1 text-2xl font-bold">১০০ পোস্টের প্ল্যান</h2>
          <p className="mb-6 text-[#1B2A41]/70">
            অডিয়েন্স: বেশিরভাগ মেয়ে (১৮–৪০), পশ্চিমবঙ্গ + বাংলাদেশ। ভাষা: সহজ চলিত বাংলা, যেটা দুই দেশেই বোঝা যায়।
          </p>

          <div className="mb-8 grid gap-3 sm:grid-cols-2">
            {[
              ['কেন কাজ করবে', 'সংসার, শাশুড়ি-বউ, মা-মেয়ে, বন্ধুত্ব, বিয়ের প্রশ্ন, ওজন-চুল-শাড়ি—সবই মেয়েদের প্রতিদিনের অভিজ্ঞতা। “এ তো আমারই কথা!” অনুভূতি = শেয়ার ও সেভ।'],
              ['ভাষা ও সংস্কৃতি', 'ইলিশ, খিচুড়ি, ফুচকা, পুজো, ঈদ, পহেলা বৈশাখ, ভাইফোঁটা—দুই বাংলারই চেনা জিনিস মেশানো হয়েছে।'],
              ['ইমোশন-মিক্স', '৪০% হাসি-মজা, ৩০% আবেগ/সম্পর্ক, ৩০% ভাবনা-জাগানো ও সেলফ-লাভ—যাতে পেজ শুধু কমেডিও না, শুধু জ্ঞানও না।'],
              ['ইন্টারঅ্যাকশন', 'প্রতি পোস্টের ক্যাপশনে আলাদা CTA: ট্যাগ করো, শেয়ার করো, কমেন্টে লেখো, সেভ করে রাখো।'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border-2 border-[#1B2A41]/10 bg-white/70 p-4">
                <h3 className="mb-1 font-bold text-[#E8891A]">{t}</h3>
                <p className="text-sm leading-relaxed">{d}</p>
              </div>
            ))}
          </div>

          <h3 className="mb-3 text-lg font-bold">সাপ্তাহিক থিম (প্রতিদিন ১টা = ১০০ দিন, বা ২টা = ৫০ দিন)</h3>
          <div className="mb-8 overflow-hidden rounded-2xl border-2 border-[#1B2A41]/10 bg-white/70">
            {WEEK_PLAN.map((w) => (
              <div key={w.day} className="flex flex-wrap items-center gap-3 border-b border-[#1B2A41]/10 px-4 py-3 last:border-0">
                <span className="w-20 font-bold">{w.day}</span>
                <button
                  onClick={() => {
                    setCat(w.theme as Cat);
                    setTab('gallery');
                  }}
                  className="rounded-full bg-[#1B2A41] px-3 py-0.5 text-sm font-semibold text-white"
                >
                  {w.theme}
                </button>
                <span className="text-sm text-[#1B2A41]/70">{w.why}</span>
              </div>
            ))}
          </div>

          <h3 className="mb-3 text-lg font-bold">পোস্টিং টিপস</h3>
          <ul className="list-disc space-y-2 pl-6 text-sm leading-relaxed">
            <li>সেরা সময়: রাত ৮:৩০–১০:৩০ (বাংলাদেশ) / ৮:০০–১০:০০ (ভারত)। দুপুর ১টার দিকে আরেকটা স্লট চেষ্টা করুন।</li>
            <li>প্রথম ৩০ মিনিটে কমেন্টের উত্তর দিন—রিচ অনেক বাড়ে।</li>
            <li>ক্যারোসেল বানাতে চাইলে কাছাকাছি থিমের ৩–৫টা পোস্ট একসঙ্গে দিন।</li>
            <li>সবচেয়ে বেশি এনগেজমেন্ট পাওয়া পোস্টের থিম ধরে পরের সপ্তাহে আরও দিন।</li>
            <li>প্রতিটা পোস্টের ক্যাপশন + হ্যাশট্যাগ রেডি: গ্যালারিতে পোস্ট খুলে “ক্যাপশন কপি” চাপুন।</li>
          </ul>
        </main>
      )}

      {cur && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#1B2A41]/70 p-3 backdrop-blur-sm" onClick={() => setOpen(null)}>
          <div
            className="relative flex max-h-full w-full max-w-4xl flex-col gap-4 overflow-auto rounded-2xl bg-[#FBF3E9] p-4 sm:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-full max-w-[420px] shrink-0 overflow-hidden rounded-xl border-2 border-[#1B2A41]/15 sm:mx-0">
              <ScaledPost post={cur} lazy={false} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded-full bg-[#1B2A41] px-2.5 py-0.5 text-xs font-bold text-white">#{cur.id}</span>
                <span className="rounded-full bg-[#E8891A]/15 px-2.5 py-0.5 text-xs font-bold text-[#B8650A]">{cur.cat}</span>
                <button onClick={() => setOpen(null)} className="ml-auto text-2xl leading-none text-[#1B2A41]/60 hover:text-[#1B2A41]" aria-label="বন্ধ করুন">
                  ×
                </button>
              </div>
              <h3 className="mb-1 text-sm font-bold">ক্যাপশন</h3>
              <pre className="mb-3 max-h-64 flex-1 overflow-auto whitespace-pre-wrap rounded-xl bg-white/80 p-3 text-sm leading-relaxed" style={{ fontFamily: 'inherit' }}>
                {caption(cur)}
              </pre>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => copy(caption(cur))} className="rounded-full bg-[#1B2A41] px-4 py-2 text-sm font-bold text-white hover:opacity-90">
                  {copied ? '✓ কপি হয়েছে' : 'ক্যাপশন কপি'}
                </button>
                <a
                  href={pngUrl(cur.id)}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="rounded-full border-2 border-[#1B2A41] px-4 py-2 text-sm font-bold hover:bg-[#1B2A41] hover:text-white"
                >
                  PNG (GitHub) ↗
                </a>
                <button onClick={() => setOpen(cur.id > 1 ? cur.id - 1 : cur.id)} className="rounded-full border-2 border-[#1B2A41]/20 px-3 py-2 text-sm font-bold">
                  ←
                </button>
                <button onClick={() => setOpen(cur.id < posts.length ? cur.id + 1 : cur.id)} className="rounded-full border-2 border-[#1B2A41]/20 px-3 py-2 text-sm font-bold">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="px-4 py-8 text-center text-xs text-[#1B2A41]/60">ভিজ্যুয়াল স্টাইল: ফ্ল্যাট কার্টুন + হাইলাইটেড বাংলা টেক্সট • রেন্ডার: GitHub Actions (২০ মেশিন)</footer>
    </div>
  );
}
