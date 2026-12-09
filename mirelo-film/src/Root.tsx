import React from 'react';
import {Composition, getInputProps} from 'remotion';
import {Film} from './Film';
import {FPS, DURATION_FRAMES, W, H} from './theme';
import {ABFilm, AB_TOTAL} from './AB';
import {Fonts} from './Fonts';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Film" component={Film} durationInFrames={DURATION_FRAMES} fps={FPS} width={W} height={H} />
    <Composition id="AB" component={ABRoot} durationInFrames={AB_TOTAL} fps={FPS} width={W} height={H} />
  </>
);

const ABRoot: React.FC = () => (
  <>
    <Fonts />
    <ABFilm clipCheck={getInputProps().clipCheck === true} />
  </>
);
