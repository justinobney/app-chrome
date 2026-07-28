# app-chrome — agent guide

> Read before touching the repo. `README.md` is the user-facing overview; this
> file is for agents doing the work.

## What this repo is

A **copy-in registry of third-party app chrome** — Obsidian, Google Calendar,
Slack, VS Code, GitHub, a terminal, a meeting recorder — for slide decks and
vision sites. It exists because the same mockups were being rewritten in every
deck and drifting apart.

The founding evidence: workshops-hub contained **four files named
`TerminalMockup.tsx`**, all different. They turned out to be *two* components
(narrative vs instructional), each forked twice on accent colour alone. Hence
`terminal-narrative` + `terminal-command`, and hence `_shared/accent.ts`.

## The line this registry draws

Two things are tangled in a typical scene file. Only one belongs here.

| | Belongs here? |
| --- | --- |
| **App chrome** — frame, toolbar, tab strip, gutter, list rows, waveform | **Yes.** |
| **Scene content + choreography** — named characters, the specific meeting, step dots, per-slide reveal timing, the takeaway callout | **No.** Stays in the deck. |

When harvesting, if you can't state what the component is *without* naming a
character, it isn't chrome yet.

## Non-negotiables

- **No scenario in `chrome.tsx`.** No character names, no company names, no
  "Acme". Fixtures live in `demo.tsx`.
- **No domain logic in styling.** The single most common defect in the source
  material was `event.summary.includes("Acme")` deciding a colour. Emphasis is
  always an explicit field (`color`, `emphasised`, `tone`, `highlightRows`).
- **shadcn standard tokens only.** `background foreground card popover muted
  border input ring destructive`. Never `--highlight` or `--success` — those are
  workshops-hub extensions other consumers don't define.
- **Accent is a prop, never a fork.** Read from `_shared/accent.ts`. Use
  `accentOnDark()` for always-dark surfaces (terminals, editors, diffs);
  `accentClasses().text` flips to a 600 weight in light mode and is unreadable
  on `zinc-900`.
- **No shadcn component imports.** Only `cn` from `@/lib/utils` and
  `lucide-react`. A copy-in that drags in `<Button>` isn't portable.
- **Tailwind classes must be statically visible.** Never build a class by
  interpolation or `.replace()` — the scanner won't see it and the CSS is never
  emitted. This is why `AccentClasses` has an explicit `borderL` field.

## Adding a component

1. **Pick the app**, not the widget — entries are organised by what the audience
   recognises, because that's how you search at slide-build time. Two fields,
   and they are not the same thing:
   - `app` — the specific product evoked ("Google Sheets"). Card eyebrow.
   - `group` — the family it files under ("Google"). Sidebar heading; must be
     one of `groupOrder` in `registry.json`, or it sorts to the end.

   Grouping by `app` alone gave 20 groups for 24 items, 15 of them singletons,
   and split Fireflies and Gmail across two headings each because their `app`
   strings differed by a word. Keep `app` descriptive and `group` coarse.

   **Not every entry evokes a product.** `skill-file` is generic on purpose — its
   subject is the relationship between instruction steps and the tools they
   execute, which Claude Code skills, `.cursorrules`, runbooks and n8n workflows
   all share. It was filed under `Anthropic` / `Claude Code` in the first pass,
   which invited "make it look like a real `SKILL.md`". Don't. Binding generic
   chrome to one vendor dates it and shrinks where it can be used; if a deck
   needs a specific format, that's a new entry.
2. **Write `chrome.tsx`.** Props-only, no scenario. Head-comment it with where it
   was harvested from and what you fixed.
3. **Write `demo.tsx`** — fixture content plus `knobs` for the gallery. Knobs
   should expose the props a *slide author* would actually flip.
4. **Write `CONTRACT.md`.** Props table, then the **interactivity table** — the
   thing this registry exists to document. Be explicit about what moves on its
   own and what replay requires.
5. **Register in `registry.json`** (`name/app/title/description/interactivity/
   files/sharedDeps/harvestedFrom`) and in `src/gallery/entries.ts`.
6. **Run `bun run test`.** The smoke test fails if a demo has no manifest entry.

## Fixtures should be aspirational

`demo.tsx` content is what an audience actually reads on a slide, so it does
real work. Two rules:

- **Show leverage, not errands.** A sidebar full of "Blokus game score counting"
  and "Downloads folder consolidation" is honest but sells nothing. A sidebar of
  "What's actually driving churn", "Q3 board narrative", "Runway under two
  hiring plans" makes a viewer want the thing. Conversations should land an
  *insight*, not complete a chore.
