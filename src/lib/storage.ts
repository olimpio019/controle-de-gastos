import {
  createDefaultFixedExpenses,
  createDefaultFixedIncomes,
  DEFAULT_GOAL,
} from "@/lib/default-data";
import type { FinanceState, MonthlyData } from "@/types/finance";

const STORAGE_KEY = "controle-gastos-v2";
const LEGACY_STORAGE_KEY = "controle-gastos-v1";

function createEmptyState(): FinanceState {
  return {
    months: {},
    savings: 0,
    goal: { ...DEFAULT_GOAL },
  };
}

function migrateLegacyState(raw: unknown): FinanceState {
  const legacy = raw as { months?: Record<string, { month: string; expenses: MonthlyData["expenses"] }> };
  const state = createEmptyState();

  if (legacy.months) {
    for (const [key, monthData] of Object.entries(legacy.months)) {
      state.months[key] = {
        month: monthData.month,
        expenses: monthData.expenses,
        incomes: createDefaultFixedIncomes(key),
      };
    }
  }

  return state;
}

function normalizeState(raw: unknown): FinanceState {
  const data = raw as Partial<FinanceState>;

  if (!data.months) {
    return migrateLegacyState(raw);
  }

  const state: FinanceState = {
    months: {},
    savings: data.savings ?? 0,
    goal: data.goal ?? { ...DEFAULT_GOAL },
  };

  for (const [key, monthData] of Object.entries(data.months)) {
    state.months[key] = {
      month: monthData.month,
      expenses: monthData.expenses ?? createDefaultFixedExpenses(key),
      incomes: monthData.incomes ?? createDefaultFixedIncomes(key),
    };
  }

  return state;
}

export function loadFinanceState(): FinanceState {
  if (typeof window === "undefined") {
    return createEmptyState();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalizeState(JSON.parse(raw));

    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const migrated = migrateLegacyState(JSON.parse(legacy));
      saveFinanceState(migrated);
      return migrated;
    }

    return createEmptyState();
  } catch {
    return createEmptyState();
  }
}

export function saveFinanceState(state: FinanceState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function ensureMonth(state: FinanceState, monthKey: string): MonthlyData {
  if (!state.months[monthKey]) {
    state.months[monthKey] = {
      month: monthKey,
      expenses: createDefaultFixedExpenses(monthKey),
      incomes: createDefaultFixedIncomes(monthKey),
    };
  } else if (!state.months[monthKey].incomes) {
    state.months[monthKey].incomes = createDefaultFixedIncomes(monthKey);
  }

  return state.months[monthKey];
}
