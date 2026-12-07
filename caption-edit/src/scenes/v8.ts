import type {Scene} from '../Scenes';
import words from '../words/v8.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
export const BOX8 = ['alcohol', 'sweets', 'sugar'];
export const KEYS8 = ['weekend', 'lose', 'inches', 'pounds', 'alcohol', 'sweets', 'sugar', 'protein', 'meat', 'eggs', 'dairy', 'beans', 'steak', 'chicken', 'fish', 'pork', 'walk', 'dinner', 'seven', 'sleep', 'pray', 'one', 'two', 'three'];
export const scenes8: Scene[] = [
  {start: 9.1, end: 17.4, bg: 'grid', title: 'THE WEEKEND PLAN', kind: 'cards', items: [
    {label: '1  NO ALCOHOL', icon: 'Wine', tag: 'SKIP', at: T('one', 9.4)},
    {label: '2  NO SWEETS OR SUGAR', icon: 'Candy', tag: 'SKIP', at: T('two', 11.3)},
    {label: '3  ONLY PROTEIN', icon: 'Beef', tag: 'EAT', at: T('three', 14.5)}]},
  {start: 20.0, end: 23.4, bg: 'grid', title: 'PROTEIN SOURCES', kind: 'nodes', center: {icon: 'Beef'}, items: [
    {label: 'MEAT', icon: 'Drumstick', at: T('meat', 20.1)},
    {label: 'EGGS', icon: 'Egg', at: T('eggs', 20.6)},
    {label: 'DAIRY', icon: 'Milk', at: T('dairy', 21.8)}]},
  {start: 32.3, end: 37.3, bg: 'grid', title: 'HAVE A STEAK WEEKEND', kind: 'cards', items: [
    {label: 'STEAK', icon: 'Beef', at: T('steak', 32.6)},
    {label: 'CHICKEN', icon: 'Drumstick', at: T('chicken', 35.2)},
    {label: 'FISH', icon: 'Fish', at: T('fish', 35.7)},
    {label: 'PORK', icon: 'Beef', at: T('pork', 36.3)}]},
  {start: 38.9, end: 44.0, bg: 'grid', title: 'MOVE EVERY DAY', kind: 'pair', items: [
    {label: 'WALK', icon: 'Footprints', at: T('walk', 39)},
    {label: 'AFTER DINNER', icon: 'Utensils', at: T('dinner', 42.8)}]},
  {start: 45.8, end: 52.6, bg: 'grid', title: 'DAILY HABITS', kind: 'cards', items: [
    {label: '7+ HOURS OF SLEEP', icon: 'Moon', at: T('seven', 45.9)},
    {label: 'PRAY EVERY DAY', icon: 'Sparkles', at: T('pray', 49.8)}]},
];
