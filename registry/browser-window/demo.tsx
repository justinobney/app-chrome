import BrowserWindow from "./chrome";
import GoogleDrive from "../google-drive/chrome";
import { messyFiles } from "../google-drive/demo";
import type { Demo } from "../_shared/gallery";

/**
 * The demo wraps `google-drive` to show what this is for — it makes another
 * chrome read as "a web app in a browser" without that chrome growing window
 * decoration of its own.
 */
export const demo: Demo = {
  stageWidth: 800,
  knobs: [
    { name: "showTabs", label: "Tab strip", type: "boolean", default: true },
    { name: "showNavButtons", label: "Nav buttons", type: "boolean", default: true },
    { name: "showTabControls", label: "Tab +/×", type: "boolean", default: false },
    { name: "secure", label: "https lock", type: "boolean", default: true },
  ],
  render: (v) => (
    <BrowserWindow
      url="drive.google.com/drive/my-drive"
      secure={v.secure as boolean}
      showNavButtons={v.showNavButtons as boolean}
      showTabControls={v.showTabControls as boolean}
      tabs={
        v.showTabs
          ? [
              { title: "My Drive", active: true, favicon: "☁" },
              { title: "Daily Note", favicon: "◆" },
              { title: "Calendar", favicon: "▦" },
            ]
          : []
      }
    >
      <div className="p-4">
        <GoogleDrive items={messyFiles} maxHeight={260} className="border-0 shadow-none" />
      </div>
    </BrowserWindow>
  ),
};
