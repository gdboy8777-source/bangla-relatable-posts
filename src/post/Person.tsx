import React from 'react';
import type { Held, Mood, PersonItem, Pose, Who } from './types';
import { HeldProp } from './Held';

export const NAVY = '#1B2A41';
const SKIN = '#F6C490';
const SW = 5;

const POSES: Record<Pose, [number, number]> = {
  down: [252, 290],
  up: [282, 82],
  wave: [276, 120],
  front: [208, 250],
  cheek: [196, 172],
  out: [318, 228],
  phone: [226, 188],
  chin: [172, 178],
  head: [206, 78],
};

interface Style {
  hair: 'bun' | 'long' | 'short' | 'topi' | 'whitebun' | 'bob';
  hairColor: string;
  outfit: 'saree' | 'kurti' | 'shirt' | 'tee' | 'whitesaree';
  sindoor?: boolean;
  bindi?: boolean;
  glasses?: boolean;
  mustache?: boolean;
  color: string;
  blush?: boolean;
}

const STYLES: Record<Who, Style> = {
  bou: { hair: 'bun', hairColor: NAVY, outfit: 'saree', sindoor: true, color: '#E0474C', blush: true },
  girl: { hair: 'long', hairColor: NAVY, outfit: 'kurti', bindi: true, color: '#7B5EA7', blush: true },
  man: { hair: 'short', hairColor: NAVY, outfit: 'shirt', color: '#3E6FB0' },
  boy: { hair: 'short', hairColor: NAVY, outfit: 'tee', color: '#6BC4A6' },
  maa: { hair: 'bun', hairColor: NAVY, outfit: 'saree', sindoor: true, color: '#2F9C95', blush: true },
  dida: { hair: 'whitebun', hairColor: '#E9E4DD', outfit: 'whitesaree', glasses: true, color: '#F6F1EA' },
};

const BackHair: React.FC<{ s: Style }> = ({ s }) => {
  const f = s.hairColor;
  if (s.hair === 'bun' || s.hair === 'whitebun')
    return <circle cx={150} cy={54} r={27} fill={f} stroke={NAVY} strokeWidth={SW} />;
  if (s.hair === 'long')
    return (
      <path
        d="M80 118 C64 200 74 246 98 256 L202 256 C226 246 236 200 220 118 Z"
        fill={f}
        stroke={NAVY}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
    );
  if (s.hair === 'bob')
    return (
      <path
        d="M78 120 C66 170 74 190 90 192 L210 192 C226 190 234 170 222 120 Z"
        fill={f}
        stroke={NAVY}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
    );
  return null;
};

const FrontHair: React.FC<{ s: Style }> = ({ s }) => {
  const f = s.hairColor;
  if (s.hair === 'topi')
    return null;
  if (s.hair === 'short')
    return (
      <path
        d="M86 118 C80 62 128 52 150 54 C180 52 222 66 214 118 C200 92 184 84 150 86 C120 84 100 94 86 118 Z"
        fill={f}
        stroke={NAVY}
        strokeWidth={SW}
        strokeLinejoin="round"
      />
    );
  return (
    <path
      d="M86 122 A64 64 0 0 1 214 122 C196 92 170 84 150 84 C130 84 104 92 86 122 Z"
      fill={f}
      stroke={NAVY}
      strokeWidth={SW}
      strokeLinejoin="round"
    />
  );
};

