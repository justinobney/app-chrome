import HeyGen, { type Scene } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * An avatar delivering the same pilot update the deck keeps circling — a video
 * the founder generated instead of recording, to send to the Northwind champion.
 */
export const sampleScenes: Scene[] = [
  { label: "Intro", seconds: 6, active: true },
  { label: "Pilot recap", seconds: 12 },
  { label: "Next steps", seconds: 8 },
  { label: "Close", seconds: 4 },
];

export const demo: Demo = {
  stageWidth: 940,
  knobs: [
    {
      name: "aspect", label: "Format", type: "select",
      options: ["16:9", "9:16", "1:1"], default: "16:9",
    },
    { name: "generating", label: "Generating", type: "boolean", default: false },
    { name: "showScenes", label: "Scene strip", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 460, max: 820, step: 20, default: 620 },
  ],
  render: (v) => (
    <HeyGen
      height={v.height as number}
      projectTitle="Northwind — pilot kickoff"
      script="Hi Marcus — quick update on where the pilot stands and the two things I need from your team to get started."
      avatarName="Alex Morgan"
      avatarColor="violet"
      voiceName="Aria · Confident"
      aspect={v.aspect as "16:9"}
      scenes={v.showScenes ? sampleScenes : []}
      duration="0:30"
      generating={v.generating as boolean}
    />
  ),
};
