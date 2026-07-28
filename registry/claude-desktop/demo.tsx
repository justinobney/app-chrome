import ClaudeDesktop, { type ChatTurn, type CoworkPanel } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Fixtures are deliberately *aspirational*: they should show an audience what
 * leverage looks like, not what one person's Saturday looks like. Every recent
 * is a piece of real operating work — the kind of thing a viewer wishes they
 * had an answer to — and the conversation lands an insight rather than
 * completing an errand.
 *
 * Rule of thumb when swapping these: if a line would be boring on a slide, it
 * is boring here too.
 */
export const sampleRecents = [
  "What's actually driving churn",
  "Q3 board narrative",
  "Pricing experiment design",
  "Customer interview synthesis",
  "Competitive teardown — three vendors",
  "Onboarding drop-off analysis",
  "Runway under two hiring plans",
  "Positioning: what we actually sell",
  "Support themes, last 30 days",
  "Partner integration scoping",
  "Weekly operating review prep",
  "Roadmap tradeoffs for Q4",
];

export const sampleTurns: ChatTurn[] = [
  {
    role: "user",
    text: "We lost 12 accounts last quarter. Can you find what they had in common?",
  },
  {
    role: "assistant",
    blocks: [
      {
        kind: "thinking",
        text: "Analysed the churned cohort for shared onboarding and usage signals",
      },
      {
        kind: "text",
        text: "Pulled all twelve. Eleven never finished the second onboarding step — connecting a data source — and all eleven churned within 40 days of signup.",
      },
      { kind: "tool", text: "Ran 3 queries, read 12 account records" },
      {
        kind: "text",
        text: "The twelfth is different: high usage for five months, then a champion left. That one's a relationship loss, not a product one — worth separating in how you report this.",
      },
      {
        kind: "text",
        text: "The signal is sharp enough to act on. Accounts that connect a source in week one retain at 89%; those that don't retain at 31%.",
      },
      {
        kind: "artifact",
        title: "churn-cohort-analysis",
        meta: "Spreadsheet · CSV",
        action: "Open",
      },
    ],
  },
  {
    role: "user",
    text: "What would it take to catch that earlier?",
  },
  {
    role: "assistant",
    blocks: [
      { kind: "thinking", text: "Designed an early-warning trigger from the existing signal" },
      {
        kind: "text",
        text: "You already have the data. An account with no connected source by day 7 is the whole alert — no model needed. That's roughly 30 accounts in the current cohort.",
      },
    ],
  },
];

export const sampleCowork: CoworkPanel = {
  progress: "4 of 4",
  outputs: [
    { name: "Board-Narrative-Q3.md", kind: "md" },
    { name: "metrics-summary.csv", kind: "csv" },
    { name: "retention-appendix.md", kind: "md", inFolder: true },
    { name: "open-questions.md", kind: "md", inFolder: true },
  ],
  context: ["quarterly-review"],
};

export const demo: Demo = {
  stageWidth: 1060,
  knobs: [
    { name: "state", label: "State", type: "select", options: ["conversation", "empty", "cowork"], default: "conversation" },
    { name: "showModeToggle", label: "Chat/Cowork toggle", type: "boolean", default: false },
    { name: "height", label: "Height", type: "number", min: 480, max: 820, step: 20, default: 640 },
  ],
  render: (v) => {
    const state = v.state as string;
    const isCowork = state === "cowork";
    const isEmpty = state === "empty";
    return (
      <ClaudeDesktop
        height={v.height as number}
        conversationTitle={
          isEmpty
            ? undefined
            : isCowork
              ? "Q3 board narrative"
              : "What's actually driving churn"
        }
        turns={isEmpty ? [] : sampleTurns}
        mode={isCowork ? "cowork" : "chat"}
        showModeToggle={(v.showModeToggle as boolean) || isEmpty}
        placeholder={isEmpty ? "Type / for skills" : "Write a message…"}
        cowork={isCowork ? sampleCowork : undefined}
        notice={
          isCowork
            ? "Automatically approve is on. Claude runs on its own and pauses if anything looks unsafe."
            : undefined
        }
        pinned={["Q3 board narrative"]}
        recents={sampleRecents}
        user={{ name: "Alex", plan: "Max", initials: "AM" }}
      />
    );
  },
};
