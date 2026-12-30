---
name: distinct-ui
description: Invent distinct visual concepts for websites, apps, and portfolios, choose the strongest one, and implement it as a working UI. Also handles idea-only requests, redesigns that feel generic or AI-generated, and preference calibration from feedback. Skip for purely functional fixes.
---

# Distinct UI

Find an idea that visitors can see and experience directly in the interface. Carry it through to a working page whenever the user asks for design or implementation. Reply in the user's language.

## Match the requested output

- **"Invent and build," "make a website," open-ended redesign.** Choose a direction yourself and implement it in the project. Do not stop at a list of concepts, palette approval, or a text proposal.
- **"Give me ideas," "propose first," "no code yet."** Present distinct options and a clear recommendation. For each option, describe the exact opening frame, what the visitor does, and what they get out of it. Hold off on code until asked to build.
- **"Compare," "review," feedback.** Critique visible design decisions. When evaluating several rated examples, follow [feedback calibration](references/calibration.md). For targeted edits, preserve everything outside the request.

## Gather the real material

Inspect the existing screen, content, style, key data, and available assets. Respect explicit requirements and `UI-PREFERENCES.md` at the project root if it exists. A fresh instruction always overrides an older preference.

Identify the primary action, audience, hard constraints, and remaining freedom. Look for an observation that belongs specifically to this project. What does the author actually do by hand? What choice is difficult for a buyer? What detail of time, language, place, or material can be shown directly? If the brief is open-ended, pick plausible specifics for the prototype and note your assumption. Never invent achievements, testimonials, or facts about a real client.

## Develop distinct concepts

For an open creative task, sketch at least three short concepts. Internal notes are enough when the user expects a finished build. For a constrained screen, explore only the flexible area. Preserve an already strong idea if one is given.

1. Start from different foundations. One direction can grow out of the material itself, another out of a visitor decision, and a third out of an unexpected authorial perspective. Consider static composition as well. Motion belongs when it reveals something.
2. For each concept, picture the opening frame, the next action, and what the visitor takes away. Name what needs to be made and how to build it with available tools. Words like "retro," "brutalism," "editorial font," or "3D" do not describe a concept on their own.
3. Mentally strip away color and visual effects. If all options collapse into the same layout, content, and action, replace the duplicates. If you get stuck, read [concept prompts](references/ideas.md).
4. Pick a direction based on its tie to the subject, clarity of the opening frame, usefulness, and achievable craft. If a familiar template wins only because it feels easier to build, prototype the riskiest fragment of the stronger idea at real size first. If it fails, simplify the technique or move to the next concept.

## Make the idea visible

- Start with the piece that justifies the concept. Build the real centerpiece object or interaction and test it before filling out secondary sections. Never replace the main material with a placeholder, random image, or explanatory paragraph.
- Carry the idea through connected decisions. Layout, copy, navigation, illustration, typography, and behavior should reinforce one another. Show character in the default state, including on mobile without hover. Keep the path to the primary goal short and obvious.
- If the author already has material, preserve their voice and real work. For a new project, create the missing elements using the tools available. Use real geometry, data, audio, or typography where the concept depends on them. Do not copy the signature device of a specific reference verbatim.
- In functional product UIs, look for originality in useful connections between views, sharper language, or a better way to compare and decide. Keep familiar forms, cards, and icons where they actually help. Check icon weight and legibility at working size, semantic color usage, units, and time periods. Remove repetition and filler greetings.
- Preserve the existing stack, features, and constraints. Do not deploy or publish externally during a local implementation task.

## Verify it live

Open the result in a browser when available. Inspect the opening frame and the state after the primary action on both wide and narrow screens. Check keyboard and touch input, feedback, repeat actions, exit flows, and reduced-motion behavior where relevant. If the page promises a file export, audio playback, or another output, verify the actual artifact. Fix issues and re-check.

Mentally hide any explanation of the project. Is the idea still visible? What disappears if you remove the central device? If nothing important changes, return to the composition or interaction. When in doubt, ask whether the same page could pass for a different author in the same field just by swapping the name.

In your reply, show the finished work, state the core idea in one sentence, and suggest what to try. Note limitations and anything you could not verify. Do not promise objective uniqueness or guaranteed viewer reaction.
