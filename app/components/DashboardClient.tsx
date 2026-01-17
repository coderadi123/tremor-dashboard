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

function money(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD" });
}

function int(n: number) {
  return n.toLocaleString();
}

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
    <main className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Text>Total Revenue</Text>
          <Metric>{money(totalRevenue)}</Metric>
        </Card>

        <Card>
          <Title>Revenue Over Time</Title>
          <AreaChart
            className="h-72 mt-4"
            data={revenueOverTime}
            index="date"
            categories={["revenue"]}
            valueFormatter={money}
            showLegend={false}
            yAxisWidth={80}
          />
        </Card>

        <Card>
          <Title>Orders by Weekday</Title>
          <BarChart
            className="h-72 mt-4"
            data={ordersByWeekday}
            index="weekday"
            categories={["orders"]}
            valueFormatter={int}
            yAxisWidth={80}
            showLegend={false}
          />
        </Card>

        <Card>
          <Title>Review Score Distribution</Title>
          <BarChart
            className="h-72 mt-4"
            data={reviewScoreDist}
            index="score"
            categories={["count"]}
            valueFormatter={int}
            yAxisWidth={80}
            showLegend={false}
          />
        </Card>

        <Card>
          <Title>Payment Type Distribution</Title>
          <DonutChart
            className="h-72 mt-4"
            data={paymentTypeDist}
            category="value"
            index="name"
            valueFormatter={int}
          />
        </Card>

        <Card>
          <Title>Order Status Distribution</Title>
          <DonutChart
            className="h-72 mt-4"
            data={orderStatusDist}
            category="value"
            index="name"
            valueFormatter={int}
          />
        </Card>
      </div>
    </main>
  );
}

