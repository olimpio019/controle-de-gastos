export type ExpenseType = "fixed" | "variable";
export type IncomeType = "fixed" | "extra";

export interface Expense {
  id: string;
  name: string;
  amount: number;
  type: ExpenseType;
  category?: string;
  date: string;
  notes?: string;
}

export interface Income {
  id: string;
  name: string;
  amount: number;
  type: IncomeType;
  category?: string;
  date: string;
  notes?: string;
}

export interface SavingsGoal {
  name: string;
  targetAmount: number;
}

export interface MonthlyData {
  month: string;
  expenses: Expense[];
  incomes: Income[];
}

export interface FinanceState {
  months: Record<string, MonthlyData>;
  savings: number;
  goal: SavingsGoal;
}
