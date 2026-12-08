
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Search,
  Download,
  Eye,
  X,
  User,
  ShieldCheck,
  ShoppingBag,
  Store,
  CreditCard,
  Settings,
  MessageSquare,
  AlertTriangle,
  CalendarDays,
  Filter,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  FileText,
  CheckCircle2,
  XCircle,
  RefreshCcw,
  Lock,
} from "lucide-react";

type ActivityCategory =
  | "Authentication"
  | "Users"
  | "Stores"
  | "Products"
  | "Orders"
  | "Payments"
  | "Messages"
  | "Moderation"
  | "Settings"
  | "Administrators";

type ActivityStatus = "Success" | "Failed" | "Warning";

type ActivityLog = {
  id: string;
  actor: string;
  email: string;
  role: string;
  action: string;
  category: ActivityCategory;
  description: string;
  target: string;
  targetType: string;
  ipAddress: string;
  location: string;
  device: string;
  browser: string;
  status: ActivityStatus;
  date: string;
  time: string;
  changes?: {
    field: string;
    oldValue: string;
    newValue: string;
  }[];
};

const initialLogs: ActivityLog[] = [
  {
    id: "LOG-1001",
    actor: "Stephen Arinze",
    email: "stephen@sellora.com",
    role: "Super Admin",
    action: "Admin login",
    category: "Authentication",
    description: "Successfully signed in to the Sellora administration dashboard.",
    target: "Admin Dashboard",
    targetType: "System",
    ipAddress: "197.210.64.12",
    location: "Lagos, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 08, 2026",
    time: "09:14 AM",
  },
  {
    id: "LOG-1002",
    actor: "David Okoro",
    email: "david@sellora.com",
    role: "Moderator",
    action: "Product approved",
    category: "Products",
    description: "Approved a product after completing the moderation review.",
    target: "Wireless Bluetooth Headphones",
    targetType: "Product",
    ipAddress: "102.89.23.45",
    location: "Enugu, Nigeria",
    device: "Desktop",
    browser: "Firefox",
    status: "Success",
    date: "Dec 08, 2026",
    time: "09:08 AM",
    changes: [
      { field: "Status", oldValue: "Pending", newValue: "Approved" },
    ],
  },
  {
    id: "LOG-1003",
    actor: "Mary Johnson",
    email: "mary@sellora.com",
    role: "Support",
    action: "Order updated",
    category: "Orders",
    description: "Updated the order fulfillment status.",
    target: "ORD-2026-0042",
    targetType: "Order",
    ipAddress: "105.112.45.21",
    location: "Abuja, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 08, 2026",
    time: "08:52 AM",
    changes: [
      { field: "Order status", oldValue: "Pending", newValue: "Processing" },
    ],
  },
  {
    id: "LOG-1004",
    actor: "Peter Eze",
    email: "peter@sellora.com",
    role: "Finance",
    action: "Refund initiated",
    category: "Payments",
    description: "Initiated a refund request for a customer order.",
    target: "TXN-2026-0081",
    targetType: "Transaction",
    ipAddress: "197.210.12.33",
    location: "Port Harcourt, Nigeria",
    device: "Desktop",
    browser: "Edge",
    status: "Warning",
    date: "Dec 08, 2026",
    time: "08:30 AM",
  },
  {
    id: "LOG-1005",
    actor: "David Okoro",
    email: "david@sellora.com",
    role: "Moderator",
    action: "Store suspended",
    category: "Stores",
    description: "Suspended a store following a verified policy violation.",
    target: "Grace Fashion House",
    targetType: "Store",
    ipAddress: "102.89.23.45",
    location: "Enugu, Nigeria",
    device: "Desktop",
    browser: "Firefox",
    status: "Success",
    date: "Dec 08, 2026",
    time: "08:12 AM",
    changes: [
      { field: "Store status", oldValue: "Approved", newValue: "Suspended" },
    ],
  },
  {
    id: "LOG-1006",
    actor: "Unknown User",
    email: "unknown@example.com",
    role: "Unauthenticated",
    action: "Failed login",
    category: "Authentication",
    description: "A login attempt failed because the credentials were invalid.",
    target: "Admin Login",
    targetType: "System",
    ipAddress: "41.58.12.90",
    location: "Unknown",
    device: "Mobile",
    browser: "Chrome",
    status: "Failed",
    date: "Dec 08, 2026",
    time: "07:59 AM",
  },
  {
    id: "LOG-1007",
    actor: "Stephen Arinze",
    email: "stephen@sellora.com",
    role: "Super Admin",
    action: "Role permissions updated",
    category: "Administrators",
    description: "Updated the permissions assigned to the Moderator role.",
    target: "Moderator",
    targetType: "Role",
    ipAddress: "197.210.64.12",
    location: "Lagos, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 07, 2026",
    time: "06:45 PM",
    changes: [
      { field: "Products", oldValue: "View only", newValue: "View, approve, reject" },
    ],
  },
  {
    id: "LOG-1008",
    actor: "Mary Johnson",
    email: "mary@sellora.com",
    role: "Support",
    action: "Message reported",
    category: "Messages",
    description: "Flagged a conversation for further moderation review.",
    target: "CONV-0021",
    targetType: "Conversation",
    ipAddress: "105.112.45.21",
    location: "Abuja, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 07, 2026",
    time: "05:20 PM",
  },
  {
    id: "LOG-1009",
    actor: "Stephen Arinze",
    email: "stephen@sellora.com",
    role: "Super Admin",
    action: "Platform settings changed",
    category: "Settings",
    description: "Updated the marketplace commission percentage.",
    target: "Platform Settings",
    targetType: "Settings",
    ipAddress: "197.210.64.12",
    location: "Lagos, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 07, 2026",
    time: "04:10 PM",
    changes: [
      { field: "Commission", oldValue: "5%", newValue: "7%" },
    ],
  },
  {
    id: "LOG-1010",
    actor: "Peter Eze",
    email: "peter@sellora.com",
    role: "Finance",
    action: "Payout reviewed",
    category: "Payments",
    description: "Reviewed a seller payout request.",
    target: "PAY-2026-0024",
    targetType: "Payout",
    ipAddress: "197.210.12.33",
    location: "Port Harcourt, Nigeria",
    device: "Desktop",
    browser: "Edge",
    status: "Success",
    date: "Dec 07, 2026",
    time: "03:40 PM",
  },
  {
    id: "LOG-1011",
    actor: "David Okoro",
    email: "david@sellora.com",
    role: "Moderator",
    action: "Review hidden",
    category: "Moderation",
    description: "Hid a review pending further investigation.",
    target: "REV-0091",
    targetType: "Review",
    ipAddress: "102.89.23.45",
    location: "Enugu, Nigeria",
    device: "Desktop",
    browser: "Firefox",
    status: "Success",
    date: "Dec 07, 2026",
    time: "02:18 PM",
    changes: [
      { field: "Review status", oldValue: "Published", newValue: "Hidden" },
    ],
  },
  {
    id: "LOG-1012",
    actor: "Stephen Arinze",
    email: "stephen@sellora.com",
    role: "Super Admin",
    action: "Administrator suspended",
    category: "Administrators",
    description: "Suspended an administrator account.",
    target: "admin@sellora.com",
    targetType: "Administrator",
    ipAddress: "197.210.64.12",
    location: "Lagos, Nigeria",
    device: "Desktop",
    browser: "Chrome",
    status: "Success",
    date: "Dec 06, 2026",
    time: "11:35 AM",
    changes: [
      { field: "Account status", oldValue: "Active", newValue: "Suspended" },
    ],
  },
];

