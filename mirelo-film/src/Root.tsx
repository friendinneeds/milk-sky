import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {FPS, DURATION_FRAMES, W, H} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
);
