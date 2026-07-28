import RecorderDevice from "./chrome";
import type { Demo } from "../_shared/gallery";

export const demo: Demo = {
  stageWidth: 520,
  knobs: [
    {
      name: "state", label: "State", type: "select",
      options: ["recording", "idle", "paused", "syncing"], default: "recording",
    },
    { name: "level", label: "Input level", type: "number", min: 0, max: 100, step: 5, default: 70 },
    { name: "battery", label: "Battery %", type: "number", min: 0, max: 100, step: 1, default: 84 },
    { name: "showElapsed", label: "Show elapsed", type: "boolean", default: true },
    { name: "showCaption", label: "Caption", type: "boolean", default: true },
    { name: "width", label: "Width", type: "number", min: 140, max: 320, step: 10, default: 220 },
  ],
  render: (v) => (
    <RecorderDevice
      state={v.state as "recording"}
      level={v.level as number}
      battery={v.battery as number}
      width={v.width as number}
      elapsed={v.showElapsed ? "12:04" : undefined}
      caption={
        v.showCaption
          ? "Clipped to a shirt pocket. Nobody opened a laptop."
          : undefined
      }
    />
  ),
};
