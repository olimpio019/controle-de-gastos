import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <header className="mx-auto mb-10 max-w-4xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Controle de Gastos
        </h1>
        <p className="mt-2 text-slate-500">
          Receitas, gastos, poupança e meta do iPhone 16
        </p>
      </header>

      <Dashboard />
    </main>
  );
}
