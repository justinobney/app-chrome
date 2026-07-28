import MeetingRecap, {
  type InsightChip, type SentimentRow, type SpeakerStat,
  type SummaryPoint, type NoteBlock, type TranscriptTurn,
} from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Aspirational fixture — a meeting whose recap is worth reading. The summary
 * lands decisions and a number, not "we discussed the roadmap". See the
 * fixtures note in CLAUDE.md.
 */

export const sampleFilters: InsightChip[] = [
  { label: "Questions", count: 18, color: "rose" },
  { label: "Tasks", count: 6, color: "amber" },
  { label: "Metrics", count: 27, color: "blue" },
  { label: "Dates", count: 12, color: "emerald" },
];

export const sampleSentiments: SentimentRow[] = [
  { label: "Neutral", percent: 41, color: "rose" },
  { label: "Positive", percent: 53, color: "blue" },
  { label: "Negative", percent: 6, color: "amber" },
];

export const sampleSpeakers: SpeakerStat[] = [
  { name: "Priya Raman", color: "emerald", wpm: 224, talktime: 61 },
  { name: "Alex Morgan", color: "violet", wpm: 205, talktime: 39 },
];

export const sampleSummary: SummaryPoint[] = [
  {
    lead: "Decision",
    text: "Enterprise tier moves to seat-based pricing on 1 Oct. Usage add-ons stay metered.",
  },
  {
    lead: "Churn signal",
    text: "Every account lost last quarter had fewer than three active seats in month two — onboarding, not price.",
  },
  {
    lead: "Packaging",
    text: "Audit log and SSO move down into Team; they were blocking mid-market deals and cost nothing to serve.",
  },
  {
    lead: "Open objection",
    text: "Support has no answer yet for accounts that pre-paid annually at the old rate.",
  },
  {
    lead: "Next step",
    text: "Priya models the migration on the top 40 accounts before the board pre-read on Friday.",
  },
];

export const sampleNotes: NoteBlock[] = [
  {
    heading: "Why seat-based wins",
    body: "Metered pricing made revenue unforecastable and punished the exact behaviour we want — inviting the rest of the team. Seats are legible to a buyer and stable to model, and the usage add-on keeps the upside on heavy accounts.",
  },
  {
    heading: "The onboarding finding",
    body: "Pulling the churn cohort apart by seat count made the pattern obvious: price sensitivity was a story we told ourselves. Accounts that reached three active seats in month two renewed at 94%.",
  },
];

export const sampleTranscript: TranscriptTurn[] = [
  {
    speaker: "Priya Raman", color: "emerald", time: "00:00",
    text: "I pulled every account we lost last quarter and sorted them by seat count instead of by plan. The picture changes completely.",
  },
  {
    speaker: "Alex Morgan", color: "violet", time: "00:23",
    text: "Changes how?",
  },
  {
    speaker: "Priya Raman", color: "emerald", time: "00:27",
    text: "Every single one was under three active seats by the end of month two. Not one of them churned on a pricing conversation.",
  },
  {
    speaker: "Alex Morgan", color: "violet", time: "00:46",
    text: "So we've been discounting to fix an onboarding problem.",
  },
  {
    speaker: "Priya Raman", color: "emerald", time: "00:52",
    text: "For about three quarters, yes. And the discount made the forecast worse without moving retention at all.",
  },
  {
    speaker: "Alex Morgan", color: "violet", time: "01:11",
    text: "Then let's stop. Seat-based on the first of October, and put the onboarding fix in front of the board instead.",
  },
];

export const demo: Demo = {
  stageWidth: 1240,
  knobs: [
    { name: "showSidebar", label: "Insights rail", type: "boolean", default: true },
    { name: "showTranscript", label: "Transcript panel", type: "boolean", default: true },
    { name: "showPlayer", label: "Player bar", type: "boolean", default: true },
    { name: "showTrackers", label: "Topic-tracker empty state", type: "boolean", default: true },
    {
      name: "accent", label: "Accent", type: "select",
      options: ["purple", "blue", "emerald", "orange", "rose"], default: "purple",
    },
    { name: "height", label: "Height", type: "number", min: 480, max: 900, step: 20, default: 660 },
  ],
  render: (v) => (
    <MeetingRecap
      height={v.height as number}
      accent={v.accent as "purple"}
      breadcrumb="#My Meetings"
      title="Pricing Review — Enterprise Tier"
      owner="Alex Morgan"
      ownerColor="violet"
      meta="Jul 14 2026, 1:10 PM · English (Global)"
      viewers="3 Views"
      filters={sampleFilters}
      sentiments={sampleSentiments}
      speakers={sampleSpeakers}
      trackersEmpty={
        v.showTrackers
          ? "This meeting is not tracked yet, so no keywords are being counted."
          : undefined
      }
      summary={sampleSummary}
      notes={sampleNotes}
      transcript={sampleTranscript}
      position="00:00"
      duration="17:09"
      showSidebar={v.showSidebar as boolean}
      showTranscript={v.showTranscript as boolean}
      showPlayer={v.showPlayer as boolean}
    />
  ),
};
