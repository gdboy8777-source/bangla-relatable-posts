export type Who = 'bou' | 'girl' | 'man' | 'maa' | 'dida' | 'boy';
export type Mood =
  | 'smile'
  | 'happy'
  | 'sad'
  | 'angry'
  | 'shock'
  | 'sleepy'
  | 'smirk'
  | 'cry'
  | 'love'
  | 'meh'
  | 'wink';
export type Pose = 'down' | 'up' | 'wave' | 'front' | 'cheek' | 'out' | 'phone' | 'chin' | 'head';
export type Held =
  | 'phone'
  | 'cup'
  | 'pin'
  | 'lens'
  | 'mail'
  | 'bag'
  | 'umbrella'
  | 'book'
  | 'flower'
  | 'mirror'
  | 'plate'
  | 'money'
  | 'remote'
  | 'mic'
  | 'camera'
  | 'lipstick'
  | 'fan'
  | 'ladle'
  | 'pillow'
  | 'heartSign'
  | 'balloon'
  | 'bags';
export type PropName =
  | 'sofa'
  | 'bed'
  | 'blanket'
  | 'door'
  | 'table'
  | 'clock'
  | 'cake'
  | 'laptop'
  | 'ilish'
  | 'fridge'
  | 'tv'
  | 'window'
  | 'plant'
  | 'suitcase'
  | 'stove'
  | 'almari'
  | 'scale'
  | 'cups'
  | 'stool'
  | 'bagsPile'
  | 'booksPile'
  | 'coins'
  | 'puchka'
  | 'bubbleBox';
export type DecoName =
  | 'plus'
  | 'sparkle'
  | 'heart'
  | 'sweat'
  | 'anger'
  | 'zzz'
  | 'note'
  | 'rain'
  | 'exclaim'
  | 'question'
  | 'cloud'
  | 'star'
  | 'moon'
  | 'sun'
  | 'bubble'
  | 'bolt';
export type EmojiName = 'smile' | 'laugh' | 'heart' | 'wow' | 'cry' | 'wink' | 'sad' | 'none';
export type BgName = 'peach' | 'mint' | 'sky' | 'rose' | 'none';
export type Cat =
  | 'সংসার'
  | 'সম্পর্ক'
  | 'নিজের জন্য'
  | 'বন্ধু-আড্ডা'
  | 'উৎসব-মন'
  | 'ক্যারিয়ার'
  | 'হাসি-মজা';

export interface PersonItem {
  k: 'person';
  x: number;
  who: Who;
  mood: Mood;
  l?: Pose;
  r?: Pose;
  hl?: Held;
  hr?: Held;
  hlc?: string;
  hrc?: string;
  flip?: boolean;
  s?: number;
  lift?: number;
  c?: string;
}
export interface PropItem {
  k: 'prop';
  n: PropName;
  x: number;
  s?: number;
  lift?: number;
  c?: string;
}
export interface DecoItem {
  k: 'deco';
  n: DecoName;
  x: number;
  y: number;
  s?: number;
  rot?: number;
  t?: string;
}
export type Item = PersonItem | PropItem | DecoItem;

export interface PostData {
  id: number;
  cat: Cat;
  bg: BgName;
  emoji: EmojiName;
  wave?: boolean;
  text: string;
  scene: Item[];
}

export const W = 1080;
export const H = 1350;
export const GROUND = 1215;
export const BRAND = 'কসুর';
