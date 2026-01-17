"use client";

import {
  Card,
  Metric,
  Text,
  Title,
  AreaChart,
  BarChart,
  DonutChart,
} from "@tremor/react";

type RevenuePoint = { date: string; revenue: number };
type WeekdayPoint = { weekday: string; orders: number };
type ScorePoint = { score: string; count: number };
type Slice = { name: string; value: number };

const money = (n: number) =>
  n.toLocaleString(undefined, { style: "currency", currency: "USD" });

const int = (n: number) => n.toLocaleString();

export default function DashboardClient(props: {
  totalRevenue: number;
  revenueOverTime: RevenuePoint[];
  ordersByWeekday: WeekdayPoint[];
  reviewScoreDist: ScorePoint[];
  paymentTypeDist: Slice[];
  orderStatusDist: Slice[];
}) {
  const {
    totalRevenue,
    revenueOverTime,
    ordersByWeekday,
    reviewScoreDist,
    paymentTypeDist,
    orderStatusDist,
  } = props;

  return (
    <main className="p-6 space-y-6 bg-white text-black min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white border border-zinc-200">
          <Text className="text-zinc-600">Total Revenue</Text>
          <Metric className="text-zinc-900">{money(totalRevenue)}</Metric>
        </Card>

        <Card className="bg-zinc-950/60 border border-zinc-800">
          <Title className="text-zinc-900">Revenue Over Time</Title>
          <AreaChart
            className="h-72 mt-4"
            data={revenueOverTime}
            index="date"
            categories={["revenue"]}
            valueFormatter={money}
            showLegend={false}
            yAxisWidth={90}
            colors={["emerald"]}
          />
        </Card>

        <Card className="bg-white border border-zinc-200">
          <Title className="text-zinc-900">Orders by Weekday</Title>
          <BarChart
            className="h-72 mt-4"
            data={ordersByWeekday}
            index="weekday"
            categories={["orders"]}
            valueFormatter={int}
            showLegend={false}
            yAxisWidth={90}
            colors={["sky"]}
          />
        </Card>

        <Card className="bg-white border border-zinc-200">
          <Title className="text-zinc-900">Review Score Distribution</Title>
          <BarChart
            className="h-72 mt-4"
            data={reviewScoreDist}
            index="score"
            categories={["count"]}
            valueFormatter={int}
            showLegend={false}
            yAxisWidth={90}
            colors={["violet"]}
          />
        </Card>

        <Card className="bg-white border border-zinc-200">
          <Title className="text-zinc-900">Payment Type Distribution</Title>
          <DonutChart
            className="h-72 mt-4"
            data={paymentTypeDist}
            category="value"
            index="name"
            valueFormatter={int}
            colors={["emerald", "amber", "cyan", "violet", "rose", "lime"]}
          />
        </Card>

        <Card className="bg-white border-zinc-200">
          <Title className="text-zinc-900">Order Status Distribution</Title>
          <DonutChart
            className="h-72 mt-4"
            data={orderStatusDist}
            category="value"
            index="name"
            valueFormatter={int}
            colors={["emerald", "amber", "cyan", "violet", "rose", "lime"]}
          />
        </Card>
      </div>
    </main>
  );
}

