import type { Knob, KnobValue } from "@registry/_shared/gallery";
import { cn } from "@/lib/utils";

interface ControlsProps {
  knobs: Knob[];
  values: Record<string, KnobValue>;
  onChange: (name: string, value: KnobValue) => void;
}

export default function Controls({ knobs, values, onChange }: ControlsProps) {
  if (knobs.length === 0) return null;

  return (
    <div className="flex flex-wrap items-end gap-4 p-4 rounded-lg border border-border bg-muted/40">
      {knobs.map((knob) => (
        <label key={knob.name} className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-muted-foreground">{knob.label}</span>

          {knob.type === "boolean" && (
            <button
              type="button"
              onClick={() => onChange(knob.name, !values[knob.name])}
              className={cn(
                "h-8 px-3 rounded-md border text-xs font-medium transition-colors",
                values[knob.name]
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-border hover:bg-muted"
              )}
            >
              {values[knob.name] ? "On" : "Off"}
            </button>
          )}

          {knob.type === "select" && (
            <select
              value={String(values[knob.name])}
              onChange={(e) => onChange(knob.name, e.target.value)}
              className="h-8 px-2 rounded-md border border-border bg-background text-xs"
            >
              {knob.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          )}

          {knob.type === "number" && (
            <div className="flex items-center gap-2">
              <input
                type="range"
                min={knob.min}
                max={knob.max}
                step={knob.step ?? 1}
                value={Number(values[knob.name])}
                onChange={(e) => onChange(knob.name, Number(e.target.value))}
                className="w-28 accent-foreground"
              />
              <span className="text-xs font-mono text-muted-foreground w-8 tabular-nums">
                {String(values[knob.name])}
              </span>
            </div>
          )}

          {knob.type === "action" && (
            <button
              type="button"
              onClick={() => onChange(knob.name, Number(values[knob.name]) + 1)}
              className="h-8 px-3 rounded-md border border-border bg-background text-xs font-medium hover:bg-muted transition-colors"
            >
              Run
            </button>
          )}
        </label>
      ))}
    </div>
  );
}
