import { Calendar, Users, CheckSquare, MessageSquare, Database, Headphones } from "lucide-react";
import SkillFile, { type SkillTool, type SkillLine } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const sampleTools: SkillTool[] = [
  { key: "calendar", label: "Google Calendar", color: "blue", Icon: Calendar },
  { key: "crm", label: "Clay CRM", color: "purple", Icon: Users },
  { key: "linear", label: "Linear", color: "indigo", Icon: CheckSquare },
  { key: "fireflies", label: "Fireflies", color: "amber", Icon: MessageSquare },
  { key: "vault", label: "Obsidian Vault", color: "violet", Icon: Database },
  { key: "tts", label: "ElevenLabs", color: "pink", Icon: Headphones },
];

export const startDaySkill: SkillLine[] = [
  { text: "Start Day Briefing", level: "h1" },
  { text: "" },
  { text: "1. Get Current Time & Context", level: "h2" },
  { text: "Fetch current time and determine week number", tools: ["calendar"] },
  { text: "Calculate daily and weekly file paths" },
  { text: "" },
  { text: "2. Weekly Dashboard (Monday only)", level: "h2" },
  { text: "Check if weekly file exists", tools: ["vault"] },
  { text: "Create dashboard with priorities structure", tools: ["vault"] },
  { text: "Pull week events for priority planning", tools: ["calendar"] },
  { text: "" },
  { text: "3. Today's Calendar", level: "h2" },
  { text: "Fetch today's events", tools: ["calendar"] },
  { text: "Filter noise (Focus Time, Lunch, BLOCK:…)" },
  { text: "Flag external meetings for prep" },
  { text: "" },
  { text: "4. Contact Enrichment", level: "h2" },
  { text: "For external meetings, look up attendees", tools: ["crm"] },
  { text: "Pull recent interactions (last 30 days)", tools: ["crm"] },
  { text: "Cross-reference with vault entities", tools: ["vault", "crm"] },
  { text: "" },
  { text: "5. Task Integration", level: "h2" },
  { text: "Fetch assigned issues", tools: ["linear"] },
  { text: "Group by: Due Today, Due This Week, High Priority" },
  { text: "" },
  { text: "6. Overnight Activity", level: "h2" },
  { text: "Check for unprocessed transcripts", tools: ["fireflies"] },
  { text: "Deduplicate (keep longest per meeting)" },
  { text: "" },
  { text: "7. Synthesise & Output", level: "h2" },
  { text: "Write daily file", tools: ["vault"] },
  { text: "Create and play audio brief", tools: ["tts"] },
];

export const demo: Demo = {
  stageWidth: 860,
  knobs: [
    { name: "showRail", label: "Tools rail", type: "boolean", default: true },
    { name: "bodyHeight", label: "Body height", type: "number", min: 200, max: 560, step: 20, default: 400 },
  ],
  render: (v) => (
    <SkillFile
      filename="daily-briefing.md"
      lines={startDaySkill}
      tools={sampleTools}
      showRail={v.showRail as boolean}
      bodyHeight={v.bodyHeight as number}
    />
  ),
};
