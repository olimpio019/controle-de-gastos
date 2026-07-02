"use client";

import { ExtraIncome } from "@/components/ExtraIncome";
import { FixedExpenses } from "@/components/FixedExpenses";
import { FixedIncome } from "@/components/FixedIncome";
import { MonthSelector } from "@/components/MonthSelector";
import { SavingsGoalCard } from "@/components/SavingsGoalCard";
import { SummaryCards } from "@/components/SummaryCards";
import { VariableExpenses } from "@/components/VariableExpenses";
import { useFinance } from "@/hooks/useFinance";

export function Dashboard() {
  const {
    hydrated,
    currentMonth,
    selectMonth,
    savings,
    goal,
    goalProgress,
    goalRemaining,
    fixedExpenses,
    variableExpenses,
    fixedIncomes,
    extraIncomes,
    totalExtraIncome,
    totalFixedIncome,
    totalExpenses,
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
  } = useFinance();

  if (!hydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <MonthSelector currentMonth={currentMonth} onChange={selectMonth} />

      <SummaryCards
        totalIncome={totalIncome}
        totalFixedIncome={totalFixedIncome}
        totalExtraIncome={totalExtraIncome}
        totalExpenses={totalExpenses}
        monthlyBalance={monthlyBalance}
        savings={savings}
      />

      <SavingsGoalCard
        savings={savings}
        goal={goal}
        progress={goalProgress}
        remaining={goalRemaining}
        monthlyBalance={monthlyBalance}
        onUpdateSavings={updateSavings}
        onUpdateGoal={updateGoal}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <FixedIncome incomes={fixedIncomes} onUpdate={updateIncome} />
        <ExtraIncome
          incomes={extraIncomes}
          currentMonth={currentMonth}
          onAdd={addExtraIncome}
          onRemove={removeIncome}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <FixedExpenses expenses={fixedExpenses} onUpdate={updateExpense} />
        <VariableExpenses
          expenses={variableExpenses}
          currentMonth={currentMonth}
          onAdd={addVariableExpense}
          onRemove={removeExpense}
        />
      </div>
    </div>
  );
}
