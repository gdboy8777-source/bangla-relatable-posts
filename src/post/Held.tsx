import React from 'react';
import type { Held } from './types';

const N = '#1B2A41';

export const HeldProp: React.FC<{ name: Held; color?: string }> = ({ name, color }) => {
  const st = { stroke: N, strokeWidth: 4.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  switch (name) {
    case 'phone':
      return (
        <g>
          <rect x={-16} y={-44} width={32} height={54} rx={7} fill={color ?? '#3B5BA9'} {...st} />
          <rect x={-10} y={-36} width={20} height={34} rx={3} fill="#EAF1FF" />
          <circle cx={0} cy={-19} r={6} fill="#F4B1A8" />
        </g>
      );
    case 'cup':
      return (
        <g>
          <path d="M-9 -40 q-8 -10 0 -18 M5 -40 q-8 -10 0 -18" fill="none" stroke="#9AA7B8" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M-17 -28 H17 L12 8 H-12 Z" fill={color ?? '#D9803F'} {...st} />
          <path d="M17 -20 q14 2 8 14 q-3 5 -9 4" fill="none" {...st} />
        </g>
      );
    case 'pin':
      return (
        <g transform="rotate(-24)">
          <rect x={-7} y={-72} width={14} height={78} rx={7} fill="#E9B872" {...st} />
          <rect x={-10} y={-92} width={20} height={20} rx={8} fill="#C98B45" {...st} />
          <rect x={-10} y={4} width={20} height={20} rx={8} fill="#C98B45" {...st} />
        </g>
      );
    case 'lens':
      return (
        <g>
          <line x1={0} y1={0} x2={10} y2={-22} {...st} strokeWidth={9} />
          <circle cx={18} cy={-46} r={28} fill="rgba(190,225,255,.7)" {...st} strokeWidth={6} />
          <circle cx={18} cy={-46} r={11} fill="#fff" stroke={N} strokeWidth={3} />
          <circle cx={19} cy={-45} r={5} fill={N} />
        </g>
      );
    case 'mail':
      return (
        <g transform="rotate(-8)">
          <rect x={-30} y={-42} width={60} height={42} rx={4} fill="#FFF8EA" {...st} />
          <path d="M-30 -42 L0 -18 L30 -42" fill="none" {...st} />
          <circle cx={0} cy={-18} r={5} fill="#E0474C" />
        </g>
      );
    case 'bag':
      return (
        <g>
          <path d="M-14 -38 q0 -16 14 -16 q14 0 14 16" fill="none" {...st} />
          <path d="M-26 -38 H26 L22 14 H-22 Z" fill={color ?? '#E58BA6'} {...st} />
          <circle cx={0} cy={-18} r={6} fill="#fff" opacity={0.7} />
        </g>
      );
    case 'bags':
      return (
        <g>
          <g transform="translate(-20 0) rotate(-8)">
            <path d="M-12 -34 q0 -14 12 -14 q12 0 12 14" fill="none" {...st} />
            <path d="M-24 -34 H24 L20 14 H-20 Z" fill="#E58BA6" {...st} />
          </g>
          <g transform="translate(24 -8) rotate(8)">
            <path d="M-12 -34 q0 -14 12 -14 q12 0 12 14" fill="none" {...st} />
            <path d="M-24 -34 H24 L20 14 H-20 Z" fill="#F3C94B" {...st} />
          </g>
        </g>
      );
    case 'umbrella':
      return (
        <g transform="rotate(-20)">
          <line x1={0} y1={14} x2={0} y2={-150} {...st} />
          <path d="M0 14 q-2 10 -12 8" fill="none" {...st} />
          <g transform="translate(0 -50)">
            <path d="M-100 -110 Q-90 -190 0 -192 Q90 -190 100 -110 Q80 -126 50 -110 Q25 -126 0 -110 Q-25 -126 -50 -110 Q-80 -126 -100 -110 Z" fill={color ?? '#E0474C'} {...st} />
            <path d="M0 -192 L0 -110" fill="none" stroke={N} strokeWidth={3} />
          </g>
        </g>
      );
    case 'book':
      return (
        <g transform="rotate(-6)">
          <rect x={-24} y={-58} width={48} height={64} rx={5} fill={color ?? '#3E6FB0'} {...st} />
          <rect x={-18} y={-50} width={8} height={48} fill="#fff" opacity={0.5} />
          <line x1={-2} y1={-36} x2={16} y2={-36} stroke="#fff" strokeWidth={4} />
          <line x1={-2} y1={-24} x2={12} y2={-24} stroke="#fff" strokeWidth={4} />
        </g>
      );
    case 'flower':
      return (
        <g>
          <line x1={0} y1={10} x2={0} y2={-52} stroke="#2F9C6B" strokeWidth={6} strokeLinecap="round" />
          <path d="M0 -20 q18 -6 20 -22 q-18 2 -20 22Z" fill="#4DBB85" stroke={N} strokeWidth={3} />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-76} rx={10} ry={16} fill={color ?? '#F58FA8'} stroke={N} strokeWidth={3.5} transform={`rotate(${a} 0 -62)`} />
          ))}
          <circle cx={0} cy={-62} r={9} fill="#F3C94B" stroke={N} strokeWidth={3.5} />
        </g>
      );
    case 'mirror':
      return (
        <g>
          <line x1={0} y1={8} x2={0} y2={-24} {...st} strokeWidth={9} />
          <circle cx={0} cy={-50} r={28} fill="#E7F3FF" {...st} />
          <path d="M-14 -58 q6 -12 18 -10" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    case 'plate':
      return (
        <g>
          <path d="M-26 -18 q4 -26 26 -26 q22 0 26 26 Z" fill={color ?? '#F3C94B'} stroke={N} strokeWidth={4} />
          <circle cx={-8} cy={-36} r={4} fill="#E0474C" />
          <circle cx={10} cy={-30} r={4} fill="#2F9C6B" />
          <ellipse cx={0} cy={-14} rx={42} ry={10} fill="#fff" {...st} />
        </g>
      );
    case 'money':
      return (
        <g>
          {[-14, 0, 14].map((a) => (
            <g key={a} transform={`rotate(${a} 0 0)`}>
              <rect x={-14} y={-60} width={28} height={58} rx={4} fill="#7BC77E" {...st} strokeWidth={4} />
              <circle cx={0} cy={-31} r={8} fill="#D5F0D2" stroke={N} strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    case 'remote':
      return (
        <g transform="rotate(-10)">
          <rect x={-10} y={-56} width={20} height={64} rx={6} fill="#33415C" {...st} />
          <circle cx={0} cy={-44} r={4} fill="#E0474C" />
          <rect x={-5} y={-32} width={10} height={6} fill="#fff" opacity={0.7} />
          <rect x={-5} y={-22} width={10} height={6} fill="#fff" opacity={0.7} />
        </g>
      );
    case 'mic':
      return (
        <g>
          <line x1={0} y1={8} x2={0} y2={-34} {...st} strokeWidth={10} />
          <circle cx={0} cy={-48} r={16} fill="#6C7A93" {...st} />
        </g>
      );
    case 'camera':
      return (
        <g>
          <rect x={-32} y={-48} width={64} height={46} rx={9} fill="#3A4660" {...st} />
          <rect x={-18} y={-58} width={20} height={12} rx={3} fill="#3A4660" {...st} />
          <circle cx={0} cy={-26} r={15} fill="#BFD8F5" {...st} />
          <circle cx={0} cy={-26} r={6} fill={N} />
        </g>
      );
    case 'lipstick':
      return (
        <g>
          <rect x={-9} y={-30} width={18} height={34} rx={3} fill="#C49A3A" {...st} />
          <rect x={-8} y={-52} width={16} height={22} rx={3} fill="#E0474C" {...st} />
        </g>
      );
    case 'fan':
      return (
        <g>
          <line x1={0} y1={8} x2={0} y2={-36} {...st} strokeWidth={8} />
          <ellipse cx={0} cy={-68} rx={34} ry={34} fill={color ?? '#F3C94B'} {...st} />
          <path d="M-24 -68 H24 M0 -92 V-44" stroke={N} strokeWidth={3} />
        </g>
      );
    case 'ladle':
      return (
        <g transform="rotate(-18)">
          <line x1={0} y1={14} x2={0} y2={-70} {...st} strokeWidth={8} />
          <path d="M-18 -70 H18 q0 24 -18 24 q-18 0 -18 -24 Z" fill="#B9C2CF" {...st} />
        </g>
      );
    case 'pillow':
      return (
        <g>
          <rect x={-38} y={-52} width={76} height={50} rx={16} fill={color ?? '#F2A8BF'} {...st} />
          <path d="M-24 -40 q12 10 24 0 q12 -10 24 0" fill="none" stroke="#fff" strokeWidth={4} opacity={0.7} />
        </g>
      );
    case 'heartSign':
      return (
        <g>
          <path d="M0 -4 C-48 -36 -30 -78 0 -56 C30 -78 48 -36 0 -4Z" fill="#E5484D" {...st} />
        </g>
      );
    case 'balloon':
      return (
        <g>
          <path d="M0 6 Q-10 -40 6 -90" fill="none" stroke="#6B7A90" strokeWidth={3} />
          <ellipse cx={8} cy={-130} rx={34} ry={42} fill={color ?? '#E0474C'} {...st} />
          <path d="M2 -88 l6 -8 l6 8Z" fill={color ?? '#E0474C'} {...st} strokeWidth={3} />
          <path d="M-8 -146 q4 -14 16 -16" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        </g>
      );
    default:
      return null;
  }
};
