import { formatMonthLabel, shiftMonth } from "@/lib/format";

interface MonthSelectorProps {
  currentMonth: string;
  onChange: (monthKey: string) => void;
}

export function MonthSelector({ currentMonth, onChange }: MonthSelectorProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        onClick={() => onChange(shiftMonth(currentMonth, -1))}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-slate-50 active:scale-95"
        aria-label="Mês anterior"
      >
        ←
      </button>
      <h2 className="min-w-[200px] text-center text-xl font-semibold capitalize text-slate-800">
        {formatMonthLabel(currentMonth)}
      </h2>
      <button
        type="button"
        onClick={() => onChange(shiftMonth(currentMonth, 1))}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:bg-slate-50 active:scale-95"
        aria-label="Próximo mês"
      >
        →
      </button>
    </div>
  );
}