const categories: ActivityCategory[] = [
  "Authentication",
  "Users",
  "Stores",
  "Products",
  "Orders",
  "Payments",
  "Messages",
  "Moderation",
  "Settings",
  "Administrators",
];

const statusStyles: Record<ActivityStatus, string> = {
  Success: "bg-green-50 text-green-700",
  Failed: "bg-red-50 text-red-700",
  Warning: "bg-amber-50 text-amber-700",
};

const categoryStyles: Record<ActivityCategory, string> = {
  Authentication: "bg-purple-50 text-purple-700",
  Users: "bg-blue-50 text-blue-700",
  Stores: "bg-orange-50 text-orange-700",
  Products: "bg-indigo-50 text-indigo-700",
  Orders: "bg-cyan-50 text-cyan-700",
  Payments: "bg-green-50 text-green-700",
  Messages: "bg-pink-50 text-pink-700",
  Moderation: "bg-red-50 text-red-700",
  Settings: "bg-gray-100 text-gray-700",
  Administrators: "bg-violet-50 text-violet-700",
};

const categoryIcons: Record<ActivityCategory, typeof Activity> = {
  Authentication: Lock,
  Users: User,
  Stores: Store,
  Products: ShoppingBag,
  Orders: FileText,
  Payments: CreditCard,
  Messages: MessageSquare,
  Moderation: ShieldCheck,
  Settings,
  Administrators: ShieldCheck,
};

