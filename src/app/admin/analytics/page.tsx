
"use client";

import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Store,
  ShoppingBag,
  Wallet,
  Package,
  Eye,
  Download,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCcw,
  UserPlus,
  CreditCard,
  Activity,
  Target,
  ChevronDown,
} from "lucide-react";

type Range = "7 days" | "30 days" | "90 days" | "12 months";

const currency = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

const overviewData: Record<
  Range,
  {
    revenue: number;
    orders: number;
    users: number;
    sellers: number;
    products: number;
    conversion: number;
    revenueChange: number;
    orderChange: number;
    userChange: number;
    sellerChange: number;
  }
> = {
  "7 days": {
    revenue: 2850000,
    orders: 186,
    users: 324,
    sellers: 18,
    products: 142,
    conversion: 3.8,
    revenueChange: 12.5,
    orderChange: 8.2,
    userChange: 15.4,
    sellerChange: 6.7,
  },
  "30 days": {
    revenue: 12450000,
    orders: 842,
    users: 1250,
    sellers: 76,
    products: 584,
    conversion: 4.2,
    revenueChange: 18.6,
    orderChange: 14.3,
    userChange: 21.8,
    sellerChange: 11.2,
  },
  "90 days": {
    revenue: 34800000,
    orders: 2410,
    users: 3450,
    sellers: 198,
    products: 1530,
    conversion: 4.5,
    revenueChange: 24.8,
    orderChange: 19.7,
    userChange: 28.5,
    sellerChange: 16.4,
  },
  "12 months": {
    revenue: 148500000,
    orders: 10420,
    users: 14800,
    sellers: 780,
    products: 6250,
    conversion: 4.9,
    revenueChange: 35.2,
    orderChange: 29.4,
    userChange: 42.1,
    sellerChange: 23.8,
  },
};

const monthlyRevenue = [
  { month: "Jan", revenue: 4200000, orders: 280 },
  { month: "Feb", revenue: 5100000, orders: 340 },
  { month: "Mar", revenue: 4800000, orders: 310 },
  { month: "Apr", revenue: 6300000, orders: 420 },
  { month: "May", revenue: 7200000, orders: 485 },
  { month: "Jun", revenue: 6800000, orders: 450 },
  { month: "Jul", revenue: 8500000, orders: 570 },
  { month: "Aug", revenue: 9200000, orders: 610 },
  { month: "Sep", revenue: 10400000, orders: 700 },
  { month: "Oct", revenue: 11800000, orders: 790 },
  { month: "Nov", revenue: 13200000, orders: 880 },
  { month: "Dec", revenue: 14800000, orders: 980 },
];

const weeklyRevenue = [
  { month: "Mon", revenue: 320000, orders: 22 },
  { month: "Tue", revenue: 410000, orders: 29 },
  { month: "Wed", revenue: 380000, orders: 26 },
  { month: "Thu", revenue: 520000, orders: 35 },
  { month: "Fri", revenue: 460000, orders: 31 },
  { month: "Sat", revenue: 580000, orders: 39 },
  { month: "Sun", revenue: 180000, orders: 12 },
];

const thirtyDayRevenue = [
  { month: "Week 1", revenue: 2100000, orders: 145 },
  { month: "Week 2", revenue: 2800000, orders: 190 },
  { month: "Week 3", revenue: 3200000, orders: 220 },
  { month: "Week 4", revenue: 4350000, orders: 287 },
];

const ninetyDayRevenue = [
  { month: "Oct", revenue: 9800000, orders: 680 },
  { month: "Nov", revenue: 11200000, orders: 780 },
  { month: "Dec", revenue: 13800000, orders: 950 },
];

const orderStatusData = [
  { name: "Completed", value: 620, color: "#16a34a" },
  { name: "Pending", value: 105, color: "#f59e0b" },
  { name: "Processing", value: 75, color: "#3b82f6" },
  { name: "Cancelled", value: 42, color: "#ef4444" },
];

