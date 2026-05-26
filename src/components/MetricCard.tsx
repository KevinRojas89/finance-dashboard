import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import clsx from "clsx";

interface MetricCardProps {
  label: string;
  value: string;
  delta?: number;
  deltaLabel?: string;
  variant?: "default" | "success" | "danger";
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  delta,
  deltaLabel,
  variant = "default",
}) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 flex flex-col gap-1">
      <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">
        {label}
      </span>
      <span
        className={clsx("text-2xl font-semibold", {
          "text-gray-900 dark:text-white": variant === "default",
          "text-emerald-600 dark:text-emerald-400": variant === "success",
          "text-red-500 dark:text-red-400": variant === "danger",
        })}
      >
        {value}
      </span>
      {delta !== undefined && (
        <div className="flex items-center gap-1 text-xs">
          {delta >= 0 ? (
            <TrendingUp className="w-3 h-3 text-emerald-500" />
          ) : (
            <TrendingDown className="w-3 h-3 text-red-500" />
          )}
          <span className={delta >= 0 ? "text-emerald-600" : "text-red-500"}>
            {deltaLabel || `${Math.abs(delta)}%`}
          </span>
          <span className="text-gray-400">vs mes anterior</span>
        </div>
      )}
    </div>
  );
};
