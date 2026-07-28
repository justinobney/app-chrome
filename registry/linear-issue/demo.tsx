import LinearIssue, { type IssuePriority, type IssueStatus } from "./chrome";
import type { Demo } from "../_shared/gallery";

export const demo: Demo = {
  stageWidth: 780,
  knobs: [
    {
      name: "status", label: "Status", type: "select",
      options: ["backlog", "todo", "in-progress", "done", "canceled"],
      default: "in-progress",
    },
    {
      name: "priority", label: "Priority", type: "select",
      options: ["none", "low", "medium", "high", "urgent"],
      default: "high",
    },
    { name: "showSubIssues", label: "Sub-issues", type: "boolean", default: true },
  ],
  render: (v) => (
    <LinearIssue
      identifier="ENG-124"
      title="Automate the weekly reporting rollup"
      status={v.status as IssueStatus}
      priority={v.priority as IssuePriority}
      assignee="A. Rivera"
      project="Reporting"
      labels={[
        { name: "integration", color: "blue" },
        { name: "customer-request", color: "purple" },
      ]}
      description={[
        "Weekly reporting currently takes six hours of manual consolidation across three systems.",
        "",
        "Target: under thirty minutes, delivered Monday 08:00, with exception reporting for anything that failed to sync.",
      ]}
      subIssues={
        v.showSubIssues
          ? [
              { identifier: "ENG-125", title: "Read-only calendar integration", status: "done" },
              { identifier: "ENG-126", title: "Weekly rollup job", status: "in-progress" },
              { identifier: "ENG-127", title: "Exception report", status: "todo" },
              { identifier: "ENG-128", title: "Backfill historical weeks", status: "backlog" },
            ]
          : []
      }
    />
  ),
};
