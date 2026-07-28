/**
 * Render every registry entry with its default knobs and assert it produces
 * markup. Catches runtime crashes that `tsc` cannot — a bad regex in the
 * markdown parser, a null deref in a fixture, a missing accent key.
 *
 *   npx esbuild scripts/smoke.tsx --bundle --platform=node --format=cjs \
 *     --alias:@=./src --alias:@registry=./registry --outfile=/tmp/smoke.cjs \
 *     && node /tmp/smoke.cjs
 */
import { renderToString } from "react-dom/server";
import { knobDefaults } from "../registry/_shared/gallery";
import { DEMOS, ITEMS, GROUP_ORDER } from "../src/gallery/entries";

let failures = 0;

for (const item of ITEMS) {
  const demo = DEMOS[item.name];
  if (!demo) {
    console.log(`FAIL ${item.name.padEnd(20)} no demo registered`);
    failures++;
    continue;
  }
  try {
    const html = renderToString(demo.render(knobDefaults(demo.knobs)) as any);
    if (!html || html.length < 50) {
      console.log(`FAIL ${item.name.padEnd(20)} rendered ${html.length} chars`);
      failures++;
    } else {
      console.log(`ok   ${item.name.padEnd(20)} ${String(html.length).padStart(6)} chars`);
    }
  } catch (err) {
    console.log(`FAIL ${item.name.padEnd(20)} ${(err as Error).message}`);
    failures++;
  }
}

// Every registered demo should correspond to a manifest entry, and vice versa.
const manifestNames = new Set(ITEMS.map((i) => i.name));
for (const name of Object.keys(DEMOS)) {
  if (!manifestNames.has(name)) {
    console.log(`FAIL ${name.padEnd(20)} demo has no registry.json entry`);
    failures++;
  }
}

// Every item must file under a declared group, or it sorts silently to the end
// of the sidebar and nobody notices for a month.
for (const item of ITEMS) {
  if (!item.group) {
    console.log(`FAIL ${item.name.padEnd(20)} has no \`group\``);
    failures++;
  } else if (!GROUP_ORDER.includes(item.group)) {
    console.log(
      `FAIL ${item.name.padEnd(20)} group "${item.group}" is not in groupOrder`
    );
    failures++;
  }
}

console.log(
  failures === 0
    ? `\nAll ${ITEMS.length} chrome components rendered.`
    : `\n${failures} failure(s).`
);
process.exit(failures === 0 ? 0 : 1);
