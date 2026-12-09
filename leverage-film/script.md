# Viewer script: Leverage Computer, the AI-native operating system for startups

## Language
- **Language:** English

## Viewer
A startup founder or engineer who already runs Claude Code or Codex in a terminal and juggles agents across chats, laptops and Slack. On a 390 px phone they stop because frame 0 shows a floor of small machines lighting up under one big line: "The fastest startups run on Leverage."

## Understand and feel
- **Understand:** Leverage gives the whole team one persistent computer where every agent gets its own machine, Claude Code, Codex and Grok Build run side by side, a person approves risky tool calls, knowledge lives in Git, and work continues overnight at $0.50 per agent hour.
- **Feel:** Calm control: the agents are busy, but nothing happens behind the team's back.

## Doubt
"Giving agents a whole computer sounds risky and expensive." Shot 4 answers the risk with the site's own rule: reads run, a send waits for a person, and the cursor presses Approve. Shot 6 answers the cost with the site's price: $0.50 per agent hour and nothing while it sleeps.

## Idea
The site's hero is a floor of squares where each square is a machine that wakes, works and sleeps, with work moving between them in orange. The film is built on that floor. Shot 1 opens on it. In shot 2 one square lifts off the floor and becomes the agent's machine card. In shot 3 each harness card holds its own small floor of machines, with work moving through it in orange. In shot 6 the floor goes dark for the night and a few squares keep working in orange. In the ending the small round part of the logo docks into the mark.

## World
The site's own type: Leverage Press Medium for headings (from the site CSS, `@font-face "Leverage Press"`, file `leverage-press-medium.woff2`) and JetBrains Mono for labels, states and buttons (the site's `--mono`, loaded from Google Fonts by the site). Colours from the site CSS: warm paper #f3eee4 stage, brown ink #2a241c, dim #7a7064, signal orange #e2581a (the floor's SIGNAL colour), ok green #2f7a3e. Shot 6 uses the site's own dark theme, #0b0c0e with #e7e7e3 ink. Surfaces are flat: paper cards with a 2 px rule in the site's 12 % ink mix, buttons as the site's dark brown rounded rectangles. The picture is the floor of machines itself, drawn with the site's own rules (22 px step, blocks of 8 by 5 with aisles).

## House-look check
No caption pill: each heading is set left-aligned in Leverage Press at 104 to 120 px. The stage stays warm paper and changes once, to the site's dark theme for the night shot. Nothing counts up from 0. Only the ending is centred. Logo swap test: the floor of machines is Leverage's own hero animation and the cards show its own machine sizes, harnesses and price, so the film does not fit another company.

## Shot Breakdown (Opening / Body / Ending)

### Shot 1 (Opening, 0.00 to 2.80 s)
- **Role:** opening
- **Caption:** "The fastest startups run on Leverage."
- **Site source:** Hero headline on leverage.computer, hero floor canvas ("Each square is a machine")
- **Recipe:** `kinetic-statement` over the site's floor of machines
- **Camera-lock:** none (frame 0 shows the line and the floor; the floor squares change brightness only)
- **Sound cues:** `asmr-air` at 0.05 s

### Shot 2 (Body, 2.80 to 5.60 s)
- **Role:** body
- **Beats:** 2.80 s heading lands and one square lights, 3.30 s machine card pops, 3.75 s terminal row, 3.95 s browser row, 4.15 s disk row
- **Caption:** "Every agent gets its own machine."
- **Site source:** leverage.computer: "Inside it, every agent gets its own machine." leverage.computer/compute: "Every VM has a terminal, a browser and a persistent disk." and "Standard (2 CPU, 4 GB)"
- **Recipe:** `agent-team-panels--pop-card-with-soft-overshoot` with `list-stagger`
- **Camera-lock:** 2.80 s to 5.60 s (no camera move)
- **Sound cues:** `asmr-pop` at 3.30 s

