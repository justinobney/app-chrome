import ClaudeDesign, { type DesignProject } from "./chrome";
import type { Demo } from "../_shared/gallery";

/** Aspirational fixtures — see the note in `claude-desktop/demo.tsx`. */
export const sampleProjects: DesignProject[] = [
  { name: "Brand templates canvas", lastViewed: "1 minute ago", thumbnail: "accent" },
  { name: "Onboarding flow redesign", lastViewed: "4 days ago", thumbnail: "light" },
  { name: "Q3 board deck", lastViewed: "6 days ago", thumbnail: "dark" },
  { name: "Component library — v2", lastViewed: "2 weeks ago", thumbnail: "dark" },
];

export const demo: Demo = {
  stageWidth: 980,
  knobs: [
    { name: "showTemplates", label: "Template gallery", type: "boolean", default: true },
    { name: "showProjects", label: "Project table", type: "boolean", default: true },
    {
      name: "activeTab", label: "Tab", type: "select",
      options: ["Projects", "Design systems", "Templates"], default: "Projects",
    },
  ],
  render: (v) => (
    <ClaudeDesign
      promptText="Turn my notes into a presentation"
      designSystem="Obney AI Design System"
      template="None"
      model="Opus 4.8"
      projects={sampleProjects}
      activeTab={v.activeTab as string}
      showTemplates={v.showTemplates as boolean}
      showProjects={v.showProjects as boolean}
    />
  ),
};
