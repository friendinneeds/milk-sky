import React from 'react';
import {AbsoluteFill, Sequence, getInputProps} from 'remotion';
import {C, CUTS, FPS} from './theme';
import {Fonts} from './Fonts';
import {Opening, Machine, Harnesses, Git, Sleep} from './Shots';
import {Gateway} from './Gateway';
import {Ending} from './Ending';
import {ClipGuard} from './ClipGuard';

const f = (s: number) => Math.round(s * FPS);
const shots: [number, number, React.FC][] = [
  [CUTS.s1, CUTS.s2, Opening],
  [CUTS.s2, CUTS.s3, Machine],
  [CUTS.s3, CUTS.s4, Harnesses],
  [CUTS.s4, CUTS.s5, Gateway],
  [CUTS.s5, CUTS.s6, Git],
  [CUTS.s6, CUTS.s7, Sleep],
  [CUTS.s7, CUTS.end, Ending],
];

export const Film: React.FC = () => (
  <AbsoluteFill style={{background: C.paper}}>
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
