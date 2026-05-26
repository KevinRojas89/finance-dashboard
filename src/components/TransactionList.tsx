import React from "react";
import { ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { Transaction } from "../types";
import clsx from "clsx";

interface TransactionListProps {
  transactions: Transaction[];
}

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "short",
  }).format(new Date(dateStr));
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
}) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
        Últimas transacciones
      </h3>
      <ul className="divide-y divide-gray-50 dark:divide-gray-800">
        {transactions.map((txn) => (
          <li key={txn.id} className="flex items-center gap-3 py-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: txn.category.color + "22" }}
            >
              {txn.type === "income" ? (
                <ArrowUpCircle
                  className="w-5 h-5"
                  style={{ color: txn.category.color }}
                />
              ) : (
                <ArrowDownCircle
                  className="w-5 h-5"
                  style={{ color: txn.category.color }}
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {txn.name}
              </p>
              <p className="text-xs text-gray-400">
                {txn.category.name} · {formatDate(txn.date)}
              </p>
            </div>
            <span
              className={clsx("text-sm font-semibold tabular-nums", {
                "text-emerald-600 dark:text-emerald-400": txn.type === "income",
                "text-gray-700 dark:text-gray-300": txn.type === "expense",
              })}
            >
              {txn.type === "income" ? "+" : "-"}
              {formatCurrency(txn.amount)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
