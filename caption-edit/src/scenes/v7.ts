import type {Scene} from '../Scenes';
import words from '../words/v7.json';
const c = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const T = (cue: string, near: number) => (words as any[]).find((x) => x.s >= near - 0.3 && c(x.w) === cue)?.s ?? near;
export const BOX7 = ['suicidal', 'fda', 'prevented'];
export const scenes7: Scene[] = [
  {start: 14.2, end: 19.9, bg: 'grid', title: '4 LEADING CAUSES OF DEATH', kind: 'cards', items: [
    {label: "ALZHEIMER'S & DEMENTIA", icon: 'Brain', at: T("alzheimer's", 14.4)},
    {label: 'HEART ATTACKS & STROKES', icon: 'HeartPulse', at: T('heart', 16)},
    {label: 'BONE FRACTURES', icon: 'Bone', at: T('bone', 17.5)},
    {label: 'PROSTATE CANCER', icon: 'Activity', at: T('prostate', 18.3)}]},
  {start: 22.9, end: 29.9, bg: 'grid', title: 'WHAT TO CHECK', kind: 'pair', items: [
    {label: 'FREE TESTOSTERONE', icon: 'Droplet', at: T('free', 23)},
    {label: 'ESTROGEN (CAN RUN TOO HIGH)', icon: 'Droplets', red: true, at: T('estrogen', 24.5)}]},
  {start: 30.7, end: 34.4, bg: 'grid', title: 'THE FREE LEVEL MATTERS', kind: 'pair', items: [
    {label: 'FREE LEVEL', icon: 'Droplet', at: T('free', 31)},
    {label: 'RIDES ON PROTEIN', icon: 'Beef', at: T('protein', 33.4)}]},
  {start: 40.0, end: 48.2, bg: 'grid', title: 'STUDIES: TESTOSTERONE & HEART', kind: 'bars', items: [], bars: [
    {label: '1 STUDY', sub: 'POSSIBLE PROBLEM', h: 0.16, color: '#e8392f', at: T('one', 40.1)},
    {label: '7 STUDIES', sub: 'PREVENTED HEART ATTACKS', h: 1, color: '#FFD400', at: T('seven', 42.5)}]},
  {start: 65.7, end: 76.4, bg: 'grid', title: 'OTHER CAUSES OF HEART ATTACKS', kind: 'cards', items: [
    {label: 'STRESS', icon: 'Brain', at: T('stress', 65.9)},
    {label: 'SMOKING', icon: 'Cigarette', at: T('smoke', 66.5)},
    {label: 'ALCOHOL', icon: 'Wine', at: T('alcohol', 67.3)},
    {label: 'DIABETES', icon: 'Syringe', at: T('diabetes', 68.8)},
    {label: 'OVERWEIGHT', icon: 'Scale', at: T('overweight', 70.4)},
    {label: 'INFLAMMATION', icon: 'Flame', at: T('inflammation', 72.6)},
    {label: 'HOMOCYSTEINE', icon: 'FlaskConical', at: T('homocysteine', 74.4)}]},
  {start: 84.5, end: 93.6, bg: 'grid', title: 'WOMEN', kind: 'cards', items: [
    {label: 'MOST ABUNDANT HORMONE', icon: 'Sparkles', at: T('most', 84.6)},
    {label: 'NO FDA-APPROVED TESTOSTERONE', icon: 'ShieldOff', tag: 'NOT APPROVED', at: T('fda', 87.5)}]},
  {start: 94.9, end: 109.8, bg: 'grid', title: 'RESULTS IN HIS PRACTICE', kind: 'cards', items: [
    {label: '5 SUICIDAL WOMEN', icon: 'Users', at: T('five', 95)},
    {label: 'MOODS NORMAL NEXT DAY', icon: 'Smile', tag: 'NEXT DAY', at: T('moods', 99.3)},
    {label: 'ENERGY', icon: 'Zap', at: T('energy', 103.2)},
    {label: 'SEX DRIVE', icon: 'Heart', at: T('sex', 103.9)},
    {label: 'LESS PAIN', icon: 'Activity', at: T('pain', 105)},
    {label: 'HAPPIEST WOMEN', icon: 'Smile', at: T('happiest', 108)}]},
  {start: 118.8, end: 123.2, bg: 'grid', title: 'WHAT DECIDES YOUR LEVEL', kind: 'nodes', center: {icon: 'Atom'}, items: [
    {label: 'HOW WELL ABSORBED', icon: 'Pill', at: T('absorbed', 119)},
    {label: 'YOUR OWN LEVEL', icon: 'User', at: T('individual', 120.2)},
    {label: 'HOW FAST METABOLIZED', icon: 'Timer', at: T('metabolized', 121.6)}]},
];
