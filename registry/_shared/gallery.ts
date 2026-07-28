import type { ReactNode } from "react";

/**
 * Types for the gallery's live controls. This module is NOT part of a copy-in —
 * it exists so each `registry/<name>/demo.tsx` can describe its own knobs and
 * keep everything about a component inside that component's folder.
 */

export type KnobValue = string | number | boolean;

export type Knob =
  | { name: string; label: string; type: "boolean"; default: boolean }
  | { name: string; label: string; type: "select"; options: string[]; default: string }
  | {
      name: string;
      label: string;
      type: "number";
      min: number;
      max: number;
      step?: number;
      default: number;
    }
  | { name: string; label: string; type: "action"; default: number };

export interface Demo {
  /** Live controls rendered above the component. */
  knobs: Knob[];
  render: (values: Record<string, KnobValue>) => ReactNode;
  /** Max width for the stage, in px. Wide chrome needs more room. */
  stageWidth?: number;
}

export function knobDefaults(knobs: Knob[]): Record<string, KnobValue> {
  return Object.fromEntries(knobs.map((k) => [k.name, k.default]));
}
