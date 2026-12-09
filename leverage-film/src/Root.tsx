import React from 'react';
import {Composition} from 'remotion';
import {Film} from './Film';
import {DURATION_FRAMES, FPS, W, H} from './theme';

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
);
