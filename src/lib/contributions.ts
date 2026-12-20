import { getSecret } from 'astro:env/server';
import { SOCIAL_LINKS } from './constants';

export type ContributionDay = {
  date: string;
  count: number;
  /** 0 = none … 4 = most */
  level: 0 | 1 | 2 | 3 | 4;
};
export type Contributions = {
  total: number;
  weeks: ContributionDay[][];
};

const LOGIN = new URL(SOCIAL_LINKS.github.href).pathname.slice(1);

// No repository fields on purpose: private repository names must never leave GitHub.
const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

/** Returns null on a missing token, an HTTP or GraphQL error, or after 3 seconds. */
export async function getContributions(): Promise<Contributions | null> {
  const token = getSecret('GITHUB_CONTRIBUTIONS_TOKEN');
  if (!token) return null;
  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-contributions',
      },
      body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;
    const json = await response.json();
    const calendar = json?.data?.user?.contributionsCollection
      ?.contributionCalendar as
      | {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: keyof typeof LEVELS;
            }[];
          }[];
        }
      | undefined;
    if (!calendar || json.errors || !calendar.weeks.length) return null;
    return {
      total: calendar.totalContributions,
      weeks: calendar.weeks.map((week) =>
        week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVELS[day.contributionLevel] ?? 0,
        })),
      ),
    };
  } catch {
    return null;
  }
}
