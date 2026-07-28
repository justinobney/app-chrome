import MediaPlayer, { type QueueTrack } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The player is playing a podcast the agent generated overnight — the consumer
 * payoff of the same pipeline the rest of the deck builds. The queue is the rest
 * of the week's generated audio, so it reads as "this happens every day".
 */
export const sampleQueue: QueueTrack[] = [
  { title: "Your morning brief — Friday", meta: "Generated · 6:00 AM · 4 min", active: true, badge: "AI" },
  { title: "Northwind pilot — deep dive", meta: "Generated · yesterday · 9 min", badge: "AI" },
  { title: "The churn cohort finding", meta: "Priya's analysis, narrated · 6 min", badge: "AI" },
  { title: "Board pre-read — Q3 narrative", meta: "Generated · Wed · 12 min", badge: "AI" },
  { title: "Deep Focus", meta: "Playlist · 2h 14m" },
];

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    {
      name: "artwork", label: "Artwork", type: "select",
      options: ["aurora", "ember", "slate", "moss"], default: "aurora",
    },
    { name: "playing", label: "Playing", type: "boolean", default: true },
    { name: "progress", label: "Progress %", type: "number", min: 0, max: 100, step: 5, default: 35 },
    { name: "showQueue", label: "Queue", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["emerald", "purple", "blue", "orange", "rose"], default: "emerald",
    },
    { name: "height", label: "Height", type: "number", min: 440, max: 720, step: 20, default: 560 },
  ],
  render: (v) => (
    <MediaPlayer
      height={v.height as number}
      accent={v.accent as "emerald"}
      artwork={v.artwork as "aurora"}
      eyebrow="PODCAST · GENERATED TODAY"
      title="Your morning brief — Friday"
      subtitle="Day Start · 4 min · narrated by ElevenLabs"
      elapsed="1:24"
      duration="4:02"
      progress={(v.progress as number) / 100}
      playing={v.playing as boolean}
      queue={v.showQueue ? sampleQueue : []}
    />
  ),
};
