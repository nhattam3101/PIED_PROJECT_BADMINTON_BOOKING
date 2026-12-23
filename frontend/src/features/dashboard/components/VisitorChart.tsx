import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { VisitorData } from "../types";

interface VisitorChartProps {
  data: VisitorData[];
  visitorsToday: number;
  visitorsThisWeek: number;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="bg-card rounded-xl px-3 py-2 shadow-lg"
      style={{ border: "1px solid var(--border)" }}
    >
      <p
        style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          color: "var(--foreground)",
          marginBottom: "4px",
        }}
      >
        {label}
      </p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ fontSize: "0.7rem", color: p.color }}>
          {p.name}:{" "}
          <strong>
            {typeof p.value === "number" && p.value > 100
              ? p.value.toLocaleString()
              : p.value}
          </strong>
        </p>
      ))}
    </div>
  );
};

export function VisitorChart({
  data,
  visitorsToday,
  visitorsThisWeek,
}: VisitorChartProps) {
  return (
    <div
      className="lg:col-span-2 bg-card rounded-2xl p-5"
      style={{ border: "1px solid color-mix(in srgb, var(--ink) 6%, transparent)" }}
    >
      <div className="mb-4">
        <h3 style={{ fontWeight: 700, color: "var(--foreground)", fontSize: "0.95rem" }}>
          Lượt truy cập hệ thống
        </h3>
        <div className="flex gap-4 mt-2">
          <div>
            <p
              style={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--primary)" }}
            >
              {visitorsToday.toLocaleString()}
            </p>
            <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>Hôm nay</p>
          </div>
          <div>
            <p
              style={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--foreground)" }}
            >
              {visitorsThisWeek.toLocaleString()}
            </p>
            <p style={{ fontSize: "0.7rem", color: "var(--muted-foreground)" }}>Tuần này</p>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--muted)" />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) => `${(v / 1000).toFixed(1)}K`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="visitors"
            name="Lượt truy cập"
            stroke="var(--primary)"
            strokeWidth={2.5}
            fill="url(#visitGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
