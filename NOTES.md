# Notes — Best AI Video Formula for Animation

## What the entry is

`main.ts` (Node 22, no dependencies, no network, no randomness) writes one
formula text to `/output/entry.txt`: 978 characters, 990 bytes — inside the
gate of 1–1000 characters. Two runs produce byte-identical output.

## How the formula maps to the judging criteria

1. **Full formula** — a fill-in prompt template, a 6-step workflow
   (template → character lock → tool chain → settings → sound lock →
   scene handoff), named tools (Midjourney, Runway Gen-4 / Kling 2.1,
   ElevenLabs, CapCut), exact settings, and per-scene prompts.
2. **Character lock** — a character sheet (small orange tabby, big green
   eyes, blue knitted scarf), fixed seed 4242, and the `milo.png`
   reference image carried into every scene, with a per-scene
   eyes/scarf check and a redo-on-drift rule.
3. **Sound lock** — one ElevenLabs voice per character (Milo: warm young
   male, stability 0.5), a soft-rain SFX loop, a piano score at 70 BPM
   reusing the same stems in every scene, mixed to −14 LUFS.
4. **Quality lock** — 9:16, 1080×1920, 24fps, Pixar-style 3D, soft warm
   light, motion 5/10, 5-second clips.
5. **Clear and repeatable** — concrete tools, numbers, and step order a
   different creator can rerun tomorrow, with the formula applied scene
   by scene to the published example story (lantern unlit → lantern
   glowing gold → sharing the light under one umbrella), plus a
   last-frame handoff so consistency carries from one scene to the next.

## Design choices

- Density over length: every clause earns its place against one of the
  five criteria; nothing is filler, since length for its own sake does
  not count.
- The character block is declared once in the template and never
  rewritten per scene — that is the single most common source of drift,
  so the formula forbids it explicitly.
- The handoff step (last frame → first frame + reference of the next
  scene) is what keeps the sequence coherent across scene boundaries,
  not just within a scene.
