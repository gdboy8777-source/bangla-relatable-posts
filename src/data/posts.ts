import type { PostData } from '../post/types';
import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';
import { part4 } from './part4';

export const posts: PostData[] = [...part1, ...part2, ...part3, ...part4].sort((a, b) => a.id - b.id);
