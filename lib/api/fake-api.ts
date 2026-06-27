export type DashboardSummary = {
  stats: Array<{
    label: string;
    value: string;
    change: string;
  }>;
  activity: Array<{
    id: string;
    title: string;
    meta: string;
    time: string;
  }>;
};

const summary: DashboardSummary = {
  stats: [
    { label: "Open issues", value: "128", change: "+12 this week" },
    { label: "Deploy lead time", value: "3.8h", change: "-18% vs last sprint" },
    { label: "Support escalations", value: "9", change: "2 need triage" },
  ],
  activity: [
    {
      id: "activity-1",
      title: "Payments API migration moved to In Review",
      meta: "Priya Sharma reassigned the rollout checklist",
      time: "8m ago",
    },
    {
      id: "activity-2",
      title: "Design QA requested on shared comment composer",
      meta: "Alex Chen tagged Web Platform and Support Ops",
      time: "24m ago",
    },
    {
      id: "activity-3",
      title: "Incident retrospective published for sync backlog spike",
      meta: "Sarah Kim added 5 follow-up tasks",
      time: "1h ago",
    },
  ],
};

export async function getDashboardSummary(): Promise<DashboardSummary> {
  await sleep(160);
  return structuredClone(summary);
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
