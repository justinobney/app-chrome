import registry from "../../registry.json";
import type { Demo } from "@registry/_shared/gallery";

import { demo as obsidianNote } from "@registry/obsidian-note/demo";
import { demo as audioBriefing } from "@registry/audio-briefing/demo";
import { demo as calendarDay } from "@registry/calendar-day/demo";
import { demo as agendaList } from "@registry/agenda-list/demo";
import { demo as notificationInbox } from "@registry/notification-inbox/demo";
import { demo as transcriptList } from "@registry/transcript-list/demo";
import { demo as terminalNarrative } from "@registry/terminal-narrative/demo";
import { demo as terminalCommand } from "@registry/terminal-command/demo";
import { demo as codeEditor } from "@registry/code-editor/demo";
import { demo as prDiff } from "@registry/pr-diff/demo";
import { demo as slackChannel } from "@registry/slack-channel/demo";
import { demo as browserWindow } from "@registry/browser-window/demo";
import { demo as obsidianVaultTree } from "@registry/obsidian-vault-tree/demo";
import { demo as skillFile } from "@registry/skill-file/demo";
import { demo as googleDocs } from "@registry/google-docs/demo";
import { demo as googleSheets } from "@registry/google-sheets/demo";
import { demo as googleDrive } from "@registry/google-drive/demo";
import { demo as gmailInbox } from "@registry/gmail-inbox/demo";
import { demo as linearIssue } from "@registry/linear-issue/demo";
import { demo as photoshop } from "@registry/photoshop/demo";
import { demo as claudeDesktop } from "@registry/claude-desktop/demo";
import { demo as codexApp } from "@registry/codex-app/demo";
import { demo as claudeDesign } from "@registry/claude-design/demo";
import { demo as claudeDesignCanvas } from "@registry/claude-design-canvas/demo";
import { demo as meetingRecap } from "@registry/meeting-recap/demo";
import { demo as videoCall } from "@registry/video-call/demo";
import { demo as recorderDevice } from "@registry/recorder-device/demo";
import { demo as agentApproval } from "@registry/agent-approval/demo";
import { demo as obsidianWorkspace } from "@registry/obsidian-workspace/demo";
import { demo as notionWorkspace } from "@registry/notion-workspace/demo";
import { demo as crmRecord } from "@registry/crm-record/demo";
import { demo as phoneFrame } from "@registry/phone-frame/demo";
import { demo as assistantWidget } from "@registry/assistant-widget/demo";
import { demo as aiPlayground } from "@registry/ai-playground/demo";
import { demo as einkDisplay } from "@registry/eink-display/demo";
import { demo as automationFlow } from "@registry/automation-flow/demo";
import { demo as evalRunner } from "@registry/eval-runner/demo";
import { demo as mediaPlayer } from "@registry/media-player/demo";
import { demo as notebooklm } from "@registry/notebooklm/demo";
import { demo as elevenlabs } from "@registry/elevenlabs/demo";
import { demo as heygen } from "@registry/heygen/demo";
import { demo as visionDetect } from "@registry/vision-detect/demo";
import { demo as docExtract } from "@registry/doc-extract/demo";
import { demo as visionPlayground } from "@registry/vision-playground/demo";
import { demo as whiteboard } from "@registry/whiteboard/demo";
import { demo as voiceOrb } from "@registry/voice-orb/demo";
import { demo as eventModel } from "@registry/event-model/demo";
import { demo as eventModelCanvas } from "@registry/event-model-canvas/demo";

export type Interactivity = "static" | "interactive" | "animated";

export interface RegistryItem {
  name: string;
  /** The specific product evoked, e.g. "Google Sheets". Shown as the card eyebrow. */
  app: string;
  /** The family it files under in the sidebar, e.g. "Google". */
  group: string;
  title: string;
  description: string;
  interactivity: string;
  files: string[];
  sharedDeps?: string[];
  harvestedFrom: string;
}

/** registry.json is the manifest; this map is what makes each entry renderable. */
export const DEMOS: Record<string, Demo> = {
  "obsidian-note": obsidianNote,
  "audio-briefing": audioBriefing,
  "calendar-day": calendarDay,
  "agenda-list": agendaList,
  "notification-inbox": notificationInbox,
  "transcript-list": transcriptList,
  "terminal-narrative": terminalNarrative,
  "terminal-command": terminalCommand,
  "code-editor": codeEditor,
  "pr-diff": prDiff,
  "slack-channel": slackChannel,
  "browser-window": browserWindow,
  "obsidian-vault-tree": obsidianVaultTree,
  "skill-file": skillFile,
  "google-docs": googleDocs,
  "google-sheets": googleSheets,
  "google-drive": googleDrive,
  "gmail-inbox": gmailInbox,
  "linear-issue": linearIssue,
  photoshop,
  "claude-desktop": claudeDesktop,
  "codex-app": codexApp,
  "claude-design": claudeDesign,
  "claude-design-canvas": claudeDesignCanvas,
  "meeting-recap": meetingRecap,
  "video-call": videoCall,
  "recorder-device": recorderDevice,
  "agent-approval": agentApproval,
  "obsidian-workspace": obsidianWorkspace,
  "notion-workspace": notionWorkspace,
  "crm-record": crmRecord,
  "phone-frame": phoneFrame,
  "assistant-widget": assistantWidget,
  "ai-playground": aiPlayground,
  "eink-display": einkDisplay,
  "automation-flow": automationFlow,
  "eval-runner": evalRunner,
  "media-player": mediaPlayer,
  "notebooklm": notebooklm,
  "elevenlabs": elevenlabs,
  "heygen": heygen,
  "vision-detect": visionDetect,
  "doc-extract": docExtract,
  "vision-playground": visionPlayground,
  "whiteboard": whiteboard,
  "voice-orb": voiceOrb,
  "event-model": eventModel,
  "event-model-canvas": eventModelCanvas,
};

export const ITEMS = registry.items as RegistryItem[];
export const WANTED = registry.wanted as string[];
export const REGISTRY_NAME = registry.name;

export const GROUP_ORDER = registry.groupOrder as string[];

/**
 * Grouped by family, in `groupOrder`, titles sorted inside each group.
 *
 * Grouping by `app` (the earlier behaviour) produced 20 groups for 24 items —
 * 15 of them singletons — and split Fireflies and Gmail across two headings
 * each because their `app` strings differed. `group` is the coarser axis that
 * actually collapses.
 */
export function itemsByGroup(): Array<[string, RegistryItem[]]> {
  const groups = new Map<string, RegistryItem[]>();
  for (const item of ITEMS) {
    const list = groups.get(item.group) ?? [];
    list.push(item);
    groups.set(item.group, list);
  }
  for (const list of groups.values()) {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  // Known groups first in the declared order, then anything unlisted.
  const known = GROUP_ORDER.filter((g) => groups.has(g));
  const extra = [...groups.keys()].filter((g) => !GROUP_ORDER.includes(g));
  return [...known, ...extra].map((g) => [g, groups.get(g)!]);
}

export function findItem(name: string | undefined): RegistryItem | undefined {
  return ITEMS.find((i) => i.name === name);
}
