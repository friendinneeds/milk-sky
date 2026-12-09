import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS, FPS, ramp, backOut, easeOut, copy} from './theme';
import {Waveform, Shape} from './Waveform';
import {Icon, IconName} from './Icons';

const useT = () => useCurrentFrame() / FPS;
const LEFT = 140;
// Client logos exactly as mirelo.ai/mcp serves them (/marketing/...).
const CLIENT_LOGO: Record<string, string> = {
  Claude: 'clients/claude-symbol.svg',
  ChatGPT: 'clients/openai.svg',
  Cursor: 'clients/cursor-symbol.svg',
};
const CONTENT_W = 1640;

const Heading: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{fontFamily: DISPLAY, fontWeight: 500, fontSize: 120, lineHeight: 1.02, letterSpacing: '-0.03em', color: C.ink, ...style}}>
    {children}
  </div>
);

// Bubble lands first (agent-team-panels: rise 34 px, opacity in 0.08 s, 0.35 s easeOut).
const PromptBubble: React.FC<{t: number; text: string}> = ({t, text}) => {
  const p = ramp(t, 0, 0.35);
  const o = ramp(t, 0, 0.08);
  return (
    <div style={{display: 'flex', alignItems: 'flex-start', gap: 26, alignSelf: 'flex-start', maxWidth: CONTENT_W,
      background: C.ink, color: C.stage, borderRadius: 32, padding: '30px 48px 32px 40px',
      transform: `translateY(${(1 - p) * 34}px)`, opacity: o}}>
      <Icon name="chat" size={48} color={C.stage} style={{marginTop: 8, flex: 'none'}} />
      <div style={{fontFamily: SANS, fontWeight: 450, fontSize: 52, lineHeight: 1.24, letterSpacing: '-0.015em'}}>{text}</div>
    </div>
  );
};

type Row = {label: string; icon: IconName; shape: Shape; seed: number; start: number};

// Card pops with a soft overshoot (60 px rise, 0.94 -> 1, 0.45 s backOut; opacity 0.18 s easeOut).
const ResultCard: React.FC<{t: number; start: number; rows: Row[]; waveH: number}> = ({t, start, rows, waveH}) => {
  const p = ramp(t, start, 0.45, backOut);
  const o = ramp(t, start, 0.18, easeOut);
  return (
    <div style={{width: CONTENT_W, background: C.green, borderRadius: 32, padding: '48px 48px',
      display: 'flex', flexDirection: 'column', gap: 28, opacity: o,
      transform: `translateY(${(1 - p) * 60}px) scale(${0.94 + 0.06 * p})`, transformOrigin: '50% 0%'}}>
      {rows.map((r) => {
        const ro = ramp(t, r.start - 0.05, 0.2);
        return (
          <div key={r.label} style={{display: 'flex', alignItems: 'center', gap: 40, opacity: ro}}>
            <div style={{width: 560, display: 'flex', alignItems: 'center', gap: 22, flex: 'none'}}>
              <Icon name={r.icon} size={48} color={C.ink} />
              <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 48, letterSpacing: '-0.02em', color: C.ink}}>{r.label}</div>
            </div>
            <Waveform t={t} start={r.start} width={CONTENT_W - 96 - 560 - 40} height={waveH} shape={r.shape} seed={r.seed} color={C.ink} />
          </div>
        );
      })}
    </div>
  );
};

const ToolShot: React.FC<{heading: string; prompt: string; rows: Row[]; waveH: number; note?: string}> = ({heading, prompt, rows, waveH, note}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: C.stage}}>
      <div style={{position: 'absolute', left: LEFT, top: 110, width: CONTENT_W, display: 'flex', flexDirection: 'column', gap: 48}}>
        <Heading>{heading}</Heading>
        <PromptBubble t={t} text={prompt} />
        <ResultCard t={t} start={0.55} rows={rows} waveH={waveH} />
        {note ? (
          <div style={{fontFamily: SANS, fontWeight: 450, fontSize: 48, letterSpacing: '-0.015em', color: C.muted,
            opacity: ramp(t, 1.25, 0.25), transform: `translateY(${(1 - ramp(t, 1.25, 0.4)) * 12}px)`}}>{note}</div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const SoundEffects: React.FC = () => (
  <ToolShot heading="Sound effects" prompt={copy.prompts.sfx} waveH={320}
    rows={[{label: 'Glass breaking', icon: 'play', shape: 'burst', seed: 3, start: 0.85}]} />
);
export const Music: React.FC = () => (
  <ToolShot heading="Music" prompt={copy.prompts.music} waveH={320}
    rows={[{label: 'Tense music bed', icon: 'play', shape: 'music', seed: 5, start: 0.85}]} />
);
export const Stems: React.FC = () => (
  <ToolShot heading="Stem separation" prompt={copy.prompts.stems} waveH={170}
    rows={[
      {label: 'Dialogue', icon: 'mic', shape: 'speech', seed: 2, start: 0.85},
      {label: 'Music and effects', icon: 'layers', shape: 'bed', seed: 9, start: 1.15},
    ]} />
);
export const Dubbing: React.FC = () => (
  <ToolShot heading="Dubbing in 32 languages" prompt={copy.prompts.dub} waveH={170}
    note={`Spanish, ${copy.dub_detail}.`}
    rows={[
      {label: 'English', icon: 'mic', shape: 'speech', seed: 4, start: 0.6},
      {label: 'Spanish', icon: 'mic', shape: 'speech2', seed: 4.6, start: 0.85},
    ]} />
);

// Opening: the line is on screen at frame 0; the client chips pop in a row (first one already landing at 0.00 s).
export const Opening: React.FC = () => {
  const t = useT();
  const chipStart = (i: number) => -0.2 + i * 0.15;
  return (
    <AbsoluteFill style={{background: C.stage, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 56, marginTop: -20}}>
        <Heading style={{fontSize: 104, textAlign: 'center'}}>Mirelo MCP adds sound to</Heading>
        <div style={{display: 'flex', gap: 28}}>
          {copy.clients.map((name, i) => {
            const p = ramp(t, chipStart(i), 0.45, backOut);
            const o = ramp(t, chipStart(i), 0.18, easeOut);
            return (
              <div key={name} style={{background: C.white, border: `2px solid ${C.hairline}`, borderRadius: 32,
                padding: '30px 52px 30px 44px', fontFamily: DISPLAY, fontWeight: 500, fontSize: 100, letterSpacing: '-0.03em',
                lineHeight: 1, color: C.ink, opacity: o, boxShadow: '0 14px 44px rgba(40,40,30,0.06)',
                display: 'flex', alignItems: 'center', gap: 26,
                transform: `translateY(${(1 - p) * 60}px) scale(${0.94 + 0.06 * p})`}}>
                <Img src={staticFile(CLIENT_LOGO[name])} style={{width: 88, height: 88, objectFit: 'contain', flex: 'none'}} />
                <span style={{paddingBottom: 8}}>{name}</span>
              </div>
            );
          })}
        </div>
        <div style={{fontFamily: SANS, fontWeight: 450, fontSize: 52, letterSpacing: '-0.015em', color: C.muted,
          opacity: ramp(t, 0.55, 0.25), transform: `translateY(${(1 - ramp(t, 0.55, 0.4)) * 12}px)`}}>
          Mirelo&rsquo;s sound tools, in the assistant you already use
        </div>
      </div>
    </AbsoluteFill>
  );
};
