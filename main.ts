// Best AI Video Formula for Animation — Lock Character, Sound & Quality
// Deterministic entry writer: writes one formula text to /output/entry.txt.
// Node 22, no dependencies, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const HEAD =
  "FORMULA — Milo the Orange Cat and the Rain Lantern.\n" +
  'TEMPLATE: "[STYLE] [CHARACTER] [ACTION] in [SETTING], [LIGHT], [CAMERA], [MOTION], seed 4242, ref milo.png" — fill per scene, never rewrite it.\n' +
  "CHARACTER LOCK: sheet — small orange tabby, big green eyes, blue knitted scarf; seed 4242 fixed; milo.png in every prompt; check eyes/scarf, redo on drift.\n" +
  "CHAIN: Midjourney stills → Runway Gen-4/Kling 2.1 video → ElevenLabs voice → CapCut edit.\n";

const TAIL =
  "SETTINGS: 9:16, 1080x1920, 24fps, Pixar-style 3D, soft warm light, motion 5/10, 5s clips.\n" +
  "SOUND LOCK: one ElevenLabs voice per character (Milo: warm young male, stability 0.5); soft-rain SFX loop; piano 70 BPM, same stems every scene; mix -14 LUFS.\n" +
  "SCENES: 1 Milo walks in gentle rain, lantern unlit. 2 Lantern glows warm gold, rain turns to sparkles. 3 Milo shares the light with friends under one big umbrella.\n" +
  "HANDOFF: end each scene on its last frame; reuse as first frame + ref next scene; keep seed, voice, style, music identical.";

const ENTRY = HEAD + TAIL;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
