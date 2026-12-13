<div align="center">

# Distinct UI

**Invents expressive interface concepts and turns one into a working product.**

[Install](#installation) · [Explore demos](#demos) · [How to use](#how-to-use)

[![Latest release](https://img.shields.io/github/v/release/amurapan/distinct-ui?label=release&color=4d55d9)](https://github.com/amurapan/distinct-ui/releases/latest)
[![Open demos](https://img.shields.io/badge/demo-Vercel-black?logo=vercel)](https://distinct-ui.vercel.app/sdvig/?lang=en)
[![Codex](https://img.shields.io/badge/Codex-supported-111111?logo=openai&logoColor=white)](https://developers.openai.com/codex/skills/)
[![Claude Code](https://img.shields.io/badge/Claude_Code-supported-d97757?logo=claude&logoColor=white)](https://code.claude.com/docs/en/skills)

</div>

## Demos

<table>
<tr>
<td width="50%" valign="top">
<a href="https://distinct-ui.vercel.app/sdvig/?lang=en"><img src="previews/sdvig.jpg" alt="Sdvig postcard: a snow leopard over Almaty in two print colors" width="100%"></a>
<h3><a href="https://distinct-ui.vercel.app/sdvig/?lang=en">Sdvig · risograph studio</a></h3>
<p>Shift an ink layer, choose its color, flip the card and write a note. Save the finished piece as a print-ready PDF.</p>
</td>
<td width="50%" valign="top">
<a href="https://distinct-ui.vercel.app/sound/?lang=en"><img src="previews/sound.jpg" alt="A cable car moves over the mountains while the audio plays" width="100%"></a>
<h3><a href="https://distinct-ui.vercel.app/sound/?lang=en">Three Sounds of Almaty · portfolio</a></h3>
<p>Play a track: its cable car moves through a mountain landscape. Each piece has a scene of its own.</p>
</td>
</tr>
</table>

## Installation

Install the skill for Codex and Claude Code with one command from your project directory:

```sh
npx skills add amurapan/distinct-ui --skill distinct-ui --agent codex claude-code
```

For one agent, keep just its name after `--agent`. The command adds the skill files to your project. You do not need to install the demos.

<details>
<summary>Manual installation</summary>

Copy the entire [`skills/distinct-ui`](skills/distinct-ui) folder into either location:

- Codex — `.agents/skills/distinct-ui/`
- Claude Code — `.claude/skills/distinct-ui/`

</details>

## How to use

Use `$distinct-ui` in Codex or `/distinct-ui` in Claude Code.

For example, ask it to build a site:

> Build a website for a film camera repair shop. Show before-and-after repair photos and help visitors book a repair. Develop several distinct concepts, choose one and implement it.

Or ask for ideas only:

> Suggest three concepts for my portfolio. Describe the first thing I would see and what I could do. No code yet.

For each new task, the skill reviews its requirements, develops distinct creative directions, selects one and builds the interface. When browser tools are available, it checks the main interaction.

### Make it yours

Share examples you like and explain what works for you. You can save preferences for future projects in a `UI-PREFERENCES.md` file at your project root. For example, “Show me when both people are free in the schedule. Lead a concert page with the feeling of the venue.”

## About

Both demos are fictional. The postcard uses an AI-generated illustration. The sound portfolio was developed in a separate context, using music generated for the demo. Results depend on the prompt and the available tools.

The demo sources are in [`demos/`](demos/). To run them locally, use `npx serve demos` and open `/sdvig/` or `/sound/`. Your local server needs HTTP Range support for audio seeking.

**The repository license is yet to be chosen.** Caveat, Onest and Unbounded each have their own license in [`demos/sdvig/fonts/`](demos/sdvig/fonts/).
