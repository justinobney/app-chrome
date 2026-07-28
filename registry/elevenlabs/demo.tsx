import ElevenLabs, { type VoiceSetting, type GeneratedClip } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The studio generating the morning brief the rest of the deck plays back —
 * `audio-briefing` / `media-player` are the output, this is the source. The
 * script is the brief itself, so the pieces line up.
 */
export const sampleText = `Good morning. Three meetings today — two need prep.

The one that matters is Northwind at eleven. Sarah owns reporting and feels the six-hours-a-Friday pain directly; Marcus signs off but wants integration specifics first.

The only thing that can slip today is the one-pager to Marcus. Everything else is already committed.`;

export const sampleSettings: VoiceSetting[] = [
  { label: "Stability", value: 0.45 },
  { label: "Similarity", value: 0.75 },
  { label: "Style", value: 0.3 },
  { label: "Speed", value: 0.5 },
];

export const sampleClips: GeneratedClip[] = [
  { label: "brief-friday", duration: "0:14", seed: 7 },
  { label: "brief-friday-v2", duration: "0:13", seed: 23 },
];

export const demo: Demo = {
  stageWidth: 960,
  knobs: [
    { name: "generating", label: "Generating", type: "boolean", default: false },
    { name: "showClips", label: "Generated clips", type: "boolean", default: true },
    { name: "stability", label: "Stability %", type: "number", min: 0, max: 100, step: 5, default: 45 },
    { name: "height", label: "Height", type: "number", min: 460, max: 820, step: 20, default: 620 },
  ],
  render: (v) => {
    const settings: VoiceSetting[] = [
      { label: "Stability", value: (v.stability as number) / 100 },
      ...sampleSettings.slice(1),
    ];
    return (
      <ElevenLabs
        height={v.height as number}
        name="Day Start — morning brief"
        text={sampleText}
        voiceName="Aria"
        voiceTags={["Calm", "Narration", "American"]}
        model="Multilingual v2"
        settings={settings}
        clips={v.showClips ? sampleClips : []}
        generating={v.generating as boolean}
      />
    );
  },
};
