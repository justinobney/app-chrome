import NotionWorkspace, {
  type SidebarSection, type PageProperty, type Block,
} from "./chrome";
import type { Demo } from "../_shared/gallery";

/**
 * Same cast as `agent-approval` and `obsidian-workspace`, deliberately — the
 * three read as one system when they sit in the same deck. What changes is the
 * *model*: files and frontmatter there, pages and properties here.
 */

export const sampleSections: SidebarSection[] = [
  {
    label: "Teamspaces",
    pages: [
      { name: "Company OS", icon: "🧭", depth: 0, expanded: true },
      { name: "Goals", icon: "🎯", depth: 1 },
      { name: "Meetings", icon: "🗓️", depth: 1 },
      { name: "Accounts", icon: "🏢", depth: 1, expanded: true },
      { name: "Northwind Logistics", icon: "🚚", depth: 2 },
      { name: "Harborline Freight", icon: "⚓", depth: 2 },
    ],
  },
  {
    label: "Private",
    pages: [
      { name: "Second brain", icon: "🧠", depth: 0, expanded: false },
      { name: "Reading queue", icon: "📚", depth: 0, badge: "12" },
    ],
  },
];

export const sampleProperties: PageProperty[] = [
  { label: "Status", tags: [{ label: "Active pilot", color: "green" }] },
  { label: "Owner", person: { name: "Alex Morgan", color: "violet" } },
  {
    label: "Segment",
    tags: [
      { label: "Mid-market", color: "blue" },
      { label: "Logistics", color: "purple" },
    ],
  },
  { label: "Pilot ends", text: "Aug 21, 2026" },
  { label: "Source", text: "Inbound — conference" },
];

export const sampleBlocks: Block[] = [
  {
    kind: "callout",
    icon: "🎙️",
    color: "blue",
    text: "Every fact on this page arrived from a meeting recording. Nothing here was typed by hand.",
  },
  { kind: "h2", text: "Where it stands" },
  {
    kind: "text",
    text: "Four-week pilot agreed in the 14 Jul call. Two stakeholders, and they want different things — worth keeping straight before the next conversation.",
  },
  { kind: "bullet", text: "Sarah owns weekly reporting and feels the cost of it directly." },
  { kind: "bullet", text: "Marcus signs off, and will not commit without integration specifics." },
  {
    kind: "toggle",
    text: "Why seat-based pricing came up",
    body: "Their churn analysis found accounts under three active seats never renewed — so the pricing conversation is really an onboarding conversation. Raised by Priya, unprompted.",
  },
  { kind: "h2", text: "Open items" },
  { kind: "todo", text: "Send the integration one-pager to Marcus", done: false },
  { kind: "todo", text: "Confirm pilot success criteria in writing", done: false },
  { kind: "todo", text: "Share the pilot timeline", done: true },
  { kind: "h2", text: "Meetings" },
  {
    kind: "database",
    db: {
      name: "All meetings",
      columns: ["Meeting", "Date", "Owner", "Outcome"],
      showNewRow: true,
      rows: [
        [
          { icon: "🎙️", text: "Pricing review" },
          { text: "Jul 14", muted: true },
          { text: "Alex Morgan" },
          { tags: [{ label: "Pilot agreed", color: "green" }] },
        ],
        [
          { icon: "🎙️", text: "Technical deep-dive" },
          { text: "Jul 8", muted: true },
          { text: "Priya Raman" },
          { tags: [{ label: "Needs follow-up", color: "yellow" }] },
        ],
        [
          { icon: "🎙️", text: "Intro call" },
          { text: "Jun 27", muted: true },
          { text: "Alex Morgan" },
          { tags: [{ label: "Qualified", color: "blue" }] },
        ],
      ],
    },
  },
  { kind: "divider" },
  { kind: "h3", text: "People" },
  { kind: "pageLink", icon: "👤", text: "Sarah Chen" },
  { kind: "pageLink", icon: "👤", text: "Marcus Rivera" },
];

export const demo: Demo = {
  stageWidth: 1100,
  knobs: [
    { name: "showSidebar", label: "Sidebar", type: "boolean", default: true },
    {
      name: "cover", label: "Cover", type: "select",
      options: ["sand", "dusk", "moss", "slate", "none"], default: "sand",
    },
    { name: "interactive", label: "Todos & toggles respond", type: "boolean", default: true },
    { name: "showSlashHint", label: "Slash hint", type: "boolean", default: true },
    { name: "height", label: "Height", type: "number", min: 420, max: 900, step: 20, default: 620 },
  ],
  render: (v) => (
    <NotionWorkspace
      height={v.height as number}
      workspace="Company OS"
      workspaceIcon="🧭"
      sections={sampleSections}
      selectedPage="Northwind Logistics"
      breadcrumb={["Company OS", "Accounts", "Northwind Logistics"]}
      editedNote="Edited 4m ago"
      cover={v.cover === "none" ? undefined : (v.cover as "sand")}
      icon="🚚"
      title="Northwind Logistics"
      properties={sampleProperties}
      blocks={sampleBlocks}
      showSidebar={v.showSidebar as boolean}
      showSlashHint={v.showSlashHint as boolean}
      interactive={v.interactive as boolean}
    />
  ),
};