const categoryData = [
  { name: "Fashion", sales: 4200000 },
  { name: "Electronics", sales: 3100000 },
  { name: "Beauty", sales: 2200000 },
  { name: "Home", sales: 1650000 },
  { name: "Footwear", sales: 1300000 },
];

const topStores = [
  {
    name: "DP Electronics",
    owner: "Peter James",
    orders: 184,
    revenue: 2850000,
    products: 45,
    status: "Active",
  },
  {
    name: "Grace Fashion House",
    owner: "Grace Nwosu",
    orders: 156,
    revenue: 2140000,
    products: 82,
    status: "Active",
  },
  {
    name: "Mary Collections",
    owner: "Mary Okoro",
    orders: 132,
    revenue: 1860000,
    products: 64,
    status: "Active",
  },
  {
    name: "Esther Home Essentials",
    owner: "Esther Nnamdi",
    orders: 98,
    revenue: 1420000,
    products: 53,
    status: "Active",
  },
  {
    name: "Chika Footwear",
    owner: "Chika Obi",
    orders: 86,
    revenue: 980000,
    products: 38,
    status: "Active",
  },
];

const recentActivity = [
  {
    title: "New seller registered",
    detail: "Uche Gadgets joined Sellora",
    time: "10 minutes ago",
    icon: Store,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "New order received",
    detail: "Order #ORD-3092 · ₦85,000",
    time: "25 minutes ago",
    icon: ShoppingBag,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "New buyer registered",
    detail: "Daniel Okafor created an account",
    time: "1 hour ago",
    icon: UserPlus,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Payment completed",
    detail: "Transaction #TXN-1008 · ₦85,000",
    time: "2 hours ago",
    icon: CreditCard,
    color: "bg-amber-50 text-amber-600",
  },
];

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("30 days");

  const stats = overviewData[range];

  const revenueData = useMemo(() => {
    switch (range) {
      case "7 days":
        return weeklyRevenue;
      case "30 days":
        return thirtyDayRevenue;
      case "90 days":
        return ninetyDayRevenue;
      default:
        return monthlyRevenue;
    }
  }, [range]);

  function exportAnalytics() {
    const rows = [
      ["Metric", "Value"],
      ["Date range", range],
      ["Revenue", stats.revenue],
      ["Orders", stats.orders],
      ["New users", stats.users],
      ["New sellers", stats.sellers],
      ["Products", stats.products],
      ["Conversion rate", `${stats.conversion}%`],
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `sellora-analytics-${range.replace(" ", "-")}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Analytics & Reports
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor marketplace performance and business growth.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <CalendarDays
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={range}
              onChange={(e) => setRange(e.target.value as Range)}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-9 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 sm:w-40"
            >
              <option value="7 days">Last 7 days</option>
              <option value="30 days">Last 30 days</option>
              <option value="90 days">Last 90 days</option>
              <option value="12 months">Last 12 months</option>
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          <button
            onClick={exportAnalytics}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Download size={17} />
            Export report
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Gross Merchandise Value"
          value={currency(stats.revenue)}
          change={stats.revenueChange}
          subtitle="Total value of successful orders"
          icon={Wallet}
          iconClass="bg-blue-50 text-blue-600"
        />

        <MetricCard
          title="Total Orders"
          value={stats.orders.toLocaleString("en-NG")}
          change={stats.orderChange}
          subtitle="Orders placed in selected period"
          icon={ShoppingBag}
          iconClass="bg-green-50 text-green-600"
        />

        <MetricCard
          title="New Users"
          value={stats.users.toLocaleString("en-NG")}
          change={stats.userChange}
          subtitle="New buyer registrations"
          icon={Users}
          iconClass="bg-purple-50 text-purple-600"
        />

        <MetricCard
          title="New Sellers"
          value={stats.sellers.toLocaleString("en-NG")}
          change={stats.sellerChange}
          subtitle="New seller registrations"
          icon={Store}
          iconClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Additional metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SmallMetric
          title="Products Listed"
          value={stats.products.toLocaleString("en-NG")}
          icon={Package}
        />
        <SmallMetric
          title="Conversion Rate"
          value={`${stats.conversion}%`}
          icon={Target}
        />
        <SmallMetric
          title="Average Order Value"
          value={currency(
            stats.orders > 0 ? stats.revenue / stats.orders : 0
          )}
          icon={CreditCard}
        />
      </div>

      {/* Revenue chart */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">
              Revenue & Order Trends
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Sales performance over the selected period
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
              Revenue
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              Orders
            </span>
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={revenueData}
              margin={{ top: 10, right: 10, left: 5, bottom: 0 }}
            >
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#2563eb"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="100%"
                    stopColor="#2563eb"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e5e7eb"
              />

              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 12, fill: "#9ca3af" }}
                dy={10}
              />

              <YAxis
                tickFormatter={(value) =>
                  `₦${(value / 1000000).toFixed(1)}m`
                }
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 11, fill: "#9ca3af" }}
              />

              <Tooltip
                formatter={(value, name) => [
                  name === "revenue"
                    ? currency(Number(value))
                    : Number(value),
                  name === "revenue" ? "Revenue" : "Orders",
                ]}
                contentStyle={{
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  fontSize: 12,
                }}
              />

              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#2563eb"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Order status and categories */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Order status */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              Order Status Distribution
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Breakdown of orders by current status
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {orderStatusData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              {orderStatusData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-gray-600">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div>
            <h2 className="font-bold text-gray-900">
              Top Categories
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Sales performance by product category
            </p>
          </div>

          <div className="mt-6 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryData}
                layout="vertical"
                margin={{ top: 0, right: 15, left: 10, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e5e7eb"
                />

                <XAxis
                  type="number"
                  tickFormatter={(value) =>
                    `₦${(value / 1000000).toFixed(1)}m`
                  }
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                />

                <YAxis
                  type="category"
                  dataKey="name"
                  width={85}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#6b7280" }}
                />

                <Tooltip
                  formatter={(value) => currency(Number(value))}
                />

                <Bar
                  dataKey="sales"
                  fill="#2563eb"
                  radius={[0, 5, 5, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top stores */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">
              Top Performing Stores
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Stores ranked by sample sales volume
            </p>
          </div>
          <span className="text-xs text-gray-400">
            Sample data
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Store</th>
                <th className="px-5 py-4 font-semibold">Owner</th>
                <th className="px-5 py-4 font-semibold">Orders</th>
                <th className="px-5 py-4 font-semibold">Products</th>
                <th className="px-5 py-4 font-semibold">Sales</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {topStores.map((store, index) => (
                <tr key={store.name} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                        {index + 1}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">
                        {store.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {store.owner}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {store.orders}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {store.products}
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-gray-900">
                    {currency(store.revenue)}
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      {store.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent activity */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">
              Recent Marketplace Activity
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest platform events
            </p>
          </div>
          <Activity size={20} className="text-gray-400" />
        </div>

        <div className="mt-5 divide-y divide-gray-100">
          {recentActivity.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className={`rounded-xl p-3 ${activity.color}`}>
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {activity.title}
                  </p>
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {activity.detail}
                  </p>
                </div>

                <span className="shrink-0 text-xs text-gray-400">
                  {activity.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
  change,
  subtitle,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  change: number;
  subtitle: string;
  icon: typeof Wallet;
  iconClass: string;
}) {
  const positive = change >= 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
            positive
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {positive ? (
            <ArrowUpRight size={13} />
          ) : (
            <ArrowDownRight size={13} />
          )}
          {Math.abs(change)}%
        </span>
        <span className="text-xs text-gray-400">
          vs previous period
        </span>
      </div>

      <p className="mt-3 text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}

function SmallMetric({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string;
  icon: typeof Package;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4">
      <div className="rounded-lg bg-gray-100 p-3 text-gray-600">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{title}</p>
        <p className="mt-1 text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}
