import { formatCurrency } from "@/lib/format";

interface SummaryCardsProps {
  totalIncome: number;
  totalFixedIncome: number;
  totalExtraIncome: number;
  totalExpenses: number;
  monthlyBalance: number;
  savings: number;
}

export function SummaryCards({
  totalIncome,
  totalFixedIncome,
  totalExtraIncome,
  totalExpenses,
  monthlyBalance,
  savings,
}: SummaryCardsProps) {
  const balanceColor =
    monthlyBalance >= 0
      ? "from-emerald-500 to-teal-600"
      : "from-red-500 to-rose-600";

  const cards = [
    {
      label: "Receita do Mês",
      value: totalIncome,
      subtitle: `Salário ${formatCurrency(totalFixedIncome)} · Extra ${formatCurrency(totalExtraIncome)}`,
      color: "from-violet-500 to-purple-600",
      icon: "💵",
    },
    {
      label: "Gastos do Mês",
      value: totalExpenses,
      subtitle: "Fixos + variáveis",
      color: "from-blue-500 to-blue-600",
      icon: "📤",
    },
    {
      label: "Saldo do Mês",
      value: monthlyBalance,
      subtitle: monthlyBalance >= 0 ? "Sobra este mês" : "No negativo",
      color: balanceColor,
      icon: monthlyBalance >= 0 ? "✅" : "⚠️",
    },
    {
      label: "Total Guardado",
      value: savings,
      subtitle: "Sua reserva atual",
      color: "from-amber-500 to-orange-500",
      icon: "🏦",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-2xl bg-gradient-to-br ${card.color} p-5 text-white shadow-lg`}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium opacity-90">{card.label}</span>
            <span className="text-xl">{card.icon}</span>
          </div>
          <p className="mt-3 text-2xl font-bold tracking-tight">
            {formatCurrency(card.value)}
          </p>
          {card.subtitle && (
            <p className="mt-1 text-xs opacity-80">{card.subtitle}</p>
          )}
        </div>
      ))}
    </div>
  );
}
