/**
 * Asserts the obsidian-note markdown subset actually parses. The preview and
 * source views are driven from one string, so a parser regression silently
 * degrades the preview into plain paragraphs — which still renders, still
 * typechecks, and still passes the smoke test. Hence these checks.
 */
import { renderToString } from "react-dom/server";
import ObsidianNote from "../registry/obsidian-note/chrome";
import { sampleNote } from "../registry/obsidian-note/demo";

const html = renderToString(
  <ObsidianNote filename="x.md" content={sampleNote} highlightRows={["2:00 PM"]} /> as any
);

const checks: Array<[string, boolean]> = [
  ["h1 heading", html.includes("Daily Note — February 15, 2026")],
  ["h2 heading", html.includes("Today&#x27;s Schedule") || html.includes("Today's Schedule")],
  ["table header cells", html.includes(">Time</th>") && html.includes(">Event</th>")],
  ["table body row", html.includes(">Team Standup<")],
  ["highlighted 2pm row uses accent wash", /bg-orange-500\/10/.test(html)],
  ["wikilink text kept", html.includes(">A. Rivera<")],
  ["wikilink brackets consumed", !html.includes("[[")],
  ["bold inline", html.includes("<strong")],
  ["open task present", html.includes("Send updated integration proposal")],
  ["done task struck through", html.includes("line-through")],
  ["table pipes not leaked as text", !html.includes("|----------|")],
  ["nested bullet indented", html.includes("pl-8")],
];

for (const [name, ok] of checks) console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
const failed = checks.filter(([, ok]) => !ok).length;
console.log(failed === 0 ? "\nmarkdown subset OK" : `\n${failed} failure(s)`);
process.exit(failed === 0 ? 0 : 1);
