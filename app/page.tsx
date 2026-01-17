import DashboardClient from "./DashboardClient";
import { pool } from "./lib/db";

type Row = Record<string, any>;
async function query<T extends Row>(sql: string): Promise<T[]> {
  const [rows] = await pool.query(sql);
  return rows as T[];
}

const WEEKDAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default async function Home() {
  const totalRevenueRows = await query<{ total_revenue: number }>(`
    SELECT COALESCE(SUM(revenue), 0) AS total_revenue
    FROM vw_daily_metrics;
  `);
  const totalRevenue = Number(totalRevenueRows[0]?.total_revenue ?? 0);

  const revenueOverTimeRows = await query<{ day: string; revenue: number }>(`
    SELECT day, COALESCE(revenue, 0) AS revenue
    FROM vw_daily_metrics
    ORDER BY day;
  `);
  const revenueOverTime = revenueOverTimeRows.map((r) => ({
    date: String(r.day),
    revenue: Number(r.revenue),
  }));

  const ordersByWeekdayRows = await query<{ weekday: string; orders: number }>(`
    SELECT DAYNAME(order_purchase_timestamp) AS weekday, COUNT(*) AS orders
    FROM olist_orders_dataset
    GROUP BY weekday;
  `);

  const ordersByWeekday = ordersByWeekdayRows
    .map((r) => ({ weekday: String(r.weekday), orders: Number(r.orders) }))
    .sort((a, b) => WEEKDAY_ORDER.indexOf(a.weekday) - WEEKDAY_ORDER.indexOf(b.weekday));

  const reviewScoreDistRows = await query<{ score: number; count: number }>(`
    SELECT review_score AS score, COUNT(*) AS count
    FROM olist_order_reviews_dataset
    GROUP BY review_score
    ORDER BY score;
  `);
  const reviewScoreDist = reviewScoreDistRows.map((r) => ({
    score: String(r.score),
    count: Number(r.count),
  }));

  const paymentTypeDistRows = await query<{ name: string; value: number }>(`
    SELECT payment_type AS name, COUNT(*) AS value
    FROM olist_order_payments_dataset
    GROUP BY payment_type
    ORDER BY value DESC;
  `);
  const paymentTypeDist = paymentTypeDistRows.map((r) => ({
    name: String(r.name),
    value: Number(r.value),
  }));

  const orderStatusDistRows = await query<{ name: string; value: number }>(`
    SELECT order_status AS name, COUNT(DISTINCT order_id) AS value
    FROM vw_orders_fact
    GROUP BY order_status
    ORDER BY value DESC;
  `);
  const orderStatusDist = orderStatusDistRows.map((r) => ({
    name: String(r.name),
    value: Number(r.value),
  }));

  return (
    <DashboardClient
      totalRevenue={totalRevenue}
      revenueOverTime={revenueOverTime}
      ordersByWeekday={ordersByWeekday}
      reviewScoreDist={reviewScoreDist}
      paymentTypeDist={paymentTypeDist}
      orderStatusDist={orderStatusDist}
    />
  );
}

