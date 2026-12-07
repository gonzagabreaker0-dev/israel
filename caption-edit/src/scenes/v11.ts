import type {Scene} from '../Scenes';
import words from '../words/v11.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
type It = {label: string; icon: string; tag?: string; red?: boolean; cue: string; near: number};
const mk = (title: string, kind: Scene['kind'], items: It[], tail = 2.4): Scene => {
  const its = items.map(({cue, near, ...rest}) => ({...rest, at: T(cue, near)}));
  const ats = its.map((i) => i.at!);
  return {start: Math.min(...ats) - 0.6, end: Math.max(...ats) + tail, bg: 'grid', title, kind, items: its};
};
export const BOX11 = ['sleep', 'pray'];
export const KEYS11 = ['sleep', 'lose', 'weight', 'seven', 'hours', 'studies', "o'clock", 'consistent', 'sun', 'move', 'breakfast', 'protein', 'pray', 'gratitude', 'phone', 'love', 'yourself', 'below'];
export const scenes11: Scene[] = [
  mk('SLEEP & WEIGHT LOSS', 'pair', [
    {label: 'WANT TO LOSE WEIGHT', icon: 'Scale', cue: 'lose', near: 8.8},
    {label: 'AT LEAST 7 HOURS', icon: 'Moon', cue: 'seven', near: 10.2}], 2.2),
  mk('HIS SLEEP ROUTINE', 'cards', [
    {label: 'BED BY 10 PM', icon: 'Moon', cue: "o'clock", near: 19.4},
    {label: 'CONSISTENT', icon: 'Repeat', cue: 'consistent', near: 21.1},
    {label: 'WAKES WITH THE SUN', icon: 'Sun', cue: 'sun', near: 22.9}], 2.4),
  mk('START YOUR MORNING', 'cards', [
    {label: 'MOVE FIRST THING', icon: 'Activity', cue: 'move', near: 30.8},
    {label: 'HIGH-PROTEIN BREAKFAST', icon: 'Egg', cue: 'breakfast', near: 33.9}], 2.4),
  mk('THEN', 'cards', [
    {label: 'PRAY', icon: 'Sparkles', cue: 'pray', near: 39.5},
    {label: 'GRATITUDE BEFORE YOUR PHONE', icon: 'Heart', tag: 'FIRST', cue: 'gratitude', near: 41.1},
    {label: 'LOVE YOURSELF', icon: 'Smile', cue: 'love', near: 46.3}], 1.8),
];