const PAGE_SIZE = 8;

export default function ActivityLogsPage() {
  const [logs] = useState<ActivityLog[]>(initialLogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filteredLogs = useMemo(() => {
    const query = search.toLowerCase();

    return logs.filter((log) => {
      const matchesSearch =
        log.actor.toLowerCase().includes(query) ||
        log.email.toLowerCase().includes(query) ||
        log.action.toLowerCase().includes(query) ||
        log.target.toLowerCase().includes(query) ||
        log.id.toLowerCase().includes(query) ||
        log.ipAddress.includes(query);

      const matchesCategory =
        categoryFilter === "All" || log.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || log.status === statusFilter;

      const matchesRole =
        roleFilter === "All" || log.role === roleFilter;

      const matchesDate =
        dateFilter === "All" ||
        (dateFilter === "Today" && log.date === "Dec 08, 2026") ||
        (dateFilter === "Yesterday" && log.date === "Dec 07, 2026");

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesRole &&
        matchesDate
      );
    });
  }, [logs, search, categoryFilter, statusFilter, roleFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const successCount = logs.filter((log) => log.status === "Success").length;
  const failedCount = logs.filter((log) => log.status === "Failed").length;
  const warningCount = logs.filter((log) => log.status === "Warning").length;

  function exportCSV() {
    const headers = [
      "Log ID",
      "Actor",
      "Email",
      "Role",
      "Action",
      "Category",
      "Description",
      "Target",
      "Target Type",
      "IP Address",
      "Location",
      "Device",
      "Browser",
      "Status",
      "Date",
      "Time",
    ];

    const rows = filteredLogs.map((log) => [
      log.id,
      log.actor,
      log.email,
      log.role,
      log.action,
      log.category,
      log.description,
      log.target,
      log.targetType,
      log.ipAddress,
      log.location,
      log.device,
      log.browser,
      log.status,
      log.date,
      log.time,
    ]);

    const csv = [headers, ...rows]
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
    link.download = "sellora-activity-logs.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function resetFilters() {
    setSearch("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setRoleFilter("All");
    setDateFilter("All");
    setPage(1);
  }

  function hasActiveFilters() {
    return (
      search !== "" ||
      categoryFilter !== "All" ||
      statusFilter !== "All" ||
      roleFilter !== "All" ||
      dateFilter !== "All"
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Activity Logs</h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor administrator activity and important platform events.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* Security notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck size={20} className="mt-0.5 shrink-0 text-blue-600" />
        <div>
          <p className="text-sm font-semibold text-blue-900">
            Audit trail
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-800">
            Activity logs should be retained as an audit record. Administrators
            should not be able to edit or delete historical audit entries.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total activities"
          value={logs.length}
          icon={Activity}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Successful"
          value={successCount}
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          title="Failed"
          value={failedCount}
          icon={XCircle}
          color="bg-red-50 text-red-600"
        />
        <StatCard
          title="Warnings"
          value={warningCount}
          icon={AlertTriangle}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search actor, action, target, IP or log ID..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <button
            onClick={() => setShowFilters((current) => !current)}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold ${
              showFilters
                ? "border-blue-200 bg-blue-50 text-blue-700"
                : "border-gray-200 text-gray-700"
            }`}
          >
            <Filter size={16} />
            Filters
          </button>

          {hasActiveFilters() && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <RefreshCcw size={15} />
              Reset
            </button>
          )}
        </div>

        {showFilters && (
          <div className="grid gap-4 border-t border-gray-100 bg-gray-50 p-4 sm:grid-cols-2 xl:grid-cols-4">
            <FilterField label="Category">
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="filter-input"
              >
                <option value="All">All categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </FilterField>

            <FilterField label="Status">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                className="filter-input"
              >
                <option value="All">All statuses</option>
                <option value="Success">Success</option>
                <option value="Failed">Failed</option>
                <option value="Warning">Warning</option>
              </select>
            </FilterField>

            <FilterField label="Administrator role">
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setPage(1);
                }}
                className="filter-input"
              >
                <option value="All">All roles</option>
                <option value="Super Admin">Super Admin</option>
                <option value="Administrator">Administrator</option>
                <option value="Support">Support</option>
                <option value="Moderator">Moderator</option>
                <option value="Finance">Finance</option>
                <option value="Unauthenticated">Unauthenticated</option>
              </select>
            </FilterField>

            <FilterField label="Date">
              <select
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setPage(1);
                }}
                className="filter-input"
              >
                <option value="All">All dates</option>
                <option value="Today">Today</option>
                <option value="Yesterday">Yesterday</option>
              </select>
            </FilterField>
          </div>
        )}
      </div>

      {/* Activity table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">Activity history</h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredLogs.length} matching records
            </p>
          </div>
          <span className="text-xs text-gray-400">
            Latest activities first
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Activity</th>
                <th className="px-5 py-4 font-semibold">Administrator</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">IP Address</th>
                <th className="px-5 py-4 font-semibold">Date & Time</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedLogs.map((log) => {
                const Icon = categoryIcons[log.category];

                return (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 rounded-lg p-2 ${categoryStyles[log.category]}`}
                        >
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {log.action}
                          </p>
                          <p className="mt-1 max-w-sm text-xs text-gray-500">
                            {log.target}
                          </p>
                          <p className="mt-1 text-[11px] text-gray-400">
                            {log.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {log.actor}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {log.role}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${categoryStyles[log.category]}`}
                      >
                        {log.category}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-mono text-xs text-gray-700">
                        {log.ipAddress}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {log.location}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700">{log.date}</p>
                      <p className="mt-1 text-xs text-gray-400">{log.time}</p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[log.status]}`}
                      >
                        {log.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={14} />
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}

              {paginatedLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Activity
                      size={32}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 font-semibold text-gray-900">
                      No activity found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try adjusting your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500">
            Showing{" "}
            {filteredLogs.length === 0
              ? 0
              : (currentPage - 1) * PAGE_SIZE + 1}{" "}
            to {Math.min(currentPage * PAGE_SIZE, filteredLogs.length)} of{" "}
            {filteredLogs.length} records
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="px-2 text-xs font-semibold text-gray-700">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setPage((current) => Math.min(totalPages, current + 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Activity details modal */}
      {selectedLog && (
        <Modal onClose={() => setSelectedLog(null)}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Activity details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {selectedLog.id}
              </p>
            </div>
            <button
              onClick={() => setSelectedLog(null)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div className="flex items-start gap-3">
              <div
                className={`rounded-xl p-3 ${categoryStyles[selectedLog.category]}`}
              >
                {(() => {
                  const Icon = categoryIcons[selectedLog.category];
                  return <Icon size={22} />;
                })()}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-gray-900">
                  {selectedLog.action}
                </h3>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  {selectedLog.description}
                </p>
                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[selectedLog.status]}`}
                >
                  {selectedLog.status}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <h4 className="mb-3 text-sm font-semibold text-gray-900">
                Administrator
              </h4>
              <div className="space-y-3">
                <InfoRow label="Name" value={selectedLog.actor} />
                <InfoRow label="Email" value={selectedLog.email} />
                <InfoRow label="Role" value={selectedLog.role} />
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <h4 className="mb-3 text-sm font-semibold text-gray-900">
                Activity information
              </h4>
              <div className="space-y-3">
                <InfoRow label="Category" value={selectedLog.category} />
                <InfoRow label="Action" value={selectedLog.action} />
                <InfoRow label="Target" value={selectedLog.target} />
                <InfoRow label="Target type" value={selectedLog.targetType} />
                <InfoRow label="Date" value={selectedLog.date} />
                <InfoRow label="Time" value={selectedLog.time} />
              </div>
            </div>

            {selectedLog.changes && selectedLog.changes.length > 0 && (
              <div className="rounded-xl border border-gray-200 p-4">
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  Changes made
                </h4>

                <div className="space-y-3">
                  {selectedLog.changes.map((change, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-gray-50 p-3"
                    >
                      <p className="text-xs font-semibold text-gray-700">
                        {change.field}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded bg-red-50 px-2 py-1 text-red-700">
                          {change.oldValue}
                        </span>
                        <span className="text-gray-400">→</span>
                        <span className="rounded bg-green-50 px-2 py-1 text-green-700">
                          {change.newValue}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-gray-200 p-4">
              <h4 className="mb-3 text-sm font-semibold text-gray-900">
                Request information
              </h4>
              <div className="space-y-3">
                <InfoRow label="IP address" value={selectedLog.ipAddress} />
                <InfoRow label="Location" value={selectedLog.location} />
                <InfoRow label="Device" value={selectedLog.device} />
                <InfoRow label="Browser" value={selectedLog.browser} />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 px-5 py-4">
            <button
              onClick={() => setSelectedLog(null)}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: typeof Activity;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value.toLocaleString("en-NG")}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-1 text-sm sm:flex-row">
      <span className="text-gray-500">{label}</span>
      <span className="break-all font-medium text-gray-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}
