"use client";

import { formatCurrency } from "@/lib/format";
import type { Income } from "@/types/finance";

interface FixedIncomeProps {
  incomes: Income[];
  onUpdate: (id: string, updates: Partial<Income>) => void;
}

export function FixedIncome({ incomes, onUpdate }: FixedIncomeProps) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <div className="mb-5 flex items-center gap-2">
        <span className="text-2xl">💼</span>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Salário Fixo</h3>
          <p className="text-sm text-slate-500">Renda mensal que você recebe</p>
        </div>
      </div>

      <div className="space-y-3">
        {incomes.map((income) => (
          <div
            key={income.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex-1">
              <p className="font-medium text-slate-800">{income.name}</p>
              {income.notes && (
                <p className="text-sm text-slate-500">{income.notes}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">R$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={income.amount || ""}
                onChange={(e) =>
                  onUpdate(income.id, {
                    amount: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="0,00"
                className="w-32 rounded-lg border border-slate-200 bg-white px-3 py-2 text-right font-medium text-slate-800 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-right text-sm font-medium text-slate-600">
        Subtotal:{" "}
        <span className="text-violet-600">
          {formatCurrency(incomes.reduce((s, i) => s + i.amount, 0))}
        </span>
      </p>
    </section>
  );
}
