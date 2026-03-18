"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/shared/Skeleton";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";
import type { AnalyticsRange } from "@/lib/types";
import { useAppStore } from "@/store/app-store";

const ranges: AnalyticsRange[] = ["7d", "30d", "90d"];

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    color?: string;
    dataKey?: string | number;
    name?: string;
    value?: number | string;
  }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-[var(--color-ink)]">{label}</p>
      <div className="mt-1 space-y-1 text-[var(--color-muted)]">
        {payload.map((entry) => (
          <p key={entry.dataKey}>
            <span className="font-semibold" style={{ color: entry.color }}>
              {entry.name}
            </span>
            {": "}
            {entry.value}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function AnalyticsModule() {
  const range = useAppStore((state) => state.analyticsRange);
  const setRange = useAppStore((state) => state.setAnalyticsRange);
  const { data, isLoading, error } = useAnalyticsData(range);

  const trendSeries = data?.trend ?? [];

  const patientGrowthSeries = useMemo(() => {
    if (!data) {
      return [];
    }

    const baseline = Math.max(Math.floor(data.totals.activePatients * 0.65), 24);

    return data.trend.reduce<Array<{ label: string; patients: number; newPatients: number }>>(
      (accumulator, point, index) => {
        const previous =
          index === 0
            ? baseline
            : accumulator[index - 1]?.patients ?? baseline;
        const newPatients = Math.max(
          Math.round(point.followUps * 0.28 + point.appointments * 0.18),
          3,
        );

        accumulator.push({
          label: point.label,
          patients: previous + newPatients,
          newPatients,
        });

        return accumulator;
      },
      [],
    );
  }, [data]);

  const conditionSeries = data?.conditionDistribution ?? [];

  return (
    <section className="space-y-4">
      <Card className="rounded-3xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Analytics Workspace
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[var(--color-ink)]">
              Population and workflow performance
            </h2>
          </div>

          <div className="flex gap-2">
            {ranges.map((preset) => (
              <Button
                className="h-9 rounded-lg px-3"
                key={preset}
                onClick={() => setRange(preset)}
                variant={preset === range ? "primary" : "ghost"}
              >
                {preset}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {isLoading ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index}>
                <Skeleton className="h-3 w-24" />
                <Skeleton className="mt-3 h-8 w-20" />
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
            <Card className="space-y-3">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-72" />
              <Skeleton className="h-72 w-full rounded-xl" />
            </Card>
            <Card className="space-y-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-60" />
              <Skeleton className="h-72 w-full rounded-xl" />
            </Card>
          </div>
        </>
      ) : null}

      {error ? (
        <Card>
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        </Card>
      ) : null}

      {data ? (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Card>
              <p className="metric-label">Active Patients</p>
              <p className="metric-value">{data.totals.activePatients}</p>
            </Card>
            <Card>
              <p className="metric-label">High-Risk Population</p>
              <p className="metric-value text-[var(--color-danger)]">
                {data.totals.highRiskPatients}
              </p>
            </Card>
            <Card>
              <p className="metric-label">Adherence</p>
              <p className="metric-value">{data.totals.avgAdherence}%</p>
            </Card>
            <Card>
              <p className="metric-label">Scheduled Follow-ups</p>
              <p className="metric-value">{data.totals.scheduledFollowUps}</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.45fr_1fr]">
            <Card>
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">
                Appointment Trends
              </h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Compare completed appointments and follow-ups over the selected range.
              </p>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer>
                  <LineChart data={trendSeries} margin={{ top: 8, right: 8, left: -20, bottom: 8 }}>
                    <CartesianGrid stroke="rgba(7,52,60,0.12)" strokeDasharray="3 3" />
                    <XAxis
                      axisLine={false}
                      dataKey="label"
                      tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                      tickLine={false}
                    />
                    <YAxis
                      axisLine={false}
                      tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                      tickLine={false}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend />
                    <Line
                      dataKey="appointments"
                      dot={{ r: 2 }}
                      name="Appointments"
                      stroke="var(--color-brand)"
                      strokeWidth={3}
                      type="monotone"
                    />
                    <Line
                      dataKey="followUps"
                      dot={{ r: 2 }}
                      name="Follow-ups"
                      stroke="var(--color-accent)"
                      strokeWidth={3}
                      type="monotone"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card>
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">Patient Growth</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Estimated cohort expansion alongside new patient intake.
              </p>
              <div className="mt-4 h-72 w-full">
                <ResponsiveContainer>
                  <AreaChart data={patientGrowthSeries} margin={{ top: 8, right: 8, left: -20, bottom: 8 }}>
                    <defs>
                      <linearGradient id="patientGrowthFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-brand)" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="var(--color-brand)" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(7,52,60,0.12)" strokeDasharray="3 3" />
                    <XAxis
                      axisLine={false}
                      dataKey="label"
                      tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                      tickLine={false}
                    />
                    <YAxis
                      axisLine={false}
                      tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                      tickLine={false}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend />
                    <Area
                      dataKey="patients"
                      fill="url(#patientGrowthFill)"
                      name="Total Patients"
                      stroke="var(--color-brand)"
                      strokeWidth={2.5}
                      type="monotone"
                    />
                    <Bar
                      barSize={16}
                      dataKey="newPatients"
                      fill="var(--color-accent)"
                      name="New Patients"
                      radius={[8, 8, 0, 0]}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          <Card>
            <h3 className="text-lg font-semibold text-[var(--color-ink)]">Condition Distribution</h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Proportional representation by major chronic-care categories.
            </p>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer>
                <BarChart
                  data={conditionSeries}
                  layout="vertical"
                  margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                >
                  <CartesianGrid stroke="rgba(7,52,60,0.12)" strokeDasharray="3 3" />
                  <XAxis
                    axisLine={false}
                    domain={[0, 100]}
                    tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                    tickFormatter={(value: number) => `${value}%`}
                    tickLine={false}
                    type="number"
                  />
                  <YAxis
                    axisLine={false}
                    dataKey="label"
                    tick={{ fill: "var(--color-muted)", fontSize: 12 }}
                    tickLine={false}
                    type="category"
                    width={92}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar
                    dataKey="value"
                    fill="var(--color-brand)"
                    name="Distribution"
                    radius={[0, 8, 8, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </>
      ) : null}
    </section>
  );
}

