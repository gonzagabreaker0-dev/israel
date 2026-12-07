import type {Scene} from '../Scenes';
import words from '../words/v12.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
type It = {label: string; icon: string; tag?: string; red?: boolean; cue: string; near: number};
const mk = (title: string, kind: Scene['kind'], items: It[], tail = 2.4): Scene => {
  const its = items.map(({cue, near, ...rest}) => ({...rest, at: T(cue, near)}));
  const ats = its.map((i) => i.at!);
  return {start: Math.min(...ats) - 0.6, end: Math.max(...ats) + tail, bg: 'grid', title, kind, items: its};
};
export const BOX12 = ['neuropathy', 'reversible', 'fire'];
export const KEYS12 = ['neuropathy', 'sensation', 'numbness', 'burning', 'fire', 'night', 'blood', 'flow', 'diabetes', 'alcohol', 'chemotherapy', 'balance', 'reversible', 'yes', 'regenerates', 'nerves', 'supplement', 'nobel', 'peptide', '79', '5027857480', 'arthritis', 'fibromyalgia', 'neck', 'red', 'therapy'];
export const scenes12: Scene[] = [
  mk('WHAT NEUROPATHY CAN FEEL LIKE', 'cards', [
    {label: 'LOSS OF SENSATION', icon: 'Hand', cue: 'sensation', near: 7.8},
    {label: 'BURNING FEET', icon: 'Flame', cue: 'burning', near: 12.3},
    {label: 'WORSE AT NIGHT', icon: 'Moon', cue: 'night', near: 16.5},
    {label: 'LIKE LOW BLOOD FLOW', icon: 'Droplets', cue: 'blood', near: 17.6}], 2.2),
  mk('COMMON CAUSES', 'cards', [
    {label: 'DIABETES', icon: 'Syringe', tag: 'MOST COMMON', cue: 'diabetes', near: 24.9},
    {label: 'ALCOHOL', icon: 'Wine', cue: 'alcohol', near: 26.4}], 2.4),
  mk('ALSO', 'cards', [
    {label: 'CHEMOTHERAPY', icon: 'FlaskConical', tag: 'BREAST CANCER TREATMENT', cue: 'chemotherapy', near: 36.8},
    {label: 'ANY LOSS OF BLOOD FLOW', icon: 'Activity', cue: 'blood', near: 40.3}], 2.4),
  mk('IS IT REVERSIBLE?', 'pair', [
    {label: 'NEUROPATHY', icon: 'Activity', red: true, cue: 'reversible', near: 51.2},
    {label: 'HIS ANSWER: YES', icon: 'Sparkles', cue: 'yes', near: 52.6}], 2.2),
  mk('HOW THEY TREAT IT', 'cards', [
    {label: 'RED LIGHT THERAPY', icon: 'Sun', tag: 'REGENERATES NERVES', cue: 'red', near: 56.3},
    {label: 'A SUPPLEMENT FOR BLOOD FLOW', icon: 'Pill', cue: 'supplement', near: 61.2}], 2.4),
  mk('WANT TO TRY IT?', 'cards', [
    {label: 'A PEPTIDE OPTION', icon: 'Pill', cue: 'peptide', near: 80.4},
    {label: 'RED LIGHT TRIAL: $79', icon: 'BadgeDollarSign', tag: 'TRY IT', cue: '79', near: 87.2},
    {label: 'CALL 502-785-7480', icon: 'Phone', cue: '5027857480', near: 89.5}], 2.2),
  mk('RED LIGHT ALSO FOR', 'cards', [
    {label: 'ARTHRITIS', icon: 'Bone', cue: 'arthritis', near: 93.3},
    {label: 'FIBROMYALGIA', icon: 'Activity', cue: 'fibromyalgia', near: 95.3},
    {label: 'NECK PAIN', icon: 'User', cue: 'neck', near: 96.2},
    {label: 'LOW BACK PAIN', icon: 'User', cue: 'back', near: 97.3}], 2.4),
];
