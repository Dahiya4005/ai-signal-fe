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
