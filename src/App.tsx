import { useState, useEffect, useMemo } from "react";
import { Routes, Route, NavLink, useParams, Link } from "react-router-dom";
import { Moon, Sun, Zap, MousePointerClick, Square, ArrowLeft } from "lucide-react";
import { knobDefaults, type KnobValue } from "@registry/_shared/gallery";
import { DEMOS, ITEMS, WANTED, itemsByGroup, findItem, type RegistryItem } from "./gallery/entries";
import Controls from "./gallery/Controls";
import { cn } from "@/lib/utils";

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/c/:name" element={<ChromePage />} />
      </Routes>
    </Shell>
  );
}

/* ------------------------------------------------------------------ shell */

function Shell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen flex">
      <aside className="w-60 shrink-0 border-r border-border bg-muted/30 p-4 sticky top-0 h-screen overflow-y-auto">
        <Link to="/" className="block mb-6">
          <div className="font-semibold text-sm">app-chrome</div>
          <div className="text-xs text-muted-foreground">{ITEMS.length} components</div>
        </Link>

        {itemsByGroup().map(([group, items]) => (
          <div key={group} className="mb-4">
            <div className="flex items-baseline gap-1.5 mb-1.5">
              <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                {group}
              </span>
              <span className="text-[10px] text-muted-foreground/50">{items.length}</span>
            </div>
            <div className="space-y-0.5">
              {items.map((item) => (
                <NavLink
                  key={item.name}
                  to={`/c/${item.name}`}
                  className={({ isActive }) =>
                    cn(
                      "block px-2 py-1.5 rounded text-sm transition-colors",
                      isActive
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                    )
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </aside>

      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-end px-8 py-4 border-b border-border">
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-md border border-border hover:bg-muted transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </header>
        <main className="px-8 py-8">{children}</main>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- overview */

const INTERACTIVITY = {
  static: { Icon: Square, label: "Static", hint: "Renders what you pass. No motion, no state." },
  interactive: {
    Icon: MousePointerClick,
    label: "Interactive",
    hint: "Responds to clicks/hover. Safe to demo live.",
  },
  animated: {
    Icon: Zap,
    label: "Animated",
    hint: "Moves on its own once mounted or triggered.",
  },
} as const;

function InteractivityBadge({ kind }: { kind: string }) {
  const meta = INTERACTIVITY[kind as keyof typeof INTERACTIVITY] ?? INTERACTIVITY.static;
  const { Icon, label } = meta;
  return (
    <span
      title={meta.hint}
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-border text-[11px] text-muted-foreground"
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

function Overview() {
  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-semibold mb-2">App chrome</h1>
      <p className="text-muted-foreground mb-8 max-w-2xl">
        Recognisable app shells with content slots — for slides, vision sites, and
        demos. Every entry is copy-in: take the file, restyle it, own it. The{" "}
        <span className="font-medium text-foreground">interactivity</span> badge tells
        you what it does on its own once it is on a slide.
      </p>

      {itemsByGroup().map(([group, items]) => (
        <section key={group} className="mb-10">
          <h2 className="text-sm font-semibold mb-3">
            {group}
            <span className="ml-2 font-normal text-muted-foreground">{items.length}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item) => (
              <Link
                key={item.name}
                to={`/c/${item.name}`}
                className="block p-4 rounded-lg border border-border bg-card hover:border-foreground/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-1">
                  <div>
                    <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                      {item.app}
                    </div>
                    <div className="font-medium">{item.title}</div>
                  </div>
                  <InteractivityBadge kind={item.interactivity} />
                </div>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {WANTED.length > 0 && (
        <>
          <h2 className="text-sm font-semibold mb-2">Not built yet</h2>
          <ul className="text-sm text-muted-foreground space-y-1">
            {WANTED.map((w) => (
              <li key={w}>· {w}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ detail page */

function ChromePage() {
  const { name } = useParams();
  const item = findItem(name);
  const demo = name ? DEMOS[name] : undefined;

  if (!item || !demo) {
    return (
      <div>
        <p className="text-muted-foreground">Unknown component: {name}</p>
        <Link to="/" className="text-sm underline">
          Back to overview
        </Link>
      </div>
    );
  }

  return <ChromeStage item={item} key={item.name} />;
}

function ChromeStage({ item }: { item: RegistryItem }) {
  const demo = DEMOS[item.name];
  const initial = useMemo(() => knobDefaults(demo.knobs), [demo]);
  const [values, setValues] = useState<Record<string, KnobValue>>(initial);

  const setValue = (key: string, value: KnobValue) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const copyFiles = [...(item.sharedDeps ?? []), ...item.files];

  return (
    <div className="max-w-5xl">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground mb-4"
      >
        <ArrowLeft className="w-3 h-3" /> All chrome
      </Link>

      <div className="flex items-start justify-between gap-4 mb-1">
        <div>
          {/* The sidebar groups by family, so name the specific product here. */}
          <div className="text-[11px] uppercase tracking-wide text-muted-foreground mb-0.5">
            {item.group}
            {item.app !== item.group && <span className="mx-1.5 opacity-40">·</span>}
            {item.app !== item.group && item.app}
          </div>
          <h1 className="text-2xl font-semibold">{item.title}</h1>
        </div>
        <InteractivityBadge kind={item.interactivity} />
      </div>
      <p className="text-muted-foreground mb-6">{item.description}</p>

      <div className="mb-4">
        <Controls knobs={demo.knobs} values={values} onChange={setValue} />
      </div>

      {/* Stage */}
      <div className="p-8 rounded-lg border border-dashed border-border bg-background mb-8">
        <div style={{ maxWidth: demo.stageWidth ?? 720 }} className="mx-auto">
          {demo.render(values)}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-sm">
        <div>
          <h2 className="font-semibold mb-2">Copy in</h2>
          <ol className="space-y-1 text-muted-foreground list-decimal list-inside">
            {copyFiles.map((f) => (
              <li key={f}>
                <code className="text-xs bg-muted px-1 py-0.5 rounded">{f}</code>
              </li>
            ))}
            <li>
              Restyle freely — the props are the API, the classes are yours.
            </li>
          </ol>
        </div>
        <div>
          <h2 className="font-semibold mb-2">Harvested from</h2>
          <p className="text-muted-foreground text-xs font-mono break-words">
            {item.harvestedFrom}
          </p>
          <p className="text-muted-foreground mt-2 text-xs">
            See <code>registry/{item.name}/CONTRACT.md</code> for the full props table
            and interactivity notes.
          </p>
        </div>
      </div>
    </div>
  );
}
