import VoiceOrb from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The founder talking to the assistant on the way to the meeting — the spoken
 * form of the same brief the rest of the deck shows on screen and in audio.
 */
const TRANSCRIPT: Record<string, string> = {
  idle: "",
  listening: "what do I actually need to know before the eleven o'clock?",
  thinking: "",
  speaking: "Northwind pilot review. The one thing on you is the integration one-pager for Marcus.",
};

export const demo: Demo = {
  stageWidth: 560,
  knobs: [
    {
      name: "state", label: "State", type: "select",
      options: ["listening", "speaking", "thinking", "idle"], default: "listening",
    },
    { name: "showTranscript", label: "Live transcript", type: "boolean", default: true },
    { name: "pulse", label: "Breathing animation", type: "boolean", default: false },
    { name: "size", label: "Orb size", type: "number", min: 120, max: 240, step: 10, default: 180 },
    { name: "height", label: "Height", type: "number", min: 340, max: 620, step: 20, default: 440 },
  ],
  render: (v) => {
    const state = v.state as string;
    return (
      <VoiceOrb
        state={state as "listening"}
        size={v.size as number}
        height={v.height as number}
        pulse={v.pulse as boolean}
        transcript={v.showTranscript ? TRANSCRIPT[state] || undefined : undefined}
      />
    );
  },
};
