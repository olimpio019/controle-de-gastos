"use client";

import { useCallback, useEffect, useState } from "react";
import { getCurrentMonthKey } from "@/lib/format";
import { ensureMonth, loadFinanceState, saveFinanceState } from "@/lib/storage";
import type { Expense, FinanceState, Income, SavingsGoal } from "@/types/finance";

export function useFinance() {
  const [state, setState] = useState<FinanceState>(() => ({
    months: {},
    savings: 0,
    goal: { name: "iPhone 16", targetAmount: 8499 },
  }));
  const [currentMonth, setCurrentMonth] = useState(getCurrentMonthKey);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadFinanceState();
    const monthKey = getCurrentMonthKey();
    ensureMonth(loaded, monthKey);
    setState(loaded);
    setCurrentMonth(monthKey);
    setHydrated(true);
  }, []);

  const persist = useCallback((next: FinanceState) => {
    setState(next);
    saveFinanceState(next);
  }, []);

  const selectMonth = useCallback(
    (monthKey: string) => {
      const next = { ...state, months: { ...state.months } };
      ensureMonth(next, monthKey);
      persist(next);
      setCurrentMonth(monthKey);
    },
    [persist, state],
  );

  const monthData = state.months[currentMonth];
  const expenses = monthData?.expenses ?? [];
  const incomes = monthData?.incomes ?? [];

  const fixedExpenses = expenses.filter((e) => e.type === "fixed");
  const variableExpenses = expenses.filter((e) => e.type === "variable");
  const fixedIncomes = incomes.filter((i) => i.type === "fixed");
  const extraIncomes = incomes.filter((i) => i.type === "extra");

  const totalFixedExpenses = fixedExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalVariableExpenses = variableExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalExpenses = totalFixedExpenses + totalVariableExpenses;

  const totalFixedIncome = fixedIncomes.reduce((sum, i) => sum + i.amount, 0);
  const totalExtraIncome = extraIncomes.reduce((sum, i) => sum + i.amount, 0);
  const totalIncome = totalFixedIncome + totalExtraIncome;

  const monthlyBalance = totalIncome - totalExpenses;
  const goalProgress = state.goal.targetAmount > 0
    ? Math.min((state.savings / state.goal.targetAmount) * 100, 100)
    : 0;
  const goalRemaining = Math.max(state.goal.targetAmount - state.savings, 0);

  const updateExpense = useCallback(
    (id: string, updates: Partial<Expense>) => {
      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            expenses: state.months[currentMonth].expenses.map((e) =>
              e.id === id ? { ...e, ...updates } : e,
            ),
          },
        },
      };
      persist(next);
    },
    [currentMonth, persist, state],
  );

  const updateIncome = useCallback(
    (id: string, updates: Partial<Income>) => {
      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            incomes: state.months[currentMonth].incomes.map((i) =>
              i.id === id ? { ...i, ...updates } : i,
            ),
          },
        },
      };
      persist(next);
    },
    [currentMonth, persist, state],
  );

  const addVariableExpense = useCallback(
    (expense: Omit<Expense, "id" | "type">) => {
      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            expenses: [
              ...state.months[currentMonth].expenses,
              {
                ...expense,
                id: crypto.randomUUID(),
                type: "variable" as const,
              },
            ],
          },
        },
      };
      persist(next);
    },
    [currentMonth, persist, state],
  );

  const addExtraIncome = useCallback(
    (income: Omit<Income, "id" | "type">) => {
      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            incomes: [
              ...state.months[currentMonth].incomes,
              {
                ...income,
                id: crypto.randomUUID(),
                type: "extra" as const,
              },
            ],
          },
        },
      };
      persist(next);
    },
    [currentMonth, persist, state],
  );

  const removeExpense = useCallback(
    (id: string) => {
      const expense = expenses.find((e) => e.id === id);
      if (!expense || expense.type === "fixed") return;

      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            expenses: state.months[currentMonth].expenses.filter(
              (e) => e.id !== id,
            ),
          },
        },
      };
      persist(next);
    },
    [currentMonth, expenses, persist, state],
  );

  const removeIncome = useCallback(
    (id: string) => {
      const income = incomes.find((i) => i.id === id);
      if (!income || income.type === "fixed") return;

      const next = {
        ...state,
        months: {
          ...state.months,
          [currentMonth]: {
            ...state.months[currentMonth],
            incomes: state.months[currentMonth].incomes.filter(
              (i) => i.id !== id,
            ),
          },
        },
      };
      persist(next);
    },
    [currentMonth, incomes, persist, state],
  );

  const updateSavings = useCallback(
    (savings: number) => {
      persist({ ...state, savings: Math.max(0, savings) });
    },
    [persist, state],
  );

  const updateGoal = useCallback(
    (updates: Partial<SavingsGoal>) => {
      persist({
        ...state,
        goal: { ...state.goal, ...updates },
      });
    },
    [persist, state],
  );

  return {
    hydrated,
    currentMonth,
    selectMonth,
    savings: state.savings,
    goal: state.goal,
    goalProgress,
    goalRemaining,
    fixedExpenses,
    variableExpenses,
    fixedIncomes,
    extraIncomes,
    totalFixedExpenses,
    totalVariableExpenses,
    totalExpenses,
    totalFixedIncome,
    totalExtraIncome,
    totalIncome,
    monthlyBalance,
    updateExpense,
    updateIncome,
    addVariableExpense,
    addExtraIncome,
    removeExpense,
    removeIncome,
    updateSavings,
    updateGoal,
  };
}
