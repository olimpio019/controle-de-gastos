"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import type { Income } from "@/types/finance";

interface ExtraIncomeProps {
  incomes: Income[];
  currentMonth: string;
  onAdd: (income: Omit<Income, "id" | "type">) => void;
  onRemove: (id: string) => void;
}

export function ExtraIncome({
  incomes,
  currentMonth,
  onAdd,
  onRemove,
}: ExtraIncomeProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;

    onAdd({
      name: name.trim(),
      amount: parseFloat(amount) || 0,
      category: category.trim() || undefined,
      notes: notes.trim() || undefined,
      date: `${currentMonth}-01`,
    });

    setName("");
    setAmount("");
    setCategory("");
    setNotes("");
  };

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md">
      <div className="mb-5 flex items-center gap-2">
        <span className="text-2xl">💸</span>
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            Renda Extra
          </h3>
          <p className="text-sm text-slate-500">
            Valores que você ganha por fora
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mb-6 grid gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ex: Freelance, bico, venda *"
          required
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Valor (R$) *"
          required
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Categoria (opcional)"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Observação (opcional)"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="submit"
          className="sm:col-span-2 rounded-lg bg-gradient-to-r from-violet-500 to-purple-600 px-4 py-2.5 font-medium text-white shadow-md transition hover:opacity-90 active:scale-[0.98]"
        >
          + Adicionar renda extra
        </button>
      </form>

      {incomes.length === 0 ? (
        <p className="py-8 text-center text-slate-400">
          Nenhuma renda extra registrada neste mês.
        </p>
      ) : (
        <div className="space-y-2">
          {incomes.map((income) => (
            <div
              key={income.id}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4"
            >
              <div>
                <p className="font-medium text-slate-800">{income.name}</p>
                <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                  {income.category && (
                    <span className="rounded-full bg-violet-100 px-2 py-0.5 text-violet-700">
                      {income.category}
                    </span>
                  )}
                  {income.notes && <span>{income.notes}</span>}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-violet-600">
                  {formatCurrency(income.amount)}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(income.id)}
                  className="rounded-lg px-2 py-1 text-sm text-red-500 transition hover:bg-red-50"
                  aria-label={`Remover ${income.name}`}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {incomes.length > 0 && (
        <p className="mt-4 text-right text-sm font-medium text-slate-600">
          Subtotal:{" "}
          <span className="text-violet-600">
            {formatCurrency(incomes.reduce((s, i) => s + i.amount, 0))}
          </span>
        </p>
      )}
    </section>
  );
}
