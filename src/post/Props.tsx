import React from 'react';
import type { DecoItem, EmojiName, PropItem } from './types';

const N = '#1B2A41';
const st = { stroke: N, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

export const SceneProp: React.FC<PropItem> = ({ n, c }) => {
  switch (n) {
    case 'sofa': {
      const col = c ?? '#D989A3';
      return (
        <g>
          <rect x={-150} y={-130} width={300} height={110} rx={26} fill={col} {...st} />
          <rect x={-170} y={-80} width={46} height={82} rx={18} fill={col} {...st} />
          <rect x={124} y={-80} width={46} height={82} rx={18} fill={col} {...st} />
          <rect x={-130} y={-58} width={260} height={44} rx={14} fill="#F0B5C7" {...st} />
          <line x1={-130} y1={0} x2={-130} y2={-4} {...st} />
        </g>
      );
    }
    case 'bed':
      return (
        <g>
          <rect x={-180} y={-210} width={26} height={210} rx={8} fill="#E3A95C" {...st} />
          <rect x={-170} y={-100} width={360} height={46} rx={10} fill="#E3A95C" {...st} />
          <rect x={150} y={-130} width={22} height={130} rx={8} fill="#E3A95C" {...st} />
          <rect x={-154} y={-132} width={80} height={34} rx={14} fill="#fff" {...st} />
        </g>
      );
    case 'blanket':
      return (
        <g>
          <path d="M-90 -118 H170 V-50 H-90 Z" fill={c ?? '#E0474C'} {...st} />
          <path d="M-70 -100 H150 M-70 -78 H150" stroke="#F8D77A" strokeWidth={4} strokeDasharray="14 10" />
        </g>
      );
    case 'door':
      return (
        <g>
          <rect x={-100} y={-290} width={200} height={290} fill="#F3DCC0" />
          <rect x={-72} y={-278} width={144} height={278} rx={6} fill="#8A4F2B" {...st} />
          <rect x={-52} y={-250} width={104} height={100} rx={4} fill="#A56A3B" {...st} strokeWidth={4} />
          <rect x={-52} y={-130} width={104} height={110} rx={4} fill="#A56A3B" {...st} strokeWidth={4} />
          <circle cx={54} cy={-134} r={7} fill="#F3C94B" {...st} strokeWidth={4} />
        </g>
      );
    case 'table':
      return (
        <g>
          <rect x={-170} y={-120} width={340} height={22} rx={6} fill={c ?? '#E3A95C'} {...st} />
          <rect x={-150} y={-98} width={16} height={98} fill={c ?? '#E3A95C'} {...st} />
          <rect x={134} y={-98} width={16} height={98} fill={c ?? '#E3A95C'} {...st} />
        </g>
      );
    case 'stool':
      return (
        <g>
          <rect x={-50} y={-70} width={100} height={18} rx={6} fill="#E3A95C" {...st} />
          <line x1={-34} y1={-52} x2={-42} y2={0} {...st} />
          <line x1={34} y1={-52} x2={42} y2={0} {...st} />
        </g>
      );
    case 'clock':
      return (
        <g>
          <path d="M-30 -52 l-16 -14 M30 -52 l16 -14" {...st} />
          <circle cx={0} cy={-34} r={34} fill="#F3C94B" {...st} />
          <circle cx={0} cy={-34} r={24} fill="#fff" stroke={N} strokeWidth={3} />
          <path d="M0 -34 V-50 M0 -34 L12 -28" {...st} strokeWidth={4} />
          <path d="M-46 -34 q-8 8 0 18 M46 -34 q8 8 0 18" fill="none" stroke={N} strokeWidth={3} />
        </g>
      );
    case 'cake':
      return (
        <g>
          <rect x={-50} y={-44} width={100} height={44} rx={6} fill="#F5B8C8" {...st} />
          <rect x={-40} y={-76} width={80} height={32} rx={6} fill="#FFF3E0" {...st} />
          {[-22, -8, 6, 20].map((x) => (
            <g key={x}>
              <line x1={x} y1={-76} x2={x} y2={-96} stroke="#4A90D9" strokeWidth={5} strokeLinecap="round" />
              <circle cx={x} cy={-102} r={4} fill="#F58A2E" />
            </g>
          ))}
        </g>
      );
    case 'laptop':
      return (
        <g>
          <path d="M-56 0 H56 L48 -10 H-48 Z" fill="#9FB0C7" {...st} />
          <rect x={-46} y={-76} width={92} height={66} rx={6} fill="#33415C" {...st} />
          <rect x={-38} y={-68} width={76} height={50} rx={3} fill="#CFE3FF" />
          <circle cx={0} cy={-43} r={8} fill="#fff" opacity={0.7} />
        </g>
      );
    case 'ilish':
      return (
        <g>
          <path d="M-90 -40 Q-20 -110 70 -50 L112 -84 L104 -40 L112 4 L70 -30 Q-20 28 -90 -40 Z" fill="#CBD6E2" {...st} />
          <path d="M-30 -52 q0 20 10 36 M0 -56 q0 24 10 40 M30 -50 q0 20 8 30" fill="none" stroke={N} strokeWidth={3} />
          <circle cx={-62} cy={-44} r={6} fill="#fff" stroke={N} strokeWidth={3} />
          <circle cx={-61} cy={-44} r={2.5} fill={N} />
        </g>
      );
    case 'fridge':
      return (
        <g>
          <rect x={-60} y={-250} width={120} height={250} rx={12} fill="#DCE8F3" {...st} />
          <line x1={-60} y1={-160} x2={60} y2={-160} {...st} />
          <line x1={42} y1={-232} x2={42} y2={-184} {...st} strokeWidth={7} />
          <line x1={42} y1={-148} x2={42} y2={-110} {...st} strokeWidth={7} />
        </g>
      );
    case 'tv':
      return (
        <g>
          <rect x={-90} y={-130} width={180} height={116} rx={10} fill="#33415C" {...st} />
          <rect x={-78} y={-118} width={156} height={92} rx={4} fill="#BFD9F7" />
          <path d="M-20 -14 L-34 0 H34 L20 -14" fill="#33415C" {...st} />
          <circle cx={-10} cy={-80} r={14} fill="#F4B1A8" stroke={N} strokeWidth={3} />
          <path d="M-34 -30 q24 -34 48 0" fill="#E0474C" stroke={N} strokeWidth={3} />
        </g>
      );
    case 'window':
      return (
        <g>
          <rect x={-80} y={-280} width={160} height={200} rx={8} fill="#CDE6FA" {...st} />
          <line x1={0} y1={-280} x2={0} y2={-80} {...st} />
          <line x1={-80} y1={-180} x2={80} y2={-180} {...st} />
          {[-50, -20, 20, 50].map((x, i) => (
            <path key={i} d={`M${x} ${-250 + i * 16} l-6 16`} stroke="#4A90D9" strokeWidth={4} strokeLinecap="round" />
          ))}
        </g>
      );
    case 'plant':
      return (
        <g>
          <path d="M-34 -50 H34 L26 0 H-26 Z" fill="#D9803F" {...st} />
          <path d="M0 -50 Q-40 -90 -50 -130 Q-10 -110 0 -50 Z" fill="#4DBB85" {...st} strokeWidth={4} />
          <path d="M0 -50 Q40 -100 56 -140 Q10 -112 0 -50 Z" fill="#3AA672" {...st} strokeWidth={4} />
          <path d="M0 -50 Q-4 -110 4 -160 Q20 -100 0 -50 Z" fill="#5BCB93" {...st} strokeWidth={4} />
        </g>
      );
    case 'suitcase':
      return (
        <g>
          <path d="M-20 -110 v-16 h40 v16" fill="none" {...st} />
          <rect x={-52} y={-110} width={104} height={100} rx={14} fill={c ?? '#E58B3C'} {...st} />
          <line x1={-30} y1={-100} x2={-30} y2={-20} stroke={N} strokeWidth={4} />
          <line x1={30} y1={-100} x2={30} y2={-20} stroke={N} strokeWidth={4} />
          <circle cx={-34} cy={-4} r={6} fill={N} />
          <circle cx={34} cy={-4} r={6} fill={N} />
        </g>
      );
    case 'stove':
      return (
        <g>
          <rect x={-90} y={-100} width={180} height={100} rx={8} fill="#DCE8F3" {...st} />
          <path d="M-60 -100 V-118 H60 V-100" fill="#C7D3E0" {...st} />
          <path d="M-52 -118 q-4 -44 52 -44 q56 0 52 44 Z" fill="#9AA7B8" {...st} />
          <path d="M-22 -184 q-10 -14 0 -26 M10 -184 q-10 -14 0 -26" fill="none" stroke="#9AA7B8" strokeWidth={4} strokeLinecap="round" />
          <circle cx={-40} cy={-60} r={9} fill="#fff" {...st} strokeWidth={4} />
          <circle cx={40} cy={-60} r={9} fill="#fff" {...st} strokeWidth={4} />
        </g>
      );
    case 'almari':
      return (
        <g>
          <rect x={-90} y={-300} width={180} height={300} rx={10} fill="#B8794A" {...st} />
          <line x1={0} y1={-300} x2={0} y2={0} {...st} />
          <rect x={-78} y={-286} width={68} height={130} rx={4} fill="#CF9366" stroke={N} strokeWidth={3} />
          <rect x={10} y={-286} width={68} height={130} rx={4} fill="#CF9366" stroke={N} strokeWidth={3} />
          <circle cx={-12} cy={-150} r={5} fill="#F3C94B" />
          <circle cx={12} cy={-150} r={5} fill="#F3C94B" />
          <path d="M-72 -20 q20 -50 40 -10 q-6 -30 30 -36 q30 -10 70 40 Z" fill="#E0474C" opacity={0.9} stroke={N} strokeWidth={3} />
        </g>
      );
    case 'scale':
      return (
        <g>
          <rect x={-70} y={-24} width={140} height={24} rx={10} fill="#C7D3E0" {...st} />
          <rect x={-22} y={-18} width={44} height={12} rx={4} fill="#fff" stroke={N} strokeWidth={3} />
          <circle cx={0} cy={-12} r={2.5} fill="#E0474C" />
        </g>
      );
    case 'cups':
      return (
        <g>
          {[-70, -22, 26, 74].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i % 2 ? -4 : 0})`}>
              <path d="M-16 -30 H16 L12 0 H-12 Z" fill="#D9803F" {...st} strokeWidth={4} />
              <path d="M-8 -38 q-6 -8 0 -14" fill="none" stroke="#9AA7B8" strokeWidth={3.5} strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case 'bagsPile':
      return (
        <g>
          {[
            ['#E58BA6', -52, 0],
            ['#F3C94B', 8, 0],
            ['#6BC4A6', -20, -52],
            ['#7B5EA7', 52, 0],
          ].map(([col, x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <path d="M-12 -62 q0 -16 12 -16 q12 0 12 16" fill="none" {...st} strokeWidth={4} />
              <path d="M-26 -62 H26 L22 0 H-22 Z" fill={col as string} {...st} strokeWidth={4} />
            </g>
          ))}
        </g>
      );
    case 'booksPile':
      return (
        <g>
          <rect x={-50} y={-24} width={100} height={24} rx={4} fill="#3E6FB0" {...st} strokeWidth={4} />
          <rect x={-42} y={-48} width={88} height={24} rx={4} fill="#E0474C" {...st} strokeWidth={4} />
          <rect x={-46} y={-72} width={92} height={24} rx={4} fill="#F3C94B" {...st} strokeWidth={4} />
        </g>
      );
    case 'coins':
      return (
        <g>
          {[-40, 0, 40].map((x, i) => (
            <g key={x} transform={`translate(${x} ${-i % 2 * 10})`}>
              <circle cx={0} cy={-26} r={26} fill="#F3C94B" {...st} />
              <circle cx={0} cy={-26} r={15} fill="none" stroke={N} strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    case 'puchka':
      return (
        <g>
          <ellipse cx={0} cy={-8} rx={64} ry={14} fill="#fff" {...st} />
          {[-32, -8, 16, 38, -18, 8].map((x, i) => (
            <circle key={i} cx={x} cy={i > 3 ? -42 : -24} r={16} fill="#E9B058" {...st} strokeWidth={4} />
          ))}
        </g>
      );
    case 'bubbleBox':
      return null;
    default:
      return null;
  }
};

export const Deco: React.FC<DecoItem> = ({ n, t }) => {
  switch (n) {
    case 'plus':
      return <path d="M0 -10 V10 M-10 0 H10" stroke="#E0474C" strokeWidth={4} strokeLinecap="round" />;
    case 'sparkle':
      return <path d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#F3B13E" stroke={N} strokeWidth={3} strokeLinejoin="round" />;
    case 'star':
      return <path d="M0 -22 L6 -7 L22 -6 L10 5 L14 21 L0 12 L-14 21 L-10 5 L-22 -6 L-6 -7Z" fill="#F3C94B" stroke={N} strokeWidth={3} strokeLinejoin="round" />;
    case 'heart':
      return <path d="M0 18 C-30 -2 -18 -26 0 -12 C18 -26 30 -2 0 18Z" fill="#E5484D" stroke={N} strokeWidth={4} strokeLinejoin="round" />;
    case 'sweat':
      return <path d="M0 -20 Q14 0 0 12 Q-14 0 0 -20Z" fill="#8FD0F7" stroke={N} strokeWidth={3.5} />;
    case 'anger':
      return (
        <g stroke="#E0474C" strokeWidth={5} strokeLinecap="round" fill="none">
          <path d="M-14 -4 q10 0 10 -10 M14 -4 q-10 0 -10 -10 M-14 6 q10 0 10 10 M14 6 q-10 0 -10 10" />
        </g>
      );
    case 'zzz':
      return (
        <g fill="#2B3A67" fontFamily="Hind Siliguri, sans-serif" fontWeight={700}>
          <text x={0} y={0} fontSize={34}>Z</text>
          <text x={26} y={-30} fontSize={26}>Z</text>
          <text x={46} y={-56} fontSize={20}>z</text>
        </g>
      );
    case 'note':
      return (
        <g fill="#2B3A67" stroke="#2B3A67" strokeWidth={4} strokeLinecap="round">
          <path d="M-8 14 V-18 L12 -24 V8" fill="none" />
          <ellipse cx={-12} cy={15} rx={7} ry={5} />
          <ellipse cx={8} cy={9} rx={7} ry={5} />
        </g>
      );
    case 'rain':
      return (
        <g stroke="#4A90D9" strokeWidth={5} strokeLinecap="round">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${i * 36 - 72} ${(i % 2) * 18} l-8 22`} />
          ))}
        </g>
      );
    case 'exclaim':
      return <text x={0} y={0} fontSize={34} fontWeight={800} fill="#E0474C" fontFamily="Hind Siliguri, sans-serif">!!!</text>;
    case 'question':
      return <text x={0} y={0} fontSize={52} fontWeight={800} fill="#E0474C" fontFamily="Hind Siliguri, sans-serif">?</text>;
    case 'cloud':
      return <path d="M-50 20 q-30 0 -26 -26 q4 -22 28 -18 q8 -34 44 -26 q34 6 28 40 q34 4 24 30 Z" fill="#DCE8F3" stroke={N} strokeWidth={4} strokeLinejoin="round" />;
    case 'moon':
      return <path d="M10 -34 A34 34 0 1 0 34 14 A28 28 0 0 1 10 -34Z" fill="#F7D56B" stroke={N} strokeWidth={4} strokeLinejoin="round" />;
    case 'sun':
      return (
        <g stroke={N} strokeWidth={4} strokeLinecap="round">
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1={0} y1={-42} x2={0} y2={-56} transform={`rotate(${i * 45})`} />
          ))}
          <circle r={30} fill="#F7C948" />
        </g>
      );
    case 'bolt':
      return <path d="M6 -26 L-14 4 H0 L-6 28 L16 -6 H2 Z" fill="#F7C948" stroke={N} strokeWidth={3.5} strokeLinejoin="round" />;
    case 'bubble': {
      const text = t ?? '';
      const w = Math.max(70, text.length * 20 + 30);
      return (
        <g>
          <rect x={-w / 2} y={-26} width={w} height={44} rx={10} fill="#fff" stroke={N} strokeWidth={4} />
          <text x={0} y={7} textAnchor="middle" fontSize={26} fontWeight={700} fill="#E0474C" fontFamily="Hind Siliguri, sans-serif">
            {text}
          </text>
        </g>
      );
    }
    default:
      return null;
  }
};

