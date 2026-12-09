import React from 'react';
import {AbsoluteFill, Sequence, getInputProps} from 'remotion';
import {C, CUTS, FPS} from './theme';
import {Fonts} from './Fonts';
import {Opening, SoundEffects, Music, Stems, Dubbing} from './Shots';
import {Connect} from './Connect';
import {Ending} from './Ending';
import {ClipGuard} from './ClipGuard';

const f = (s: number) => Math.round(s * FPS);
const shots: [number, number, React.FC][] = [
  [CUTS.s1, CUTS.s2, Opening],
  [CUTS.s2, CUTS.s3, SoundEffects],
  [CUTS.s3, CUTS.s4, Music],
  [CUTS.s4, CUTS.s5, Stems],
  [CUTS.s5, CUTS.s6, Dubbing],
  [CUTS.s6, CUTS.s7, Connect],
  [CUTS.s7, CUTS.end, Ending],
];

export const Film: React.FC = () => (
  <AbsoluteFill style={{background: C.stage}}>
    <Fonts />
    {shots.map(([a, b, Shot], i) => (
      <Sequence key={i} from={f(a)} durationInFrames={f(b) - f(a)}>
        <ClipGuard enabled={getInputProps().clipCheck === true} gapX={24} gapY={16}>
          <Shot />
        </ClipGuard>
      </Sequence>
    ))}
  </AbsoluteFill>
);
