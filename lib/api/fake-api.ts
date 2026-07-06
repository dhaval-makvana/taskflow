export type DashboardSummary = {
  stats: Array<{
    label: string;
    value: string;
    change: string;
  }>;
  widgets: Array<{
    id: string;
    label: string;
    value: string;
    tone: "sky" | "amber" | "emerald";
  }>;
  activity: Array<{
    id: string;
    title: string;
    meta: string;
    time: string;
  }>;
  nextPage: number | null;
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

export type CommentItem = {
  id: string;
  body: string;
  author: string;
  createdAt: string;
};

export type UploadTicket = {
  id: string;
  fileName: string;
  uploadUrl: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  createdAt: string;
};

const summary: DashboardSummary = {
  stats: [
    { label: "Open issues", value: "128", change: "+12 this week" },
    { label: "Deploy lead time", value: "3.8h", change: "-18% vs last sprint" },
    { label: "Support escalations", value: "9", change: "2 need triage" },
  ],
  widgets: [
    {
      id: "widget-1",
      label: "Sprint health",
      value: "87%",
      tone: "sky",
    },
    {
      id: "widget-2",
      label: "Blocked tasks",
      value: "14",
      tone: "amber",
    },
    {
      id: "widget-3",
      label: "Resolved this week",
      value: "43",
      tone: "emerald",
    },
  ],
  activity: [],
  nextPage: 2,
};

const dashboardActivity = [
  [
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
  [
    {
      id: "activity-4",
      title: "Mobile app bug bash notes merged into planning board",
      meta: "Mike Johnson linked 8 tickets to the release train",
      time: "2h ago",
    },
    {
      id: "activity-5",
      title: "Ops readiness doc updated with new rollback steps",
      meta: "Priya Sharma requested final sign-off from SRE",
      time: "3h ago",
    },
    {
      id: "activity-6",
      title: "Design handoff finalized for attachments tray refresh",
      meta: "Alex Chen moved implementation into next sprint",
      time: "5h ago",
    },
  ],
];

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

const commentFeed: CommentItem[] = [
  {
    id: "comment-1",
    body: "Can we keep the rollout checklist in sync with support handoff before Friday?",
    author: "Sarah Kim",
    createdAt: "18m ago",
  },
  {
    id: "comment-2",
    body: "@Priya Sharma I pulled the incident notes into the dashboard backlog.",
    author: "Alex Chen",
    createdAt: "42m ago",
  },
];

const notifications: NotificationItem[] = [
  {
    id: "notification-1",
    title: "Billing incident follow-up assigned",
    body: "Sarah Kim assigned you to validate the customer impact summary.",
    unread: true,
    createdAt: "5m ago",
  },
  {
    id: "notification-2",
    title: "Dashboard rollout moved to final QA",
    body: "Alex Chen requested a quick pass on widget copy before release.",
    unread: true,
    createdAt: "22m ago",
  },
  {
    id: "notification-3",
    title: "Search metrics report published",
    body: "Priya Sharma attached the first relevance snapshot to the weekly review.",
    unread: false,
    createdAt: "1h ago",
  },
  {
    id: "notification-4",
    title: "Attachment policy updated",
    body: "Upload size limits were increased for release media artifacts.",
    unread: false,
    createdAt: "3h ago",
  },
];

export async function getDashboardSummary(page = 1): Promise<DashboardSummary> {
  await sleep(160);
  return structuredClone({
    ...summary,
    activity: dashboardActivity[page - 1] ?? dashboardActivity[0],
    nextPage: dashboardActivity[page] ? page + 1 : null,
  });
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

export async function getComments(): Promise<CommentItem[]> {
  await sleep(140);

  return structuredClone(commentFeed);
}

export async function createComment(body: string): Promise<CommentItem> {
  await sleep(260);

  return {
    id: `comment-${Date.now()}`,
    body,
    author: "Sarah Kim",
    createdAt: "Just now",
  };
}

export async function createUploadTicket(
  fileName: string,
  size: number,
): Promise<UploadTicket> {
  await sleep(180);

  return {
    id: `upload-${fileName.toLowerCase().replace(/\s+/g, "-")}-${size}`,
    fileName,
    uploadUrl: `/uploads/${encodeURIComponent(fileName)}`,
  };
}

export async function getNotificationsPage(cursor = 0): Promise<{
  items: NotificationItem[];
  nextCursor: number | null;
}> {
  await sleep(160);

  const pageSize = 2;
  const items = notifications.slice(cursor, cursor + pageSize);
  const nextCursor = cursor + pageSize < notifications.length ? cursor + pageSize : null;

  return {
    items: structuredClone(items),
    nextCursor,
  };
}

export async function markNotificationRead(id: string): Promise<NotificationItem | null> {
  await sleep(120);

  const item = notifications.find((notification) => notification.id === id);

  if (!item) {
    return null;
  }

  item.unread = false;

  return structuredClone(item);
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}
