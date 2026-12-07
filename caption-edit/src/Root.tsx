import React from 'react';
import {Composition} from 'remotion';
import {Edit} from './Edit';
import w0 from './words/v0.json';
import w1 from './words/v1.json';
import w2 from './words/v2.json';
import w3 from './words/v3.json';
import w4 from './words/v4.json';
import {scenes0, hook0} from './scenes/v0';
import {EditPro} from './EditPro';
import w6 from './words/v6.json';
import {icons6, KEYS6} from './scenes/v6';
import w7 from './words/v7.json';
import {scenes7, BOX7} from './scenes/v7';
import w8 from './words/v8.json';
import {scenes8, BOX8, KEYS8} from './scenes/v8';
import w9 from './words/v9.json';
import {scenes9, BOX9, KEYS9} from './scenes/v9';
import w10 from './words/v10.json';
import {scenes10, BOX10, KEYS10} from './scenes/v10';
import w11 from './words/v11.json';
import {scenes11, BOX11, KEYS11} from './scenes/v11';
import w12 from './words/v12.json';
import {scenes12, BOX12, KEYS12} from './scenes/v12';
const KEYS7 = ['testosterone','important','women','men','death','alzheimer\'s','dementia','heart','attacks','strokes','fractures','prostate','cancer','checked','free','estrogen','protein','study','studies','seven','prevented','dilates','arteries','stress','smoke','alcohol','diabetes','overweight','inflammation','homocysteine','hormone','fda','suicidal','normal','amazing','energy','pain','happiest','dose','absorbed','metabolized','level','share'];
import w5 from './words/v5.json';
import {scenes5, hook5} from './scenes/v5';

export const FPS = 30;
// id -> [file, words, duration seconds]
export const VIDEOS: Record<string, {file: string; words: any[]; dur: number; scenes?: any[]; hook?: any}> = {
  v0: {file: 'v0.mp4', words: w0, dur: 94.533, scenes: scenes0, hook: hook0},
  v1: {file: 'v1.mp4', words: w1, dur: 104.867},
  v2: {file: 'v2.mp4', words: w2, dur: 139.9},
  v3: {file: 'v3.mp4', words: w3, dur: 68.133},
  v4: {file: 'v4.mp4', words: w4, dur: 148.333},
  v5: {file: 'v5.mp4', words: w5, dur: 118.243, scenes: scenes5, hook: hook5},
};
export const Root: React.FC = () => (
  <>
    {Object.entries(VIDEOS).map(([id, v]) => (
      <Composition key={id} id={id} component={Edit} durationInFrames={Math.round(v.dur * FPS)} fps={FPS} width={1080} height={1920}
        defaultProps={{file: v.file, words: v.words, dur: v.dur, scenes: v.scenes ?? [], hook: v.hook}} />
    ))}
    <Composition id="v6" component={EditPro as any} durationInFrames={1981} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v6.mp4', person: 'person6.webm', words: w6, dur: 66.025, icons: [] /* icons6 disabled: user preferred captions only */, keys: KEYS6, hook: {start: 0.3, end: 3.0, lines: ['Do you use', 'Hormetic Therapy?']}, cta: true}} />
    <Composition id="v7" component={EditPro as any} durationInFrames={3910} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v7.mp4', person: 'person6.webm', words: w7, dur: 130.308, icons: [], keys: KEYS7, scenes: scenes7, box: BOX7}} />
    <Composition id="v8" component={EditPro as any} durationInFrames={1699} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v8.mp4', person: 'person6.webm', words: w8, dur: 56.62, icons: [], keys: KEYS8, scenes: scenes8, box: BOX8}} />
    <Composition id="v9" component={EditPro as any} durationInFrames={1571} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v9.mp4', person: 'person6.webm', words: w9, dur: 52.345, icons: [], keys: KEYS9, scenes: scenes9, box: BOX9}} />
    <Composition id="v10" component={EditPro as any} durationInFrames={3576} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v10.mp4', person: 'person6.webm', words: w10, dur: 119.193, icons: [], keys: KEYS10, scenes: scenes10, box: BOX10, cta: true, ctaAt: 108.9, ctaTitle: 'BOOK A CALL', ctaSub: 'LINK BELOW ↓'}} />
    <Composition id="v11" component={EditPro as any} durationInFrames={1486} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v11.mp4', person: 'person6.webm', words: w11, dur: 49.527, icons: [], keys: KEYS11, scenes: scenes11, box: BOX11}} />
    <Composition id="v12" component={EditPro as any} durationInFrames={3111} fps={FPS} width={1080} height={1920}
      defaultProps={{file: 'v12.mp4', person: 'person6.webm', words: w12, dur: 103.677, icons: [], keys: KEYS12, scenes: scenes12, box: BOX12, cta: true, ctaAt: 88.9, ctaTitle: 'CALL TODAY', ctaSub: '502-785-7480'}} />
  </>
);
