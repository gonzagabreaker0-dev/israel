import type {Scene} from '../Scenes';
import words from '../words/v9.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
export const BOX9 = ['kidney', 'controversial'];
export const KEYS9 = ['protein', 'lose', 'controversial', 'kidney', 'failure', 'careful', 'grams', 'pounds', 'women', 'palm', 'eggs', 'dairy', 'easy', 'issue', 'studies', '120', '30', 'weigh'];
export const scenes9: Scene[] = [
  {start: 8.9, end: 11.9, bg: 'grid', title: 'HEADS UP', kind: 'cards', items: [
    {label: 'KIDNEY FAILURE', icon: 'Activity', tag: 'BE CAREFUL', at: T('kidney', 9.1)}]},
  {start: 18.0, end: 22.6, bg: 'grid', title: 'THE RULE OF THUMB', kind: 'pair', items: [
    {label: 'GOAL: 120 LBS', icon: 'Scale', at: T('pounds', 18.5)},
    {label: '120 G PROTEIN A DAY', icon: 'Beef', at: T('120', 20.6)}]},
  {start: 26.3, end: 30.6, bg: 'grid', title: 'WHAT 30 G LOOKS LIKE', kind: 'cards', items: [
    {label: 'PALM-SIZED PORTION', icon: 'Hand', tag: '~30 G', at: T('palm', 26.5)},
    {label: '3 EGGS', icon: 'Egg', tag: '~30 G', at: T('eggs', 28.6)}]},
  {start: 30.9, end: 39.8, bg: 'grid', title: 'WHAT ABOUT DAIRY?', kind: 'cards', items: [
    {label: 'EASY HIGH-PROTEIN SOURCE', icon: 'Milk', tag: 'EASY', at: T('dairy', 31.1)},
    {label: 'POSSIBLE WEIGHT-LOSS ISSUE', icon: 'TriangleAlert', tag: 'IN SOME STUDIES', at: T('issue', 38.2)}]},
  {start: 45.9, end: 49.6, bg: 'grid', title: 'YOUR TURN', kind: 'cards', items: [
    {label: 'COMMENT YOUR DAILY PROTEIN', icon: 'MessageCircle', at: T('below', 46)}]},
];
