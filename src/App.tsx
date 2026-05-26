import React, { useState } from "react";
import { PlusCircle, LayoutDashboard } from "lucide-react";
import { MetricCard } from "./components/MetricCard";
import { TransactionList } from "./components/TransactionList";
import { CategoryBreakdown } from "./components/CategoryBreakdown";
import { TrendChart } from "./components/TrendChart";
import { useFinanceStats } from "./hooks/useFinanceStats";
import { TRANSACTIONS } from "./data/mockData";
import { Transaction } from "./types";

function App() {
  const [transactions] = useState<Transaction[]>(TRANSACTIONS);
  const { summary, categorySummaries, recentTransactions } =
    useFinanceStats(transactions);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-emerald-500" />
            <span className="font-semibold text-lg">FinanceTracker</span>
          </div>
          <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <PlusCircle className="w-4 h-4" />
            Nueva transacción
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Resumen — {summary.month}</h1>
          <p className="text-gray-500 text-sm mt-1">
            Tasa de ahorro este mes:{" "}
            <span className="font-semibold text-emerald-500">
              {summary.savingsRate}%
            </span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <MetricCard
            label="Ingresos"
            value={`$${summary.income.toLocaleString()}`}
            delta={5}
            variant="success"
          />
          <MetricCard
            label="Gastos"
            value={`$${summary.expenses.toLocaleString()}`}
            delta={-8}
            variant="danger"
          />
          <MetricCard
            label="Balance"
            value={`$${summary.balance.toLocaleString()}`}
            deltaLabel={`Ahorro ${summary.savingsRate}%`}
            delta={summary.balance >= 0 ? 1 : -1}
            variant={summary.balance >= 0 ? "success" : "danger"}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <CategoryBreakdown summaries={categorySummaries} />
          <TransactionList transactions={recentTransactions} />
        </div>

        <TrendChart />
      </main>
    </div>
  );
}

export default App;
