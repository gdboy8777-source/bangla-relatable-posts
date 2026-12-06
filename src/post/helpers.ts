import type { DecoItem, DecoName, PersonItem, PropItem, PropName, Item, Mood, Who, Pose, Held } from './types';

type PO = Partial<Omit<PersonItem, 'k' | 'x' | 'who' | 'mood'>>;
export const p = (x: number, who: Who, mood: Mood, o: PO = {}): PersonItem => ({ k: 'person', x, who, mood, ...o });
export const o = (n: PropName, x: number, e: Partial<Omit<PropItem, 'k' | 'n' | 'x'>> = {}): PropItem => ({
  k: 'prop',
  n,
  x,
  ...e,
});
export const d = (n: DecoName, x: number, y: number, e: Partial<Omit<DecoItem, 'k' | 'n' | 'x' | 'y'>> = {}): DecoItem => ({
  k: 'deco',
  n,
  x,
  y,
  ...e,
});
export type { Item, Pose, Held };

// outfit colours (matches the flat palette of the reference posts)
export const C = {
  red: '#E0474C',
  purple: '#7B5EA7',
  blue: '#3E6FB0',
  mint: '#6BC4A6',
  orange: '#F0A04B',
  pink: '#E58BA6',
  yellow: '#F3C94B',
  teal: '#2F9C95',
  white: '#F6F1EA',
  maroon: '#A63D4F',
};
