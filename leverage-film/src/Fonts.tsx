import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

// Brand fonts from the leverage.computer CSS: Leverage Press Medium (headings, brand name) and JetBrains Mono (--mono).
const css = `
@font-face{font-family:"Leverage Press";src:url(${staticFile('fonts/leverage-press-medium.woff2')}) format("woff2");font-weight:500;font-style:normal}
@font-face{font-family:"JetBrains Mono";src:url(${staticFile('fonts/jetbrains-mono.woff2')}) format("woff2");font-weight:100 800;font-style:normal}
`;

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender('brand fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('500 100px "Leverage Press"'),
      document.fonts.load('400 50px "JetBrains Mono"'),
      document.fonts.load('500 50px "JetBrains Mono"'),
    ]).then(() => continueRender(handle));
  }, [handle]);
  return <style>{css}</style>;
};
