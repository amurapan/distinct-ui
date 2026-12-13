# Distinct UI

[Русский](README.md) · [Skill](skills/distinct-ui/SKILL.md) · [Postcard](https://distinct-ui.vercel.app/sdvig/) · [Sound portfolio](https://distinct-ui.vercel.app/sound/) · [Download ZIP](https://github.com/amurapan/distinct-ui/releases/download/v0.1.0/distinct-ui.zip) · [Offline demos](https://github.com/amurapan/distinct-ui/releases/tag/v0.1.0)

A skill for Codex and Claude Code. It looks for something specific to the project, develops different ideas for the interface, picks one and builds it.

[![Two-color Almaty postcard with a snow leopard](previews/sdvig.jpg)](https://distinct-ui.vercel.app/sdvig/)

**[Sdvig](https://distinct-ui.vercel.app/sdvig/)** is a two-ink printing studio. Drag the sun. The rooftops and apples shift with it because they share the same ink. Pick your colors, sign the back and save both sides as a 15 × 10 cm PDF.

[![A gondola over the mountains moves during playback](previews/sound.jpg)](https://distinct-ui.vercel.app/sound/)

**[Three sounds of Almaty](https://distinct-ui.vercel.app/sound/)** is a sound designer’s portfolio. Play the first track and scrub the waveform. The gondola shows your position in the piece. The other recordings each have a different scene.

## Install

From a project directory with Node.js available, run the following command for both clients.

```sh
npx skills add amurapan/distinct-ui --skill distinct-ui --agent codex claude-code
```

For a single client, keep its name after `--agent`. For manual installation, copy the whole [skills/distinct-ui](skills/distinct-ui) folder into [`.agents/skills/` for Codex](https://developers.openai.com/codex/skills/) or [`.claude/skills/` for Claude Code](https://code.claude.com/docs/en/skills). The demos are separate. No MCP server is needed.

## Try it

Use `$distinct-ui` in Codex or `/distinct-ui` in Claude Code. The instructions are written in Russian and ask the agent to respond in your language.

> $distinct-ui Build a website for a film camera repair shop. We have photos of the same camera before and after a repair. Visitors need to identify a fault and book a repair. Explore different concepts, choose one and build it.

To pick a direction yourself, ask for ideas only.

> /distinct-ui Give me three concepts for my portfolio. Describe the opening view and the first interaction in each. No code yet.

## How it works

1. Separate fixed requirements from creative choices.
2. For open briefs, develop at least three directions. Compare the focal point, composition and visitor action.
3. Build the part that makes the concept work first. If the concept depends on hearing a piece, the audio needs to play.
4. When browser tools are available, test the main action, check wide and narrow screens and fix issues.

You can supply references and explain what worked for you. To reuse this feedback, keep an optional `UI-PREFERENCES.md` at your project root. A useful preference might be “For scheduling, show overlapping times immediately. For a concert page, lead with the atmosphere of the venue.” Keep private notes out of version control.

## About the demos

Both projects are fictional. The first uses an AI-generated illustration, with browser-based ink separation, lettering and file export. The second uses synthesized audio, programmatically drawn landscapes and an example contact address. The second brief ran in a separate context. These are two examples. Results depend on the brief, model and available tools.

Find the source in [demos](demos). To run locally, use `npx serve demos`, then open `/sdvig/` or `/sound/` at the printed address. Other local servers should support HTTP Range requests for MP3 seeking.

No project license has been selected yet. [Caveat, Onest and Unbounded](demos/sdvig/fonts) carry their own licenses.
