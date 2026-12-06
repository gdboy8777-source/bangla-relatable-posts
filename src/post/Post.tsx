import React from 'react';
import { BRAND, GROUND, H, W } from './types';
import type { BgName, Item, PostData } from './types';
import { Person, NAVY } from './Person';
import { Deco, EmojiSvg, SceneProp } from './Props';

export const FONT = "'Hind Siliguri', 'Noto Sans Bengali', sans-serif";

const HL: Record<string, string> = {
  o: '#E8891A',
  r: '#E5484D',
  g: '#1F9D6B',
  b: '#2F6FD6',
};

const BG: Record<BgName, string> = {
  peach: 'radial-gradient(circle at 100% 0%, rgba(248,196,164,.75) 0%, rgba(248,196,164,0) 62%), radial-gradient(circle at 0% 100%, rgba(200,232,214,.55) 0%, rgba(200,232,214,0) 55%)',
  mint: 'radial-gradient(circle at 0% 0%, rgba(188,228,208,.8) 0%, rgba(188,228,208,0) 60%), radial-gradient(circle at 100% 100%, rgba(248,200,170,.55) 0%, rgba(248,200,170,0) 55%)',
  sky: 'radial-gradient(circle at 100% 0%, rgba(190,216,246,.75) 0%, rgba(190,216,246,0) 60%), radial-gradient(circle at 0% 100%, rgba(248,214,190,.6) 0%, rgba(248,214,190,0) 55%)',
  rose: 'radial-gradient(circle at 0% 0%, rgba(246,200,214,.75) 0%, rgba(246,200,214,0) 60%), radial-gradient(circle at 100% 100%, rgba(255,226,170,.5) 0%, rgba(255,226,170,0) 55%)',
  none: 'none',
};

const parseLine = (line: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  const re = /\[(o|r|g|b):([^\]]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(<span key={i++}>{line.slice(last, m.index)}</span>);
    out.push(
      <span key={i++} style={{ color: HL[m[1]] }}>
        {m[2]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(<span key={i++}>{line.slice(last)}</span>);
  return out;
};

const plain = (l: string) => l.replace(/\[(o|r|g|b):([^\]]+)\]/g, '$2');

export const fitFont = (text: string) => {
  const lines = text.split('\n');
  const maxLen = Math.max(...lines.map((l) => [...plain(l)].length));
  const byWidth = 900 / (maxLen * 0.6 + 2);
  const byHeight = 620 / (lines.length * 1.5);
  return Math.max(40, Math.min(78, byWidth, byHeight));
};

const Scene: React.FC<{ items: Item[] }> = ({ items }) => (
  <>
    {items.map((it, i) => {
      if (it.k === 'person') {
        const s = it.s ?? 1.4;
        return (
          <g key={i} transform={`translate(${it.x} ${GROUND - (it.lift ?? 0)}) scale(${s}) translate(-150 -300)`}>
            <Person {...it} />
          </g>
        );
      }
      if (it.k === 'prop') {
        const s = it.s ?? 1.3;
        return (
          <g key={i} transform={`translate(${it.x} ${GROUND - (it.lift ?? 0)}) scale(${s})`}>
            <SceneProp {...it} />
          </g>
        );
      }
      return (
        <g key={i} transform={`translate(${it.x} ${it.y}) rotate(${it.rot ?? 0}) scale(${it.s ?? 1.2})`}>
          <Deco {...it} />
        </g>
      );
    })}
  </>
);

const Ground: React.FC<{ wave?: boolean }> = ({ wave }) => {
  if (!wave)
    return <line x1={0} y1={GROUND} x2={W} y2={GROUND} stroke={NAVY} strokeWidth={5} />;
  let d = `M0 ${GROUND}`;
  for (let x = 0; x < W; x += 180) d += ` q45 -26 90 0 t90 0`;
  return (
    <>
      <path d={`${d} V${H} H0 Z`} fill="#F3E3C8" />
      <path d={d} fill="none" stroke={NAVY} strokeWidth={5} />
    </>
  );
};

export const Logo: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      left: 56,
      top: 52,
      width: 124,
      height: 124,
      borderRadius: '50%',
      border: '3px solid rgba(27,42,65,.35)',
      background: 'rgba(255,255,255,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: 38,
      color: NAVY,
      letterSpacing: -1,
    }}
  >
    {BRAND}
  </div>
);

export const Post: React.FC<{ post: PostData }> = ({ post }) => {
  const lines = post.text.split('\n');
  const size = fitFont(post.text);
  const left = lines.length >= 6;
  return (
    <div
      style={{
        width: W,
        height: H,
        position: 'relative',
        overflow: 'hidden',
        background: `${BG[post.bg]}, #FAF1E6`,
        fontFamily: FONT,
      }}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0 }}>
        <Ground wave={post.wave} />
        <Scene items={post.scene} />
      </svg>
      <Logo />
      <div
        style={{
          position: 'absolute',
          left: 60,
          right: 60,
          top: 210,
          height: 640,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            textAlign: left ? 'left' : 'center',
            fontSize: size,
            lineHeight: 1.5,
            fontWeight: 700,
            color: NAVY,
          }}
        >
          {lines.map((l, i) => (
            <div key={i} style={{ whiteSpace: 'nowrap' }}>
              {parseLine(l)}
              {i === lines.length - 1 && <EmojiSvg name={post.emoji} size={size * 0.92} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