const Face: React.FC<{ mood: Mood; blush?: boolean }> = ({ mood, blush }) => {
  const eye = (cx: number, r = 6) => <circle cx={cx} cy={130} r={r} fill={NAVY} />;
  const arcEye = (cx: number, up = true) => (
    <path
      d={up ? `M${cx - 9} 132 Q${cx} 118 ${cx + 9} 132` : `M${cx - 9} 128 Q${cx} 140 ${cx + 9} 128`}
      fill="none"
      stroke={NAVY}
      strokeWidth={SW}
      strokeLinecap="round"
    />
  );
  const brow = (cx: number, a: number) => (
    <line
      x1={cx - 10}
      y1={112}
      x2={cx + 10}
      y2={112}
      stroke={NAVY}
      strokeWidth={SW}
      strokeLinecap="round"
      transform={`rotate(${a} ${cx} 112)`}
    />
  );
  const cheeks = (blush || mood === 'love' || mood === 'happy') && (
    <>
      <ellipse cx={108} cy={150} rx={11} ry={7} fill="#F28B8B" opacity={0.55} />
      <ellipse cx={192} cy={150} rx={11} ry={7} fill="#F28B8B" opacity={0.55} />
    </>
  );
  const mouth = (d: string, fill = 'none') => (
    <path d={d} fill={fill} stroke={NAVY} strokeWidth={SW} strokeLinecap="round" strokeLinejoin="round" />
  );
  switch (mood) {
    case 'happy':
      return (
        <g>
          {cheeks}
          {arcEye(125)}
          {arcEye(175)}
          {mouth('M128 146 Q150 184 172 146 Z', '#fff')}
        </g>
      );
    case 'sad':
      return (
        <g>
          {eye(125)}
          {eye(175)}
          {brow(122, -18)}
          {brow(178, 18)}
          {mouth('M134 164 Q150 148 166 164')}
          <path d="M202 96 Q212 112 202 120 Q192 112 202 96Z" fill="#7FC4F0" stroke={NAVY} strokeWidth={3} />
        </g>
      );
    case 'angry':
      return (
        <g>
          <ellipse cx={108} cy={150} rx={12} ry={8} fill="#F05A5A" opacity={0.6} />
          <ellipse cx={192} cy={150} rx={12} ry={8} fill="#F05A5A" opacity={0.6} />
          {eye(125, 5)}
          {eye(175, 5)}
          {brow(124, 22)}
          {brow(176, -22)}
          {mouth('M132 162 Q150 150 168 162')}
        </g>
      );
    case 'shock':
      return (
        <g>
          <circle cx={125} cy={130} r={13} fill="#fff" stroke={NAVY} strokeWidth={4} />
          <circle cx={175} cy={130} r={13} fill="#fff" stroke={NAVY} strokeWidth={4} />
          <circle cx={125} cy={131} r={5} fill={NAVY} />
          <circle cx={175} cy={131} r={5} fill={NAVY} />
          {brow(124, -8)}
          {brow(176, 8)}
          <ellipse cx={150} cy={165} rx={8} ry={11} fill="#7A2E3A" stroke={NAVY} strokeWidth={4} />
          <path d="M212 90 Q222 106 212 114 Q202 106 212 90Z" fill="#7FC4F0" stroke={NAVY} strokeWidth={3} />
        </g>
      );
    case 'sleepy':
      return (
        <g>
          {cheeks}
          {arcEye(125, false)}
          {arcEye(175, false)}
          {mouth('M140 156 Q150 164 160 156')}
        </g>
      );
    case 'smirk':
      return (
        <g>
          {eye(125)}
          {eye(175)}
          <line x1={112} y1={110} x2={138} y2={108} stroke={NAVY} strokeWidth={SW} strokeLinecap="round" />
          <line x1={163} y1={108} x2={188} y2={102} stroke={NAVY} strokeWidth={SW} strokeLinecap="round" />
          {mouth('M134 156 Q156 168 170 148')}
        </g>
      );
    case 'cry':
      return (
        <g>
          {arcEye(125, false)}
          {arcEye(175, false)}
          <path d="M118 138 Q112 160 118 176" fill="none" stroke="#6FB8EE" strokeWidth={9} strokeLinecap="round" />
          <path d="M182 138 Q188 160 182 176" fill="none" stroke="#6FB8EE" strokeWidth={9} strokeLinecap="round" />
          {mouth('M132 168 Q141 156 150 166 Q159 156 168 168')}
        </g>
      );
    case 'love':
      return (
        <g>
          {cheeks}
          {[125, 175].map((cx) => (
            <path
              key={cx}
              d={`M${cx} 140 C${cx - 18} 126 ${cx - 8} 114 ${cx} 124 C${cx + 8} 114 ${cx + 18} 126 ${cx} 140Z`}
              fill="#E5484D"
              stroke={NAVY}
              strokeWidth={3}
            />
          ))}
          {mouth('M134 150 Q150 170 166 150')}
        </g>
      );
    case 'meh':
      return (
        <g>
          <circle cx={125} cy={130} r={10} fill="#fff" stroke={NAVY} strokeWidth={4} />
          <circle cx={175} cy={130} r={10} fill="#fff" stroke={NAVY} strokeWidth={4} />
          <circle cx={125} cy={133} r={4} fill={NAVY} />
          <circle cx={175} cy={133} r={4} fill={NAVY} />
          <line x1={113} y1={124} x2={137} y2={124} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
          <line x1={163} y1={124} x2={187} y2={124} stroke={NAVY} strokeWidth={5} strokeLinecap="round" />
          {mouth('M138 158 L162 158')}
        </g>
      );
    case 'wink':
      return (
        <g>
          {cheeks}
          {eye(125)}
          {arcEye(175)}
          {mouth('M130 148 Q150 176 170 148 Z', '#fff')}
        </g>
      );
    default:
      return (
        <g>
          {cheeks}
          {eye(125)}
          {eye(175)}
          {mouth('M132 150 Q150 170 168 150')}
        </g>
      );
  }
};

