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

export type LoginPayload = {
  email: string;
  password: string;
  rememberMe: boolean;
};

export type LoginResponse = {
  session: {
    userId: string;
    name: string;
    email: string;
    role: "Admin" | "Manager" | "Member";
    workspace: string;
  };
};

export type WorkspaceSearchResponse = {
  items: Array<{
    id: string;
    title: string;
    type: "Issue" | "Project" | "Document";
    owner: string;
    status: string;
    updatedAt: string;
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

const demoUsers = [
  {
    id: "user-sarah",
    email: "sarah@taskflow.dev",
    password: "taskflow123",
    name: "Sarah Kim",
    role: "Admin" as const,
    workspace: "TaskFlow Cloud",
  },
  {
    id: "user-priya",
    email: "priya@taskflow.dev",
    password: "taskflow123",
    name: "Priya Sharma",
    role: "Manager" as const,
    workspace: "TaskFlow Cloud",
  },
];

const searchIndex: WorkspaceSearchResponse["items"] = [
  {
    id: "search-1",
    title: "Payments API migration checklist",
    type: "Document",
    owner: "Priya Sharma",
    status: "Updated",
    updatedAt: "2h ago",
  },
  {
    id: "search-2",
    title: "Billing incident hotfix follow-up",
    type: "Issue",
    owner: "Sarah Kim",
    status: "In Progress",
    updatedAt: "32m ago",
  },
  {
    id: "search-3",
    title: "Customer workspace onboarding",
    type: "Project",
    owner: "Mike Johnson",
    status: "Planned",
    updatedAt: "1d ago",
  },
  {
    id: "search-4",
    title: "Search relevance tuning",
    type: "Issue",
    owner: "Alex Chen",
    status: "Backlog",
    updatedAt: "5d ago",
  },
];

export async function getDashboardSummary(): Promise<DashboardSummary> {
  await sleep(160);
  return structuredClone(summary);
}

export async function loginWithPassword(
  payload: LoginPayload,
): Promise<LoginResponse> {
  await sleep(550);

  const match = demoUsers.find((user) => user.email === payload.email);

  if (!match || match.password !== payload.password) {
    throw new Error("Invalid email or password");
  }

  return {
    session: {
      userId: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      workspace: match.workspace,
    },
  };
}

export async function searchWorkspace(
  query: string,
): Promise<WorkspaceSearchResponse> {
  await sleep(220);

  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return {
      items: searchIndex.slice(0, 3),
    };
  }

  return {
    items: searchIndex.filter((item) => {
      return [item.title, item.owner, item.type, item.status]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    }),
  };
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
