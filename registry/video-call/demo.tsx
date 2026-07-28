import VideoCall, { type Participant } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The bot is deliberately last in the list and named like software, not like a
 * person — "Meeting Notetaker", not "Fred". A slide about AI in meetings is
 * clearer when the audience can see which square is not a human.
 */
export const sampleParticipants: Participant[] = [
  { name: "Alex Morgan", color: "violet", self: true, note: "Host" },
  { name: "Priya Raman", color: "emerald", speaking: true, note: "Speaking" },
  { name: "Dana Chen", color: "amber", muted: true },
  { name: "Marcus Webb", color: "blue", muted: true },
  { name: "Meeting Notetaker", bot: true, note: "Recording · transcribing" },
];

export const demo: Demo = {
  stageWidth: 980,
  knobs: [
    { name: "showPeoplePanel", label: "People panel", type: "boolean", default: true },
    { name: "recording", label: "Recording pill", type: "boolean", default: true },
    { name: "showBot", label: "Notetaker bot in call", type: "boolean", default: true },
    {
      name: "spotlight", label: "Spotlight", type: "select",
      options: ["Grid", "Priya Raman", "Meeting Notetaker"], default: "Grid",
    },
    { name: "height", label: "Height", type: "number", min: 400, max: 760, step: 20, default: 560 },
  ],
  render: (v) => {
    const participants = v.showBot
      ? sampleParticipants
      : sampleParticipants.filter((p) => !p.bot);
    return (
      <VideoCall
        height={v.height as number}
        meetingName="Pricing Review — Enterprise Tier"
        meetingCode="qtr-pxbd-nvs"
        elapsed="24:18"
        recording={v.recording as boolean}
        participants={participants}
        spotlight={v.spotlight === "Grid" ? undefined : (v.spotlight as string)}
        showPeoplePanel={v.showPeoplePanel as boolean}
      />
    );
  },
};