### Shot 3 (Body, 5.60 to 8.40 s)
- **Role:** body
- **Beats:** 5.60 s heading lands, 6.00 s first card, 6.12 s second card, 6.24 s third card, 6.60 s work moves through each card's machines
- **Caption:** "Claude Code, Codex and Grok Build, side by side."
- **Site source:** leverage.computer: "Claude Code, Codex and Grok Build run side by side, on your plans or ours."
- **Recipe:** `agent-team-panels--pop-card-with-soft-overshoot` with `list-stagger`
- **Camera-lock:** 5.60 s to 8.40 s (no camera move)
- **Sound cues:** `asmr-toast` at 6.00 s

### Shot 4 (Body, 8.40 to 11.20 s)
- **Role:** body
- **Beats:** 8.40 s heading and gateway card land, 8.80 s read call runs, 9.10 s send call waits for a person, 9.20 s cursor travels, 10.15 s press on Approve, 10.21 s state turns Approved
- **Caption:** "A person approves what matters."
- **Site source:** leverage.computer: "Every call to your tools goes through one gateway, and a person approves what matters." leverage.computer/governance: "By default, reads run. Sends, deletes and deploys wait for a person." and "Approve ... or deny."
- **Recipe:** `screen-with-cursor-tour` with `agent-team-panels--cursor-arrives-settles-presses`
- **Camera-lock:** 8.40 s to 11.20 s (0.0 px locked: only the cursor, the rows and the button move)
- **Sound cues:** `asmr-click` at 10.18 s

### Shot 5 (Body, 11.20 to 14.00 s)
- **Role:** body
- **Beats:** 11.20 s heading lands, 11.65 s folder card pops, 11.90 s instructions row, 12.10 s memory row, 12.30 s skills row, 12.90 s commit line
- **Caption:** "Every file, skill and decision lives in Git."
- **Site source:** leverage.computer: "Every file, skill and decision lives in Git." leverage.computer/git: "Each folder holds instructions (AGENTS.md), memory, skills and documents." and "Every completed agent turn is committed to its session branch."
- **Recipe:** `list-stagger` with `agent-team-panels--pop-card-with-soft-overshoot`
- **Camera-lock:** 11.20 s to 14.00 s (no camera move)
- **Sound cues:** `asmr-pop` at 11.65 s

### Shot 6 (Body, 14.00 to 16.80 s)
- **Role:** body
- **Beats:** 14.00 s dark stage and heading land, 14.45 s automation card pops, 15.30 s price line lands
- **Caption:** "It keeps working while you sleep."
- **Site source:** leverage.computer: "And the computer keeps working while you sleep." leverage.computer/automations: "At 09:00 on weekdays it writes the standup digest." Pricing: "$0.50 per agent hour, and nothing while it sleeps."
- **Recipe:** `kinetic-statement` with `agent-team-panels--pop-card-with-soft-overshoot`
- **Camera-lock:** 14.00 s to 16.80 s (no camera move)
- **Sound cues:** `asmr-toast` at 14.45 s

### Shot 7 (Ending, 16.80 to 20.00 s)
- **Role:** ending
- **Caption:** "The AI-native operating system for startups." + leverage.computer
- **Site source:** Real mark from leverage.computer/icon.svg, brand name set in Leverage Press as in the site header, the site's own tagline from the footer
- **Recipe:** `ending-logo-part-dock`
- **Camera-lock:** approved stage pull-back 1.08 -> 1.00 (16.80 to 17.80 s inOutSine), then still
- **Sound cues:** `asmr-chime` at 16.80 s

## Caption-Only Test (Sound Off)
1. "The fastest startups run on Leverage."
2. "Every agent gets its own machine."
3. "Claude Code, Codex and Grok Build, side by side."
4. "A person approves what matters."
5. "Every file, skill and decision lives in Git."
6. "It keeps working while you sleep."
7. "The AI-native operating system for startups." + `leverage.computer`

Confirm: the seven lines tell the whole story with sound off, and none uses a decorative middle dot. **YES.**
