import ClaudeDesignCanvas, { type RailBlock } from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * The conversation is the deck being built — the real Ignite 2026 talk, whose
 * source lives at `experiments/ignite-2026-talk`. Kept deliberately sparse:
 * short blocks with air between them read at slide distance, long paragraphs
 * don't.
 */
export const sampleRail: RailBlock[] = [
  {
    kind: "quote",
    text: "**7 \u00b7 A Skill**\n> `THAT THING I JUST RAN?`\n> **It's a text file.**",
  },
  { kind: "tool", text: "Reading" },
  {
    kind: "text",
    text: "Swapped the order. The win lands before the definition \u2014 /day-start runs on slide 6 with the SKILL pill unexplained, then slide 7 reveals what it was.",
  },
  { kind: "tool", text: "Designing, Finishing up" },
  {
    kind: "text",
    text: "Twelve slides. The opening ladder is value before mechanism: Morning Problem \u2192 Just Asked \u2192 Connected \u2192 The Morning \u2192 A Skill.",
  },
  {
    kind: "bullets",
    items: [
      "**Win first** \u2014 the pill appears unexplained. That's the hook.",
      "**Reveal second** \u2014 anticlimactic on purpose.",
      "**The 11:00 ??? pays off** on Connected, not later.",
    ],
  },
  { kind: "edited", text: "Edited Ignite 2026 Talk.dc.html" },
];

/**
 * Artboards are slides from the deck the conversation is building, so the two
 * halves agree. Colour rhythm and the pill grammar are the real deck's:
 * filled cyan = SKILL (something the room could do Monday), outline = AGENT.
 */
function Slides() {
  return (
    <div className="space-y-6">
      <Artboard label="01 — TITLE · 1920 × 1080">
        <div className="bg-[#0d2b33] text-white px-7 py-9">
          <div className="text-[8px] tracking-[0.25em] text-cyan-300 mb-4">
            IGNITE 2026 · AI MARKETING SUMMIT
          </div>
          <div className="text-2xl font-bold leading-tight max-w-md">
            A Day in the Life of an AI-Enabled Founder
          </div>
          <div className="text-[9px] tracking-widest opacity-60 mt-5">
            ◈ obney.ai
          </div>
        </div>
      </Artboard>

      <Artboard label="06 — THE MORNING · 1920 × 1080">
        <div className="bg-[#f4f1ea] text-[#12222b] px-7 py-9">
          <div className="text-[8px] tracking-[0.25em] text-[#12222b]/50 mb-3">
            THE MORNING
          </div>
          <div className="text-xl font-bold leading-tight max-w-sm mb-5">
            Two words. The same briefing, every morning.
          </div>
          <span className="inline-block px-2.5 py-1 rounded-full bg-cyan-400 text-[#0d2b33] text-[10px] font-semibold tracking-wide">
            SKILL · /day-start
          </span>
        </div>
      </Artboard>

      <Artboard label="07 — A SKILL · 1920 × 1080">
        <div className="bg-[#0d2b33] text-white px-7 py-9">
          <div className="text-[8px] tracking-[0.25em] text-cyan-300 mb-3">
            THAT THING I JUST RAN?
          </div>
          <div className="text-2xl font-bold leading-tight mb-4">
            It's a text file.
          </div>
          <p className="text-xs opacity-75 max-w-sm">
            An SOP. Your play, in your playbook — written once, run every day.
          </p>
        </div>
      </Artboard>
    </div>
  );
}

function Artboard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[9px] tracking-widest text-muted-foreground mb-1.5">
        {label}
      </div>
      <div className="rounded overflow-hidden shadow-sm">{children}</div>
    </div>
  );
}

export const demo: Demo = {
  stageWidth: 1100,
  knobs: [
    { name: "showNotice", label: "Context notice", type: "boolean", default: true },
    { name: "compactActions", label: "Compact toolbar", type: "boolean", default: true },
    { name: "railWidth", label: "Rail width", type: "number", min: 300, max: 480, step: 20, default: 380 },
    { name: "height", label: "Height", type: "number", min: 480, max: 820, step: 20, default: 660 },
  ],
  render: (v) => (
    <ClaudeDesignCanvas
      height={v.height as number}
      railWidth={v.railWidth as number}
      chatTitle="Ignite 2026 Talk — slide pass"
      blocks={sampleRail}
      notice={
        v.showNotice
          ? {
              title: "Start a new chat to save 142k tokens of context",
              body: "Your project and files stay put. Claude will carry a summary of this chat into the new one.",
              actions: ["New chat", "Continue here"],
            }
          : undefined
      }
      designSystem="Obney AI Design System"
      compactActions={v.compactActions as boolean}
      canvasTitle="Ignite 2026 Talk"
      canvasMeta="12 slides"
      zoom="33%"
    >
      <Slides />
    </ClaudeDesignCanvas>
  ),
};
