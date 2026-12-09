import React, {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';

// Brand fonts from the mirelo.ai CSS: PP Radio Grotesk (--font-display) and Geist (--font-sans).
const css = `
@font-face{font-family:ppRadioGrotesk;src:url(${staticFile('fonts/PPRadioGrotesk_Regular.p.3nhkf-1v4qjya.woff2')}) format("woff2");font-weight:400;font-style:normal}
@font-face{font-family:ppRadioGrotesk;src:url(${staticFile('fonts/PPRadioGrotesk_Medium.p.2ybz1g-xm9dtw.woff2')}) format("woff2");font-weight:500;font-style:normal}
@font-face{font-family:Geist;src:url(${staticFile('fonts/605ce01b664af129.p.0zr6hhvz-h9nw.woff2')}) format("woff2");font-weight:100 900;font-style:normal}
`;

export const Fonts: React.FC = () => {
  const [handle] = useState(() => delayRender('brand fonts'));
  useEffect(() => {
    Promise.all([
      document.fonts.load('500 100px ppRadioGrotesk'),
      document.fonts.load('400 100px ppRadioGrotesk'),
      document.fonts.load('400 50px Geist'),
      document.fonts.load('500 50px Geist'),
    ]).then(() => continueRender(handle));
  }, [handle]);
  return <style>{css}</style>;
};
