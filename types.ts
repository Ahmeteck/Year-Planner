export type ViewLevel = 'LOGIN' | 'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY';

// A generic goal item used for everything from Year Goals to Daily Tasks
export interface PlanItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

// The structure of the stored data.
// We use a flat map where the key represents the context (e.g., "2026", "2026-Q1", "2026-01-W1", "2026-01-01")
export interface AppData {
  [key: string]: PlanItem[];
}

export interface NavigationState {
  currentLevel: ViewLevel;
  year: number;
  quarter: number | null; // 1-4
  month: number | null; // 0-11 (JS convention)
  week: number | null; // 1-5 (Relative to month)
  day: number | null; // 1-31
}

export interface Settings {
  darkMode: boolean;
  soundEnabled: boolean;
}