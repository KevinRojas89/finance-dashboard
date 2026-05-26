import { useMemo } from "react";
import { Transaction, CategorySummary, MonthSummary } from "../types";
import { CATEGORIES } from "../data/mockData";

export function useFinanceStats(transactions: Transaction[]) {
  const summary = useMemo<MonthSummary>(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + t.amount, 0);

    const expenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expenses;
    const savingsRate = income > 0 ? Math.round((balance / income) * 100) : 0;

    return { month: "Mayo 2024", income, expenses, balance, savingsRate };
  }, [transactions]);

  const categorySummaries = useMemo<CategorySummary[]>(() => {
    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + t.amount, 0);

    return CATEGORIES.map((category) => {
      const total = transactions
        .filter((t) => t.type === "expense" && t.category.id === category.id)
        .reduce((acc, t) => acc + t.amount, 0);

      return {
        category,
        total,
        percentage: totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0,
        budgetUsed: Math.round((total / category.budget) * 100),
      };
    }).filter((s) => s.total > 0);
  }, [transactions]);

  const recentTransactions = useMemo(
    () =>
      [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5),
    [transactions]
  );

  return { summary, categorySummaries, recentTransactions };
}
