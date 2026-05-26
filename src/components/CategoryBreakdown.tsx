import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CategorySummary } from "../types";

interface CategoryBreakdownProps {
  summaries: CategorySummary[];
}

export const CategoryBreakdown: React.FC<CategoryBreakdownProps> = ({
  summaries,
}) => {
  const data = summaries.map((s) => ({
    name: s.category.name,
    value: s.total,
    color: s.category.color,
  }));

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
        Gastos por categoría
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) =>
              new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "USD",
              }).format(value)
            }
          />
          <Legend
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-2">
        {summaries.map((s) => (
          <div key={s.category.id}>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>{s.category.name}</span>
              <span>
                ${s.total.toFixed(0)} / ${s.category.budget} (
                {s.budgetUsed}%)
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(s.budgetUsed, 100)}%`,
                  backgroundColor:
                    s.budgetUsed > 100
                      ? "#EF4444"
                      : s.category.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
