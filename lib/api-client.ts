export type HealthResponse = {
  status: string;
  service: string;
  timestamp: string;
};

export type StreakResponse = {
  currentStreakDays: number;
  longestStreakDays: number;
  lastCheckInDate: string | null;
  hasCheckedInToday: boolean;
  timezone: string;
  weeklyActivity: Array<{
    date: string;
    checkedIn: boolean;
  }>;
};

export type Signal = {
  id: string;
  title: string;
  summary: string;
  whyItMatters: string;
  builderImpact: string;
  beginnerExplanation: string;
  technicalBreakdown: string;
  signalType: string;
  topics: string[];
  sourceCredibility: string;
  trustLevel: string;
  confidence: number;
  importanceScore: number;
  hypeScore: number;
  publishedAt: string;
  status: string;
  sources: Array<{
    id: string;
    name: string;
    url: string;
    type: string;
    trustLevel: string;
  }>;
};

export type TodayBrief = {
  date: string;
  timezone: string;
  headline: string;
  topSignals: Signal[];
  forYou: Array<{
    signalId: string;
    title: string;
    builderImpact: string;
  }>;
  quickQuestion: string;
};

export type SignalFeed = {
  items: Signal[];
  nextCursor: string | null;
  filters: {
    sort: string;
  };
};

export type SavedItems = {
  items: Array<{
    id: string;
    signalId: string;
    collectionId?: string;
    createdAt: string;
    signal: Signal;
  }>;
  collections: Array<{
    id: string;
    name: string;
  }>;
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

export async function getHealth(): Promise<HealthResponse> {
  return getJson<HealthResponse>("/v1/health", {
    status: "offline",
    service: "ai-signal-api",
    timestamp: new Date().toISOString(),
  });
}

export async function getStreak(): Promise<StreakResponse> {
  return getJson<StreakResponse>("/v1/streak", {
    currentStreakDays: 0,
    longestStreakDays: 0,
    lastCheckInDate: null,
    hasCheckedInToday: false,
    timezone: "Asia/Kolkata",
    weeklyActivity: Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));

      return {
        date: date.toISOString().slice(0, 10),
        checkedIn: false,
      };
    }),
  });
}

export async function getTodayBrief(): Promise<TodayBrief> {
  return getJson<TodayBrief>("/v1/brief/today", {
    date: "2026-07-30",
    timezone: "Asia/Kolkata",
    headline: "Today in AI",
    topSignals: fallbackSignals,
    forYou: fallbackSignals.map((signal) => ({
      signalId: signal.id,
      title: signal.title,
      builderImpact: signal.builderImpact,
    })),
    quickQuestion: "What changed that affects AI app builders today?",
  });
}

export async function getSignals(): Promise<SignalFeed> {
  return getJson<SignalFeed>("/v1/signals", {
    items: fallbackSignals,
    nextCursor: null,
    filters: {
      sort: "important",
    },
  });
}

export async function getSignal(signalId: string): Promise<Signal | null> {
  const fallback = fallbackSignals.find((signal) => signal.id === signalId) ?? null;
  return getJson<Signal | null>(`/v1/signals/${signalId}`, fallback);
}

export async function getSavedItems(): Promise<SavedItems> {
  return getJson<SavedItems>("/v1/saved", {
    items: [],
    collections: [
      {
        id: "col_read_later",
        name: "Read later",
      },
    ],
  });
}

export async function getPendingCurationItems(): Promise<{ items: Signal[] }> {
  return getJson<{ items: Signal[] }>("/v1/admin/curation/items", {
    items: fallbackSignals.filter((signal) => signal.status === "pending"),
  });
}

async function getJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

const fallbackSignals: Signal[] = [
  {
    id: "sig_openai_agents_sdk",
    title: "OpenAI expands agent-building primitives for production apps",
    summary:
      "OpenAI published updates aimed at making tool-using agents easier to build, observe, and control in production workflows.",
    whyItMatters:
      "The agent stack is moving from demos toward operational software with tracing, tool calls, and evaluation loops.",
    builderImpact:
      "Teams building AI copilots should design around tool permissions, logs, evals, and recovery paths.",
    beginnerExplanation:
      "An AI agent is a system that can use tools and take multiple steps to complete a task.",
    technicalBreakdown:
      "The architectural shift is separating model reasoning, tool execution, state, and observability.",
    signalType: "official_release",
    topics: ["agents", "developer-tools", "platforms"],
    sourceCredibility: "official",
    trustLevel: "tier_1_official",
    confidence: 92,
    importanceScore: 88,
    hypeScore: 42,
    publishedAt: "2026-07-30T04:00:00.000Z",
    status: "published",
    sources: [
      {
        id: "src_openai_blog",
        name: "OpenAI Blog",
        url: "https://openai.com/blog",
        type: "official_blog",
        trustLevel: "tier_1_official",
      },
    ],
  },
];
