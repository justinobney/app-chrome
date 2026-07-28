import AudioBriefing, { type BriefingLine } from "./chrome";
import { ACCENT_NAMES, type ChromeAccent } from "../_shared/accent";
import type { Demo } from "../_shared/gallery";

export const sampleBriefing: BriefingLine[] = [
  { text: "Good morning! Here's your day at a glance.", at: 0 },
  { text: "", at: 800 },
  { text: "You have three events today:", at: 1200 },
  { text: "• 9:00 AM — Team Standup (30 min)", at: 2000, tone: "muted" },
  { text: "• 2:00 PM — Partner Discussion", at: 2800, tone: "muted" },
  { text: "• 5:00 PM — End of Day Review", at: 3600, tone: "muted" },
  { text: "", at: 4200 },
  { text: "Your 2pm is the big one today.", at: 4600 },
  { text: "You're meeting A. Rivera and J. Okafor.", at: 5400 },
  { text: "", at: 6000 },
  { text: "Quick context on Rivera:", at: 6400 },
  { text: "VP of Operations, focused on efficiency gains.", at: 7200, tone: "accent" },
  { text: "Last time, they mentioned weekly reporting takes 6 hours.", at: 8000 },
  { text: "", at: 8600 },
  { text: "Okafor is their Project Lead.", at: 9000, tone: "accent" },
  { text: "Technical — will want specifics on integration.", at: 9800 },
  { text: "", at: 10400 },
  { text: "One action item from your last meeting:", at: 10800, tone: "warn" },
  { text: "You committed to sending a proposal by end of week.", at: 11600 },
  { text: "", at: 12200 },
  { text: "Have a great day! ☕", at: 12600 },
];

export const demo: Demo = {
  stageWidth: 720,
  knobs: [
    { name: "showTranscript", label: "Transcript", type: "boolean", default: true },
    { name: "duration", label: "Duration (s)", type: "number", min: 3, max: 30, step: 1, default: 14 },
    { name: "seed", label: "Waveform seed", type: "number", min: 1, max: 20, step: 1, default: 1 },
    { name: "accent", label: "Accent", type: "select", options: ACCENT_NAMES, default: "orange" },
  ],
  render: (v) => (
    <AudioBriefing
      key={`${v.duration}-${v.seed}`}
      title="Daily Briefing"
      meta="Feb 15, 2026"
      lines={sampleBriefing}
      duration={(v.duration as number) * 1000}
      seed={v.seed as number}
      showTranscript={v.showTranscript as boolean}
      accent={v.accent as ChromeAccent}
    />
  ),
};
