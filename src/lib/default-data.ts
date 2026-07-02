import type { Expense, Income, SavingsGoal } from "@/types/finance";

export const FIXED_EXPENSE_TEMPLATES: Omit<Expense, "id" | "date">[] = [
  {
    name: "Cartão de Crédito",
    amount: 0,
    type: "fixed",
    category: "cartao",
    notes: "Fatura mensal do cartão",
  },
  {
    name: "Acordo CLL",
    amount: 0,
    type: "fixed",
    category: "acordo-cll",
    notes: "Parcela do acordo com a CLL",
  },
  {
    name: "Plano de Celular",
    amount: 0,
    type: "fixed",
    category: "celular",
    notes: "Mensalidade do plano móvel",
  },
];

export const FIXED_INCOME_TEMPLATES: Omit<Income, "id" | "date">[] = [
  {
    name: "Salário",
    amount: 0,
    type: "fixed",
    category: "salario",
    notes: "Renda fixa mensal",
  },
];

export const DEFAULT_GOAL: SavingsGoal = {
  name: "iPhone 16",
  targetAmount: 8499,
};

export function createDefaultFixedExpenses(monthKey: string): Expense[] {
  return FIXED_EXPENSE_TEMPLATES.map((template) => ({
    ...template,
    id: crypto.randomUUID(),
    date: `${monthKey}-01`,
  }));
}

export function createDefaultFixedIncomes(monthKey: string): Income[] {
  return FIXED_INCOME_TEMPLATES.map((template) => ({
    ...template,
    id: crypto.randomUUID(),
    date: `${monthKey}-01`,
  }));
}
