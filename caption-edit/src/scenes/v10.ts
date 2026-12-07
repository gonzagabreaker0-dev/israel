import type {Scene} from '../Scenes';
import words from '../words/v10.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
type It = {label: string; icon: string; tag?: string; red?: boolean; cue: string; near: number};
// start = first cue - 0.6 s, end = last cue + tail
const mk = (title: string, kind: Scene['kind'], items: It[], tail = 2.4, extra: Partial<Scene> = {}): Scene => {
  const its = items.map(({cue, near, ...rest}) => ({...rest, at: T(cue, near)}));
  const ats = its.map((i) => i.at!);
  return {start: Math.min(...ats) - 0.6, end: Math.max(...ats) + tail, bg: 'grid', title, kind, items: its, ...extra};
};
export const BOX10 = ['anxiety', 'cortisol', 'trauma'];
export const KEYS10 = ['anxiety', 'anxious', 'phones', 'stressed', 'stress', 'cortisol', 'serotonin', 'gaba', 'norepinephrine', 'dopamine', 'acetylcholine', 'trauma', 'mold', 'gut', 'dysbiosis', 'adrenal', 'hormone', 'inflammation', 'organic', 'acid', '300', 'ltheanine', 'glycine', 'pharmagaba', 'link', 'schedule', 'evaluated', 'brakes', 'accelerate'];
export const scenes10: Scene[] = [
  mk('WHY ANXIETY IS RISING', 'cards', [
    {label: 'PHONES', icon: 'Smartphone', cue: 'phones', near: 15.4},
    {label: 'THE ENVIRONMENT WE LIVE IN', icon: 'Globe', cue: 'environment', near: 17.3},
    {label: 'CONSTANT INFORMATION', icon: 'Newspaper', cue: 'constant', near: 19.3},
    {label: 'STRESSED NERVOUS SYSTEMS', icon: 'Activity', tag: 'ALWAYS ON', cue: 'stressed', near: 23}], 2.6),
  mk('NUMBER ONE: STRESS', 'pair', [
    {label: 'STRESS', icon: 'Zap', red: true, cue: 'stress', near: 32.8},
    {label: 'CORTISOL', icon: 'Flame', cue: 'cortisol', near: 34}], 2.0),
  mk('BRAIN CHEMICALS', 'cards', [
    {label: 'SEROTONIN', icon: 'Brain', tag: 'BRAKES', cue: 'serotonin', near: 37.6},
    {label: 'GABA', icon: 'Brain', tag: 'BRAKES', cue: 'gaba', near: 38.5},
    {label: 'NOREPINEPHRINE', icon: 'Zap', tag: 'ACCELERATES', cue: 'norepinephrine', near: 40.7},
    {label: 'DOPAMINE', icon: 'Sparkles', tag: 'ACCELERATES', cue: 'dopamine', near: 41.7},
    {label: 'ACETYLCHOLINE', icon: 'Brain', tag: 'MEMORY', cue: 'acetylcholine', near: 46.8}], 2.4),
  mk('CHILDHOOD TRAUMA', 'cards', [
    {label: 'AN OVERWHELMED NERVOUS SYSTEM', icon: 'Activity', tag: 'NEVER GOT OVER IT', cue: 'childhood', near: 53.7}], 2.8),
  mk('WHAT A DEEP DIVE LOOKS FOR', 'cards', [
    {label: 'MOLD ILLNESS', icon: 'Bug', cue: 'mold', near: 75.5},
    {label: 'GUT PROBLEM', icon: 'Activity', cue: 'gut', near: 78},
    {label: 'DYSBIOSIS', icon: 'Bug', cue: 'dysbiosis', near: 80.9},
    {label: 'ADRENAL PROBLEM', icon: 'Zap', cue: 'adrenal', near: 83.3},
    {label: 'HORMONE PROBLEM', icon: 'FlaskConical', cue: 'hormone', near: 84.3},
    {label: 'INFLAMMATION', icon: 'Flame', cue: 'inflammation', near: 87.1}], 2.4),
  mk('A SIMPLE PLACE TO START', 'pair', [
    {label: 'ORGANIC ACID TEST', icon: 'FlaskConical', cue: 'organic', near: 90.9},
    {label: 'ABOUT $300', icon: 'BadgeDollarSign', cue: '300', near: 93.4}], 2.4),
  mk('WHAT HE USES TO HELP', 'cards', [
    {label: 'L-THEANINE', icon: 'Leaf', cue: 'ltheanine', near: 99.8},
    {label: 'GLYCINE', icon: 'Pill', cue: 'glycine', near: 100.8},
    {label: 'PHARMAGABA', icon: 'Pill', cue: 'pharmagaba', near: 101.6}], 2.4),
];