- **Don't mirror one person's real usage.** Fixtures get read by strangers.
  Generic names (Alex Morgan), generic orgs, generic repos. No real client
  names, no personal accounts, nothing that dates or identifies.

Test: if a line would be boring or oddly personal on a slide, it is wrong here.

## Interactivity levels

`static` · `interactive` · `animated`. Tag honestly — the whole point is that a
slide author can tell at a glance whether a component will start moving during
their talk. If a component only becomes clickable when an optional `onSelect` is
passed, it's `static`; say so in the contract.

## Verify

```bash
bun run check     # tsc --noEmit, strict (noUnusedLocals/Params on)
bun run test      # check + smoke render + markdown assertions
./portless.sh     # gallery at https://app-chrome.localhost (preferred)
bun run dev       # gallery on :8092
```

**Port 8092 is deliberate and `strictPort` is on** — it fails loudly rather than
drifting onto a neighbour's port. Taken: 8080 obney · 8081 reasonstack site ·
8082 design · 8085 silo · 8090 brand · 8091 reasonstack-ui · 18181 ops. Never
point `portless alias` at a hostname another app owns; it steals the name
silently and the two can't run together.

## Deploy

```bash
bun run build
npx wrangler pages deploy dist --project-name app-chrome --branch main --commit-dirty=true
```

Live at **https://app-chrome.pages.dev** — Cloudflare account
`justinobney@gmail.com` (28fc3ebc…). Public, no gate, no custom domain; the
house convention would be `app-chrome.obney.ai` if one is ever added.

- **`public/_redirects` is load-bearing.** The gallery uses `BrowserRouter`, so
  without `/* /index.html 200` every `/c/<name>` deep link 404s in production
  while still working perfectly in dev. Vite copies `public/` into `dist/`;
  confirm `dist/_redirects` exists before deploying.
- `--commit-dirty=true` is needed because the repo has **no commits yet**;
  wrangler otherwise errors on `HEAD`. It still prints a harmless
  `fatal: ambiguous argument 'HEAD'` line.
- Expect scattered **522s for the first few minutes** after a first deploy —
  roughly 1 request in 8, on random paths, while the project propagates. Verify
  by re-requesting rather than by changing config: a real misconfiguration
  fails the *same* URL every time.
- There is no `functions/` directory here, so the CWD gotcha that silently
  ungated yv-rtcf does not apply — but it would the moment an auth gate is
  added. Deploy from the directory holding `functions/`.

`scripts/smoke.tsx` server-renders every entry with default knobs. `tsc` cannot
catch a bad regex or a null deref in a fixture; this does.

`scripts/markdown-check.tsx` asserts the `obsidian-note` markdown subset parses.
A parser regression degrades preview into plain paragraphs — which still renders,
still typechecks, and still passes the smoke test. It already caught one real
bug (bold-wrapped wikilinks emitting literal `[[ ]]`).

## Traps

- **`zinc-850` is not a Tailwind colour.** The zinc scale is 800 → 900 → 950.
  Two harvested components used it and had silently unstyled surfaces. Same trap
  for any `-850`/`-150` shade.
- **`Math.random()` in a render body re-rolls on every render.** The original
  waveform boiled at 20fps because of this. Seed it and `useMemo` it.
- **CSS-animation reveals don't replay without a remount.** `slack-channel` uses
  `animation-delay`; the gallery replays it by changing the React `key`.
  Timer-driven reveals (`terminal-narrative`) take a `replayKey` prop instead.
- **`animate` + `opacity-0` means a suppressed animation leaves content
  invisible.** Prefer static for a slide you can't rehearse.
- **The chrome-devtools MCP browser profile is shared across Claude sessions.**
  If `new_page` reports the browser is already running, another session owns it —
  don't `pkill` it. Use `bun run test` for verification instead.

## Composition over duplication

Several entries nest rather than repeat each other. Before adding a component,
check whether it's actually a wrapper or a pairing:

- `browser-window` wraps any web app instead of each one growing its own window
  chrome.
- `_shared/googleAppBar.tsx` is the title/menu/toolbar header shared by
  `google-docs` and `google-sheets` — the two would otherwise drift exactly the
  way the terminals did.
- `photoshop` takes the artboard as `children`, so it never needs to know what
  is being edited.