const Torso: React.FC<{ s: Style; c: string }> = ({ s, c }) => {
  const dome = 'M38 300 C38 214 92 188 150 188 C208 188 262 214 262 300 Z';
  return (
    <g>
      <path d={dome} fill={c} stroke={NAVY} strokeWidth={SW} strokeLinejoin="round" />
      {s.outfit === 'saree' && (
        <>
          <path d="M60 232 Q150 292 258 244" fill="none" stroke="#F2B84B" strokeWidth={9} strokeLinecap="round" />
          <path d="M150 190 L182 232" stroke="#F2B84B" strokeWidth={0} />
        </>
      )}
      {s.outfit === 'whitesaree' && (
        <>
          <path d="M44 270 Q150 300 256 262" fill="none" stroke="#5E7FB5" strokeWidth={9} strokeLinecap="round" />
          <path d="M70 226 Q140 270 220 220" fill="none" stroke="#C9C2B8" strokeWidth={3} />
        </>
      )}
      {s.outfit === 'shirt' && (
        <path d="M122 190 L150 226 L178 190" fill="#fff" stroke={NAVY} strokeWidth={4} strokeLinejoin="round" />
      )}
      {s.outfit === 'kurti' && (
        <path d="M120 190 Q150 218 180 190" fill="none" stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
      )}
      {s.outfit === 'tee' && (
        <path d="M124 190 Q150 210 176 190" fill="none" stroke={NAVY} strokeWidth={4} strokeLinecap="round" />
      )}
    </g>
  );
};

const Arm: React.FC<{ side: 'l' | 'r'; pose: Pose; c: string; held?: Held; heldColor?: string }> = ({
  side,
  pose,
  c,
  held,
  heldColor,
}) => {
  const [rx, ry] = POSES[pose];
  const sx = 232;
  const sy = 236;
  const cx = (sx + rx) / 2 + 16;
  const cy = (sy + ry) / 2 + 22;
  const path = `M${sx} ${sy} Q${cx} ${cy} ${rx} ${ry}`;
  const mirror = side === 'l';
  return (
    <g transform={mirror ? 'translate(300 0) scale(-1 1)' : undefined}>
      <path d={path} fill="none" stroke={NAVY} strokeWidth={30} strokeLinecap="round" />
      <path d={path} fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" />
      {held && (
        <g transform={`translate(${rx} ${ry}) ${mirror ? 'scale(-1 1)' : ''}`}>
          <HeldProp name={held} color={heldColor} />
        </g>
      )}
      <circle cx={rx} cy={ry} r={14} fill={SKIN} stroke={NAVY} strokeWidth={4.5} />
    </g>
  );
};

export const Person: React.FC<PersonItem> = ({ who, mood, l, r, hl, hr, hlc, hrc, flip, c }) => {
  const s = STYLES[who];
  const col = c ?? s.color;
  const rPose = r ?? (hr ? 'front' : 'down');
  const lPose = l ?? (hl ? 'front' : 'down');
  return (
    <g transform={flip ? 'translate(300 0) scale(-1 1)' : undefined}>
      <BackHair s={s} />
      <Torso s={s} c={col} />
      <circle cx={150} cy={125} r={64} fill={SKIN} stroke={NAVY} strokeWidth={SW} />
      {s.hair === 'topi' && null}
      <FrontHair s={s} />
      {s.sindoor && <line x1={150} y1={84} x2={150} y2={100} stroke="#E0262C" strokeWidth={6} strokeLinecap="round" />}
      {s.bindi && <circle cx={150} cy={104} r={5} fill="#E0262C" />}
      <Face mood={mood} blush={s.blush} />
      {s.glasses && (
        <g fill="rgba(200,230,255,.35)" stroke={NAVY} strokeWidth={4}>
          <circle cx={125} cy={130} r={19} />
          <circle cx={175} cy={130} r={19} />
          <line x1={144} y1={130} x2={156} y2={130} />
        </g>
      )}
      <Arm side="l" pose={lPose} c={col} held={hl} heldColor={hlc} />
      <Arm side="r" pose={rPose} c={col} held={hr} heldColor={hrc} />
    </g>
  );
};
