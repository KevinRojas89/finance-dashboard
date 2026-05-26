import { Category, Transaction } from "../types";

export const CATEGORIES: Category[] = [
  { id: "housing", name: "Vivienda", color: "#3B82F6", budget: 700 },
  { id: "food", name: "Alimentación", color: "#10B981", budget: 500 },
  { id: "transport", name: "Transporte", color: "#F59E0B", budget: 350 },
  { id: "entertainment", name: "Entretenimiento", color: "#EC4899", budget: 200 },
  { id: "health", name: "Salud", color: "#8B5CF6", budget: 300 },
  { id: "others", name: "Otros", color: "#6B7280", budget: 150 },
];

export const TRANSACTIONS: Transaction[] = [
  {
    id: "1",
    name: "Salario",
    category: CATEGORIES[5],
    amount: 3200,
    date: "2024-05-25",
    type: "income",
  },
  {
    id: "2",
    name: "Arriendo",
    category: CATEGORIES[0],
    amount: 650,
    date: "2024-05-01",
    type: "expense",
  },
  {
    id: "3",
    name: "Supermercado",
    category: CATEGORIES[1],
    amount: 180,
    date: "2024-05-10",
    type: "expense",
  },
  {
    id: "4",
    name: "Netflix",
    category: CATEGORIES[3],
    amount: 15.99,
    date: "2024-05-15",
    type: "expense",
  },
  {
    id: "5",
    name: "Gasolina",
    category: CATEGORIES[2],
    amount: 80,
    date: "2024-05-12",
    type: "expense",
  },
  {
    id: "6",
    name: "Farmacia",
    category: CATEGORIES[4],
    amount: 45,
    date: "2024-05-20",
    type: "expense",
  },
  {
    id: "7",
    name: "Restaurante",
    category: CATEGORIES[1],
    amount: 60,
    date: "2024-05-18",
    type: "expense",
  },
  {
    id: "8",
    name: "Freelance",
    category: CATEGORIES[5],
    amount: 400,
    date: "2024-05-22",
    type: "income",
  },
  {
    id: "9",
    name: "Transporte público",
    category: CATEGORIES[2],
    amount: 40,
    date: "2024-05-08",
    type: "expense",
  },
  {
    id: "10",
    name: "Consulta médica",
    category: CATEGORIES[4],
    amount: 80,
    date: "2024-05-14",
    type: "expense",
  },
];

export const MONTHLY_TREND = [
  { month: "Ene", income: 2800, expenses: 2100 },
  { month: "Feb", income: 2900, expenses: 2050 },
  { month: "Mar", income: 3000, expenses: 1980 },
  { month: "Abr", income: 3100, expenses: 2200 },
  { month: "May", income: 3600, expenses: 2140 },
  { month: "Jun", income: 3400, expenses: 2300 },
];
