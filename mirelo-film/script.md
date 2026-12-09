# Viewer script: Mirelo MCP adds sound to Claude, ChatGPT and Cursor

## Language
- **Language:** English

## Viewer
Someone who already makes videos, games or apps with Claude, ChatGPT or Cursor, scrolling on a 390 px phone. They stop because the first frame names the assistant they use every day, in letters big enough to read without leaning in.

## Understand and feel
- **Understand:** The assistant they already use can now make sound effects and music, split a video's sound into stems, and dub it, through Mirelo MCP.
- **Feel:** Curious and a little relieved: sound stops being the part they put off.

## Doubt
"An assistant can't actually make the sound, it'll just tell me what to do." The four body shots answer it with the real prompts from mirelo.ai and the file that comes back: a waveform, not advice. The connect shot answers "is this a pain to set up?" with the site's own words: no API key, sign in with Mirelo.

## Idea
The Mirelo mark is four tapered bars, and it already looks like a waveform. Every sound that comes back in the film is drawn with those same bars: the glass break in shot 2, the music bed in shot 3, the two stems in shot 4, the English and Spanish voices in shot 5. In the ending one bar comes back on its own and docks into the mark, so the film's waveforms turn out to have been the logo all along.

## World
The site's own type: PP Radio Grotesk Medium for headings (from the site CSS, `--font-display`, file `PPRadioGrotesk_Medium.woff2`) and Geist for prompts and labels (`--font-sans`, Geist variable woff2). Colours from the site CSS: off-white #f9f9f5 stage, charcoal #111 for ink and prompt bubbles, Mirelo green #dbffbc for the playing part of each waveform, gray #dadad7 for the bars still to play. The ending cuts to flat charcoal #111 with the site's own dark-theme lockup in white. Surfaces are flat: white cards with a 1 px hairline, no glow. Pictures are waveforms made from the logo's bar shape.

## House-look check
No caption pill: each shot's heading is set left-aligned in PP Radio Grotesk at 120 px. The stage stays off-white for the whole film and changes once, to charcoal for the ending. Nothing counts up from 0. Shots 2 to 5 are left-aligned; only the opening row of client names and the ending are centred. Logo swap test: the waveforms are built from Mirelo's own bar mark and the prompts are Mirelo's own, so the film does not fit another company.

## Shot Breakdown (Opening / Body / Ending)

### Shot 1 (Opening, 0.00 to 2.80 s)
- **Role:** opening
- **Caption:** "Mirelo MCP adds sound to Claude, ChatGPT and Cursor"
- **Site source:** Blog headline at mirelo.ai/blog/mirelo-mcp-sound-design (December 2, 2026), client tabs on mirelo.ai/mcp. Plain label under the chips for a cold viewer, from the blog FAQ: "Mirelo's sound tools, in the assistant you already use"
- **Recipe:** `kinetic-statement` with `agent-team-panels--pop-card-with-soft-overshoot` for the three client chips
- **Camera-lock:** none (frame 0 shows the line and the first chip)
- **Sound cues:** `asmr-air` at 0.05 s, `asmr-pop` at 0.45 s

### Shot 2 (Body, 2.80 to 5.70 s)
- **Role:** body
- **Beats:** 2.80 s heading and prompt land, 3.35 s result card pops, 3.65 s waveform grows
- **Caption:** "Sound effects"
- **Site source:** Example prompt on mirelo.ai/mcp: "Generate a short SFX of glass breaking."
- **Recipe:** `voice-waveform-prompt` with `agent-team-panels--bubble-lands-first-product-follows`
- **Camera-lock:** 3.35 s to 5.70 s (waveform grows on a still card, no camera move)
- **Sound cues:** `asmr-toast` at 3.35 s

### Shot 3 (Body, 5.70 to 8.60 s)
- **Role:** body
- **Beats:** 5.70 s heading and prompt land, 6.25 s result card pops, 6.55 s waveform grows
- **Caption:** "Music"
- **Site source:** "Try asking" column on mirelo.ai/blog/mirelo-mcp-sound-design: "Give this video a tense music bed"
- **Recipe:** `voice-waveform-prompt` with `agent-team-panels--bubble-lands-first-product-follows`
- **Camera-lock:** 6.25 s to 8.60 s (waveform grows on a still card)
- **Sound cues:** `asmr-toast` at 6.25 s

### Shot 4 (Body, 8.60 to 11.50 s)
- **Role:** body
- **Beats:** 8.60 s heading and prompt land, 9.15 s result card pops, 9.45 s first stem, 9.75 s second stem
- **Caption:** "Stem separation"
- **Site source:** Example prompt on mirelo.ai/mcp and the blog: "Split this video into clean dialogue and a separate music-and-effects track"
- **Recipe:** `voice-waveform-prompt` with `list-stagger`
- **Camera-lock:** 9.15 s to 11.50 s (waveforms grow on a still card)
- **Sound cues:** `asmr-toast` at 9.15 s

### Shot 5 (Body, 11.50 to 14.40 s)
- **Role:** body
- **Beats:** 11.50 s heading and prompt land, 12.05 s result card pops, 12.35 s Spanish waveform grows
- **Caption:** "Dubbing in 32 languages"
- **Site source:** Blog: "Dub this video into Spanish" and "The speech in one of 32 languages in the speaker's own voice"
- **Recipe:** `voice-waveform-prompt` with `before-after-split` (two rows, never a wipe)
- **Camera-lock:** 12.05 s to 14.40 s (waveform grows on a still card)
- **Sound cues:** `asmr-toast` at 12.05 s

### Shot 6 (Body, 14.40 to 16.80 s)
- **Role:** body
- **Beats:** 14.40 s heading and button land, 14.60 s cursor travels, 15.55 s press, 15.61 s button turns green
- **Caption:** "No API key. Sign in with Mirelo."
- **Site source:** mirelo.ai/mcp FAQ "Do I need an API key? No." and the "Add to Claude" button
- **Recipe:** `screen-with-cursor-tour` with `agent-team-panels--cursor-arrives-settles-presses`
- **Camera-lock:** 14.40 s to 16.80 s (0.0 px locked: only the cursor and the button move)
- **Sound cues:** `asmr-click` at 15.58 s

### Shot 7 (Ending, 16.80 to 20.00 s)
- **Role:** ending
- **Caption:** "Sound design for any agent." + mirelo.ai/mcp
- **Site source:** Real lockup SVG from mirelo.ai/brand (dark theme), hero line of mirelo.ai/mcp
- **Recipe:** `ending-logo-part-dock`
- **Camera-lock:** approved stage pull-back 1.08 -> 1.00 (16.80 to 17.80 s inOutSine), then still
- **Sound cues:** `asmr-chime` at 16.80 s

## Caption-Only Test (Sound Off)
1. "Mirelo MCP adds sound to Claude, ChatGPT and Cursor"
2. "Sound effects"
3. "Music"
4. "Stem separation"
5. "Dubbing in 32 languages"
6. "No API key. Sign in with Mirelo."
7. "Sound design for any agent." + `mirelo.ai/mcp`

Confirm: the seven lines tell the whole story with sound off, and none uses a decorative middle dot. **YES.**