- `obsidian-workspace` is a **shell**, not a third Obsidian component. It takes
  `sidebar` and `children`; the demo fills them with `obsidian-vault-tree`
  (`title={null} frame={false}`) and `obsidian-note` (`frame={false}`). Both
  keep their own behaviour, including the note's tested markdown parser. The
  `frame` prop exists on both entries for exactly this nesting.
- `_shared/people.tsx` is participant colour, initials and `Avatar`, shared by
  `meeting-recap` and `video-call`. Colour is always a prop — the harvested
  source picked a speaker's colour with `line.text.includes("Sarah")`. Initials
  are derived, because that part really is mechanical.

**The set teaches two axes, and the groups should show both.** Half the point
is building software *with* AI (operating a day through agents), the other half
is building AI *into* software (shipping it as a feature). The `AI building
blocks` group is the axis-2 shelf — `ai-playground` (the console you start
from), `assistant-widget` (AI as a feature in someone else's product),
`automation-flow` (wiring a model into a pipeline, no code), `eval-runner` (the
testing discipline). When adding a component, ask which axis it serves; the
registry drifts back toward founder-productivity if nobody watches axis-2.

**Second-brain chrome comes in classes, and the class is a claim.** The
`Knowledge & notes` group holds several models on purpose, and each argues a
different thing about where durable knowledge lives: Obsidian is files, folders,
frontmatter and markdown you own; Notion is pages, properties, emoji icons and
an inline database you configure; NotebookLM is grounded research that cites its
sources; `event-model` is the **spec the machine holds you to** — the Event
Modeling board (four lanes, left-to-right timeline, blue/amber/emerald/violet
typed cards, the amber ledger band). A slide picking one is arguing something.
Keep them adjacent so an author compares rather than defaults, and do not let one
drift into looking like another — the differences are the whole value of having
them. (The group was called `Obsidian` until Notion landed, which quietly
presented one model as the only one.) Event Modeling ships as **two renderings, and the pair is the point**:
`event-model` is the dense, legible **grid**; `event-model-canvas` is the
freeform **FigJam/infinite-canvas** (episodic — "the movie"). Both are grounded
in silo's SB-11 studio board + Dymitruk's notation, and in **both** the colours
*are* the notation — `kind`→colour, no `accent` prop — so recolouring the
stickies/lanes breaks the grammar; treat them like `video-call`/`voice-orb`, not
accent-driven chrome. The canvas was designed as a Claude Artifact and **ratified
before porting** (it's the "human projection" of the same source) — if you evolve
the look, update the artifact-shaped design first, then the component. Two canvas
gotchas: coordinates are inline style (never Tailwind classes — same as
`vision-detect`/`whiteboard`), and the hand-lettered marker font is a **system
stack** (`Bradley Hand`/`Marker Felt`), not a webfont, so it degrades to a cursive
off a Mac — don't "fix" it by adding a font import. The full silo studio wraps the
board with a flow nav and a node inspector, which are app furniture, not chrome.

**Two axis-2 groups joined `AI building blocks`.** `Computer vision`
(`vision-detect` the result, `doc-extract` the pipeline, `vision-playground` the
console) and `Generative AI` (`elevenlabs` audio, `heygen` video, `voice-orb`
voice) each landed as a trio, not singletons — build a fourth CV or gen-AI entry
into the existing group before minting a new one. `vision-playground` mirrors
`ai-playground` and `doc-extract` mirrors the recap→CRM extraction, so keep those
resemblances when editing — they're what make the console-for-pixels and
console-for-text read as one tool family.

**The audio/voice arc now spans capture→generate→consume:** `recorder-device`
and `voice-orb` (in), `elevenlabs` (the voice), `audio-briefing` / `media-player`
(out), with `notebooklm`'s Studio as the "make the podcast" step. Check that arc
before adding another audio surface.

The meeting family now spans the whole arc — `recorder-device` (captured),
`video-call` (captured with the bot in the room), `transcript-list` (the
index), `meeting-recap` (one recording opened), `audio-briefing` (played back).
Check that arc before adding a sixth.

## Relationship to the decks

Source material lives in `internal/sites/vision-sites/` (mostly `workshops-hub`).
**Those files were not modified** during the harvest — this repo is additive, and
migrating a deck to consume the registry is a separate, opt-in piece of work.
Each contract's Harvest notes name the exact origin file.

## Pointers

- Manifest + `wanted` list: `registry.json`
- Sibling registry with the same philosophy (Datastar/Clojure):
  `/Users/justinobney/dev/internal/core/reasonstack-ui`
