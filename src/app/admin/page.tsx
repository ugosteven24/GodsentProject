
import Link from "next/link";

import {
  Users,
  Store,
  Package,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  MoreHorizontal,
  Clock,
  CheckCircle2,
  AlertCircle,
  LucideIcon,
} from "lucide-react";

interface Stat {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  color: string;
}

interface Activity {
  name: string;
  action: string;
  time: string;
  icon: LucideIcon;
  color: string;
}

interface Registration {
  name: string;
  email: string;
  role: "Buyer" | "Seller";
  date: string;
  status: "Active" | "Pending";
}

const stats: Stat[] = [
  {
    title: "Total Users",
    value: "12,450",
    change: "+12.5%",
    positive: true,
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Total Sellers",
    value: "2,840",
    change: "+8.2%",
    positive: true,
    icon: Store,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Total Products",
    value: "18,620",
    change: "+15.3%",
    positive: true,
    icon: Package,
    color: "bg-orange-50 text-orange-600",
  },
  {
    title: "Total Orders",
    value: "4,280",
    change: "-2.4%",
    positive: false,
    icon: ShoppingBag,
    color: "bg-green-50 text-green-600",
  },
];

const activities: Activity[] = [
  {
    name: "John Okafor",
    action: "registered a new account",
    time: "5 minutes ago",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
  },
  {
    name: "Fashion Hub",
    action: "created a new store",
    time: "20 minutes ago",
    icon: Store,
    color: "bg-purple-50 text-purple-600",
  },
  {
    name: "Mary Johnson",
    action: "reported a product",
    time: "45 minutes ago",
    icon: AlertCircle,
    color: "bg-red-50 text-red-600",
  },
  {
    name: "Tech World",
    action: "published 5 new products",
    time: "1 hour ago",
    icon: Package,
    color: "bg-orange-50 text-orange-600",
  },
];

const registrations: Registration[] = [
  {
    name: "John Okafor",
    email: "john@example.com",
    role: "Buyer",
    date: "Dec 08, 2026",
    status: "Active",
  },
  {
    name: "Fashion Hub",
    email: "fashion@example.com",
    role: "Seller",
    date: "Dec 07, 2026",
    status: "Pending",
  },
  {
    name: "Mary Johnson",
    email: "mary@example.com",
    role: "Buyer",
    date: "Dec 07, 2026",
    status: "Active",
  },
  {
    name: "Tech World",
    email: "tech@example.com",
    role: "Seller",
    date: "Dec 06, 2026",
    status: "Active",
  },
];

interface ProgressItem {
  label: string;
  percentage: number;
  color: string;
}

const progressItems: ProgressItem[] = [
  {
    label: "Active Users",
    percentage: 85,
    color: "bg-blue-600",
  },
  {
    label: "Active Stores",
    percentage: 72,
    color: "bg-purple-500",
  },
  {
    label: "Approved Products",
    percentage: 90,
    color: "bg-green-500",
  },
];

const orderSummary = [
  {
    label: "Completed",
    value: "3,120",
    icon: CheckCircle2,
    color: "text-green-500",
  },
  {
    label: "Pending",
    value: "860",
    icon: Clock,
    color: "text-orange-500",
  },
  {
    label: "Cancelled",
    value: "300",
    icon: AlertCircle,
    color: "text-red-500",
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's what's happening on Sellora.
          </p>
        </div>

        <button
          type="button"
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Download Report
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>

                <button
                  type="button"
                  aria-label={`More options for ${stat.title}`}
                  className="text-gray-400 hover:text-gray-700"
                >
                  <MoreHorizontal size={22} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-gray-500">
                {stat.title}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold text-gray-900">
                  {stat.value}
                </h2>

                <span
                  className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                    stat.positive
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {stat.positive ? (
                    <TrendingUp size={13} />
                  ) : (
                    <TrendingDown size={13} />
                  )}

                  {stat.change}
                </span>
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Compared to last month
              </p>
            </div>
          );
        })}
      </div>

      {/* Overview */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

        {/* Pending approvals */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-800">
              Pending Approvals
            </h3>

            <Clock size={20} className="text-orange-500" />
          </div>

          <div className="mt-5 space-y-4">
            {[
              { label: "New Stores", value: "18" },
              { label: "Reported Products", value: "12" },
              { label: "Reported Accounts", value: "5" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between"
              >
                <span className="text-sm text-gray-500">
                  {item.label}
                </span>

                <span className="font-bold text-gray-800">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/admin/moderation"
            className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-semibold text-blue-600"
          >
            Review pending items
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Platform summary */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold text-gray-800">
            Platform Summary
          </h3>

          <div className="mt-6 space-y-6">
            {progressItems.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-500">
                    {item.label}
                  </span>

                  <span className="font-semibold text-gray-800">
                    {item.percentage}%
                  </span>
                </div>

                <div className="h-2 rounded-full bg-gray-100">
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{
                      width: `${item.percentage}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order summary */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5">
          <h3 className="font-semibold text-gray-800">
            Order Summary
          </h3>

          <div className="mt-6 space-y-6">
            {orderSummary.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={21} className={item.color} />

                    <span className="text-sm text-gray-500">
                      {item.label}
                    </span>
                  </div>

                  <span className="font-bold text-gray-800">
                    {item.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Recent activity and registrations */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* Recent activity */}
        <div className="rounded-2xl border border-gray-200 bg-white">

          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h3 className="font-semibold text-gray-900">
                Recent Activity
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Latest activities on your platform
              </p>
            </div>

            <Link
              href="/admin/activity-logs"
              className="text-sm font-semibold text-blue-600"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-gray-100 px-5">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div
                  key={`${activity.name}-${activity.time}`}
                  className="flex items-center gap-3 py-4"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activity.color}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-semibold text-gray-900">
                        {activity.name}
                      </span>{" "}
                      {activity.action}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent registrations */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h3 className="font-semibold text-gray-900">
                Recent Registrations
              </h3>

              <p className="mt-1 text-xs text-gray-400">
                Recently registered users
              </p>
            </div>

            <Link
              href="/admin/users"
              className="text-sm font-semibold text-blue-600"
            >
              View all
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-medium">
                    User
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Role
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {registrations.map((user) => (
                  <tr key={user.email}>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {user.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        {user.email}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {user.role}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          user.status === "Active"
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
