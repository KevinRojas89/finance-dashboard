export interface Transaction {
  id: string;
  name: string;
  category: Category;
  amount: number;
  date: string;
  type: "income" | "expense";
}

export interface Category {
  id: string;
  name: string;
  color: string;
  budget: number;
}

export interface MonthSummary {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  savingsRate: number;
}

export interface CategorySummary {
  category: Category;
  total: number;
  percentage: number;
  budgetUsed: number;
}
