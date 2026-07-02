"use client";

import { formatCurrency } from "@/lib/format";
import type { Expense } from "@/types/finance";

interface FixedExpensesProps {
  expenses: Expense[];
  onUpdate: (id: string, updates: Partial<Expense>) => void;
}

export function FixedExpenses({ expenses, onUpdate }: FixedExpensesProps) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <div className="mb-5 flex items-center gap-2">
        <span className="text-2xl">📌</span>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Gastos Fixos</h3>
          <p className="text-sm text-slate-500">
            Despesas recorrentes todo mês
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex-1">
              <p className="font-medium text-slate-800">{expense.name}</p>
              {expense.notes && (
                <p className="text-sm text-slate-500">{expense.notes}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">R$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={expense.amount || ""}
                onChange={(e) =>
                  onUpdate(expense.id, {
                    amount: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="0,00"
                className="w-32 rounded-lg border border-slate-200 bg-white px-3 py-2 text-right font-medium text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-right text-sm font-medium text-slate-600">
        Subtotal:{" "}
        <span className="text-blue-600">
          {formatCurrency(expenses.reduce((s, e) => s + e.amount, 0))}
        </span>
      </p>
    </section>
  );
}
