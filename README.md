# app-chrome

Realistic **app-chrome mockups** for slide decks, vision sites, and demos —
recognisable app shells with content slots. shadcn-style copy-in, but for
"make this look like Obsidian / a terminal / a PR".

A component here is **chrome only**: the frame, the toolbar, the tab strip, the
list rows. It carries no scenario. The story you're telling goes in as props.

```
registry.json                the manifest — apps, interactivity, provenance
registry/_shared/accent.ts   the accent colour map every chrome reads from
registry/<name>/chrome.tsx   the component (this is what you copy)
registry/<name>/CONTRACT.md  props, interactivity, fidelity, harvest notes
registry/<name>/demo.tsx     fixture content + the gallery's live knobs
src/                         the gallery app (not part of any copy-in)
```

## Gallery

**Live: https://app-chrome.pages.dev** — browse every entry with its controls
without checking the repo out.

Locally:

```bash
bun install
./portless.sh      # → https://app-chrome.localhost   (preferred)
bun run dev        # → http://localhost:8092           (plain port)
```

`portless.sh` gives the gallery its own hostname so there's no port to remember
and no cookie/storage clash with the other local sites. 8092 is deliberate —
8080 obney · 8081 reasonstack · 8082 design · 8085 silo · 8090 brand ·
8091 reasonstack-ui.

Every entry has a page with live controls, so you can see what a chrome does
before you commit to it.

## Using one

1. Copy `registry/_shared/accent.ts` into your project once (if the chrome needs it —
   the contract says).
2. Copy `registry/<name>/chrome.tsx` next to your other components.
3. Restyle freely. **The props are the API; the classes are yours.**

Requires React 18, Tailwind 3.4, `lucide-react`, and a `cn` helper at
`@/lib/utils`. Uses only the shadcn standard CSS tokens — deliberately *not*
workshops-hub's `--highlight` / `--success`, which other decks don't define.

Adapters are copy-in, not a dependency, on purpose: every deck restyles, and a
shared package would fight that. The cost is that upstream fixes don't propagate
— which is why each contract records what was fixed during harvest.

## The three interactivity levels

Every entry is tagged, because "will this move on its own during my talk?" is the
question you actually have at slide-build time.

| Level | Meaning |
| --- | --- |
| **static** | Renders what you pass. No state, no timers. Screenshot-safe. |
| **interactive** | Responds to click/hover. Nothing happens unless someone does something. |
| **animated** | Moves on its own once mounted or triggered. Replay usually means remounting via a changed `key`. |

## Current components (48)

| App | Component | Level |
| --- | --- | --- |
| Claude | `claude-desktop` | static |
| Claude Design | `claude-design` | static |
| Claude Design | `claude-design-canvas` | static |
| Codex / OpenAI | `codex-app` | static |
| Claude Code | `agent-approval` | interactive |
| Model console | `ai-playground` | static |
| In-product AI | `assistant-widget` | interactive |
| Zapier / n8n | `automation-flow` | interactive |
| LLM eval harness | `eval-runner` | interactive |
| Object detection | `vision-detect` | interactive |
| Document AI | `doc-extract` | interactive |
| Vision console | `vision-playground` | static |
| ElevenLabs | `elevenlabs` | static |
| HeyGen / Synthesia | `heygen` | static |
| Voice-mode AI | `voice-orb` | static |
| Obsidian | `obsidian-note` | interactive |
| Obsidian | `obsidian-vault-tree` | interactive |
| Obsidian | `obsidian-workspace` | interactive |
| Notion | `notion-workspace` | interactive |
| NotebookLM | `notebooklm` | static |
| Event Modeling | `event-model` | interactive |
| Event Modeling | `event-model-canvas` | interactive |
| Google Docs | `google-docs` | static |
| Google Sheets | `google-sheets` | interactive |
| Google Drive | `google-drive` | interactive |
| Google Calendar | `calendar-day` | interactive |
| Google Calendar | `agenda-list` | static |
| Gmail | `gmail-inbox` | interactive |
| Gmail / notifications | `notification-inbox` | static |
| Fireflies / Plaud | `audio-briefing` | animated |
| Fireflies / Otter | `transcript-list` | interactive |
| Fireflies / Fathom | `meeting-recap` | interactive |
| Google Meet | `video-call` | static |
| Plaud Note | `recorder-device` | static |
| Spotify | `media-player` | static |
| Terminal | `terminal-narrative` | animated |
| Terminal | `terminal-command` | interactive |
| VS Code | `code-editor` | static |
| GitHub | `pr-diff` | static |
| *(none — generic)* | `skill-file` | interactive |
| Slack | `slack-channel` | animated |
| Linear | `linear-issue` | static |
| Attio | `crm-record` | static |
| Adobe Photoshop | `photoshop` | interactive |
| FigJam / tldraw | `whiteboard` | static |
| Browser | `browser-window` | static |
| iOS phone | `phone-frame` | static |
| E-ink display | `eink-display` | static |

`registry.json` is the authoritative inventory. Its `outOfScope` block records
what the harvest sweep found and deliberately excluded (charts and diagrams;
Obney's own product dashboards), so that judgment isn't re-litigated.

### Composition

Several entries are built to nest:

- `browser-window` wraps any web app (`google-drive`, `gmail-inbox`, `google-docs`,
  `linear-issue`) so it reads as a real browser. Pass `className="border-0
  shadow-none"` to the inner chrome.
- `obsidian-vault-tree` pairs with `obsidian-note` — tree left, note right.
- `photoshop` takes your artboard as `children`.
- `transcript-list` + `audio-briefing` compose: select a row, swap the player's
  `lines`.
- `claude-desktop` and `codex-app` share `_shared/agentAppShell.tsx`, so putting
  them side by side compares the products rather than two different layouts.
- `claude-design` is the home screen you reach `claude-design-canvas` from.

## Verify

```bash
bun run check          # tsc --noEmit, strict
bun run test           # check + render smoke + markdown-parser assertions
bun run build          # vite production build
```

`test:smoke` server-renders every entry with its default knobs — it catches
runtime crashes that typechecking can't. `test:markdown` asserts the
`obsidian-note` markdown subset actually parses, because a parser regression
degrades preview to plain paragraphs while still rendering and still typechecking.

## Provenance

Most entries were **harvested** from existing mockups across
`internal/sites/vision-sites` (mostly workshops-hub); the rest are **net-new**.
`harvestedFrom` in `registry.json` says which, and each contract's **Harvest
notes** section records what changed on the way in — including several live bugs
fixed. Start there before assuming a difference from the original is accidental.

Net-new: `google-docs`, `google-sheets`, `gmail-inbox`, `linear-issue`,
`browser-window`, `photoshop`, `claude-desktop`, `codex-app`, `claude-design`,
`claude-design-canvas`. Everything else came from somewhere.

## Fidelity

These evoke real products; they don't reproduce them. No logos, no brand colours,
no pixel-exact clones — layout and proportion only. Keep it that way: these end
up in public talks.
