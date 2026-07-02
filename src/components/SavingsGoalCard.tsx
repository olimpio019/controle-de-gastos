"use client";

import { formatCurrency } from "@/lib/format";
import type { SavingsGoal } from "@/types/finance";

interface SavingsGoalCardProps {
  savings: number;
  goal: SavingsGoal;
  progress: number;
  remaining: number;
  monthlyBalance: number;
  onUpdateSavings: (value: number) => void;
  onUpdateGoal: (updates: Partial<SavingsGoal>) => void;
}

export function SavingsGoalCard({
  savings,
  goal,
  progress,
  remaining,
  monthlyBalance,
  onUpdateSavings,
  onUpdateGoal,
}: SavingsGoalCardProps) {
  const monthsToGoal =
    monthlyBalance > 0 ? Math.ceil(remaining / monthlyBalance) : null;

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <div className="mb-6 flex items-center gap-3">
        <span className="text-3xl">📱</span>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            Meta: {goal.name}
          </h3>
          <p className="text-sm text-slate-500">
            Acompanhe quanto falta para realizar seu objetivo
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Quanto tenho guardado
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">R$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={savings || ""}
              onChange={(e) =>
                onUpdateSavings(parseFloat(e.target.value) || 0)
              }
              placeholder="0,00"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-800 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
          <label className="mb-2 block text-sm font-medium text-slate-600">
            Valor do {goal.name}
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">R$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={goal.targetAmount || ""}
              onChange={(e) =>
                onUpdateGoal({
                  targetAmount: parseFloat(e.target.value) || 0,
                })
              }
              placeholder="0,00"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-800 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
            />
          </div>
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700">
          {formatCurrency(savings)} de {formatCurrency(goal.targetAmount)}
        </span>
        <span className="font-bold text-amber-600">
          {progress.toFixed(0)}%
        </span>
      </div>

      <div className="h-4 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
        <p>
          Faltam:{" "}
          <span className="font-semibold text-slate-800">
            {formatCurrency(remaining)}
          </span>
        </p>
        {monthsToGoal !== null ? (
          <p>
            Estimativa:{" "}
            <span className="font-semibold text-slate-800">
              ~{monthsToGoal} {monthsToGoal === 1 ? "mês" : "meses"}
            </span>{" "}
            (com o saldo atual do mês)
          </p>
        ) : (
          <p className="text-slate-400">
            Preencha receitas e gastos para estimar quando atingir a meta
          </p>
        )}
      </div>

      {progress >= 100 && (
        <div className="mt-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 p-4 text-center">
          <p className="font-semibold text-emerald-700">
            🎉 Parabéns! Você atingiu a meta do {goal.name}!
          </p>
        </div>
      )}
    </section>
  );
}