export const EmojiSvg: React.FC<{ name: EmojiName; size: number }> = ({ name, size }) => {
  if (name === 'none') return null;
  const face = '#FFD84D';
  const o = '#E0A800';
  const eyes = (
    <>
      <ellipse cx={20} cy={25} rx={3} ry={4} fill="#5A3B00" />
      <ellipse cx={44} cy={25} rx={3} ry={4} fill="#5A3B00" />
    </>
  );
  let inner: React.ReactNode = null;
  switch (name) {
    case 'smile':
      inner = (
        <>
          {eyes}
          <path d="M18 40 Q32 50 46 40" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
        </>
      );
      break;
    case 'laugh':
      inner = (
        <>
          <path d="M14 26 Q20 18 26 26 M38 26 Q44 18 50 26" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M16 36 Q32 58 48 36 Z" fill="#7A2E1F" stroke="#5A3B00" strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M20 39 H44" stroke="#fff" strokeWidth={4} />
          <path d="M8 34 q-2 8 4 8 q4 -2 -4 -8Z" fill="#7FC4F0" />
          <path d="M56 34 q2 8 -4 8 q-4 -2 4 -8Z" fill="#7FC4F0" />
        </>
      );
      break;
    case 'wow':
      inner = (
        <>
          <circle cx={21} cy={25} r={5} fill="#fff" stroke="#5A3B00" strokeWidth={2.5} />
          <circle cx={43} cy={25} r={5} fill="#fff" stroke="#5A3B00" strokeWidth={2.5} />
          <circle cx={21} cy={26} r={2} fill="#5A3B00" />
          <circle cx={43} cy={26} r={2} fill="#5A3B00" />
          <ellipse cx={32} cy={44} rx={5} ry={7} fill="#7A2E1F" stroke="#5A3B00" strokeWidth={2.5} />
        </>
      );
      break;
    case 'cry':
      inner = (
        <>
          <path d="M14 27 Q20 20 26 27 M38 27 Q44 20 50 27" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M20 46 Q32 36 44 46" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M18 32 q-4 10 -2 18 M46 32 q4 10 2 18" stroke="#6FB8EE" strokeWidth={4} fill="none" strokeLinecap="round" />
        </>
      );
      break;
    case 'sad':
      inner = (
        <>
          {eyes}
          <path d="M20 46 Q32 36 44 46" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
        </>
      );
      break;
    case 'wink':
      inner = (
        <>
          <ellipse cx={20} cy={25} rx={3} ry={4} fill="#5A3B00" />
          <path d="M38 26 Q44 19 50 26" fill="none" stroke="#5A3B00" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M16 38 Q32 56 48 38 Z" fill="#fff" stroke="#5A3B00" strokeWidth={2.5} strokeLinejoin="round" />
        </>
      );
      break;
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" style={{ verticalAlign: '-0.12em', marginLeft: '0.18em' }}>
          <path d="M32 56 C4 36 10 10 32 22 C54 10 60 36 32 56Z" fill="#E5484D" stroke="#B02A33" strokeWidth={3} strokeLinejoin="round" />
          <path d="M16 22 q4 -8 12 -4" fill="none" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
        </svg>
      );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ verticalAlign: '-0.12em', marginLeft: '0.18em' }}>
      <circle cx={32} cy={32} r={29} fill={face} stroke={o} strokeWidth={3} />
      {inner}
    </svg>
  );
};
