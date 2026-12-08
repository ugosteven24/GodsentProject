
"use client";

import { useMemo, useState } from "react";
import {
  Bell,
  Search,
  Filter,
  Plus,
  Send,
  Eye,
  Trash2,
  X,
  Users,
  User,
  Store,
  ShoppingBag,
  CreditCard,
  ShieldAlert,
  Megaphone,
  CheckCircle2,
  Clock3,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Mail,
  Download,
  Smartphone,
  MessageSquare,
  MoreHorizontal,
  Check,
  RotateCcw,
} from "lucide-react";

type NotificationType =
  | "Order"
  | "Payment"
  | "Account"
  | "Store"
  | "Product"
  | "Security"
  | "Announcement"
  | "System";

type NotificationStatus = "Sent" | "Scheduled" | "Failed";

type Audience = "All Users" | "Buyers" | "Sellers" | "Admins";

type Channel = "In-app" | "Email" | "Push";

type Notification = {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  audience: Audience;
  channel: Channel[];
  status: NotificationStatus;
  recipients: number;
  delivered: number;
  failed: number;
  date: string;
  createdBy: string;
};

const initialNotifications: Notification[] = [
  {
    id: "NTF-1008",
    title: "New order received",
    message:
      "You have received a new order. Please review the order details and prepare it for processing.",
    type: "Order",
    audience: "Sellers",
    channel: ["In-app", "Push"],
    status: "Sent",
    recipients: 76,
    delivered: 74,
    failed: 2,
    date: "Dec 08, 2026 10:42 AM",
    createdBy: "System",
  },
  {
    id: "NTF-1007",
    title: "Payment confirmation",
    message:
      "Your payment was successfully processed. Your order is now confirmed.",
    type: "Payment",
    audience: "Buyers",
    channel: ["In-app", "Email"],
    status: "Sent",
    recipients: 125,
    delivered: 125,
    failed: 0,
    date: "Dec 08, 2026 09:30 AM",
    createdBy: "System",
  },
  {
    id: "NTF-1006",
    title: "Platform maintenance notice",
    message:
      "Sellora will undergo scheduled maintenance. Some features may be temporarily unavailable.",
    type: "Announcement",
    audience: "All Users",
    channel: ["In-app", "Email"],
    status: "Scheduled",
    recipients: 0,
    delivered: 0,
    failed: 0,
    date: "Dec 10, 2026 08:00 AM",
    createdBy: "Admin",
  },
  {
    id: "NTF-1005",
    title: "Store approval",
    message:
      "Congratulations! Your store has been approved. You can now start selling on Sellora.",
    type: "Store",
    audience: "Sellers",
    channel: ["In-app", "Email"],
    status: "Sent",
    recipients: 18,
    delivered: 18,
    failed: 0,
    date: "Dec 07, 2026 04:15 PM",
    createdBy: "System",
  },
  {
    id: "NTF-1004",
    title: "Suspicious login detected",
    message:
      "A login attempt was detected from a new device. Please review your account security.",
    type: "Security",
    audience: "Buyers",
    channel: ["In-app", "Email", "Push"],
    status: "Sent",
    recipients: 4,
    delivered: 4,
    failed: 0,
    date: "Dec 07, 2026 02:10 PM",
    createdBy: "System",
  },
  {
    id: "NTF-1003",
    title: "Product approved",
    message:
      "Your submitted product has been reviewed and approved. It is now visible in the marketplace.",
    type: "Product",
    audience: "Sellers",
    channel: ["In-app"],
    status: "Sent",
    recipients: 32,
    delivered: 30,
    failed: 2,
    date: "Dec 06, 2026 11:40 AM",
    createdBy: "System",
  },
  {
    id: "NTF-1002",
    title: "Welcome to Sellora",
    message:
      "Welcome to Sellora! Discover products, connect with sellers, and enjoy shopping.",
    type: "Account",
    audience: "Buyers",
    channel: ["In-app", "Email"],
    status: "Sent",
    recipients: 210,
    delivered: 210,
    failed: 0,
    date: "Dec 05, 2026 09:05 AM",
    createdBy: "System",
  },
  {
    id: "NTF-1001",
    title: "Seller policy update",
    message:
      "Please review our updated marketplace seller policies and product listing guidelines.",
    type: "Announcement",
    audience: "Sellers",
    channel: ["In-app", "Email"],
    status: "Failed",
    recipients: 76,
    delivered: 0,
    failed: 76,
    date: "Dec 04, 2026 04:15 PM",
    createdBy: "Admin",
  },
];

const statusStyles: Record<NotificationStatus, string> = {
  Sent: "bg-green-50 text-green-700",
  Scheduled: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
};

const typeStyles: Record<NotificationType, string> = {
  Order: "bg-blue-50 text-blue-700",
  Payment: "bg-green-50 text-green-700",
  Account: "bg-purple-50 text-purple-700",
  Store: "bg-orange-50 text-orange-700",
  Product: "bg-indigo-50 text-indigo-700",
  Security: "bg-red-50 text-red-700",
  Announcement: "bg-pink-50 text-pink-700",
  System: "bg-gray-100 text-gray-700",
};

const typeIcons: Record<NotificationType, typeof Bell> = {
  Order: ShoppingBag,
  Payment: CreditCard,
  Account: User,
  Store,
  Product: ShoppingBag,
  Security: ShieldAlert,
  Announcement: Megaphone,
  System: Bell,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [audienceFilter, setAudienceFilter] = useState("All");

  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] =
    useState<Notification | null>(null);

  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    title: "",
    message: "",
    type: "Announcement" as NotificationType,
    audience: "All Users" as Audience,
    channels: ["In-app"] as Channel[],
    schedule: "now" as "now" | "later",
    scheduledDate: "",
  });

  const pageSize = 6;

  const filteredNotifications = useMemo(() => {
    const query = search.toLowerCase();

    return notifications.filter((notification) => {
      const matchesSearch =
        notification.id.toLowerCase().includes(query) ||
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        notification.status === statusFilter;

      const matchesType =
        typeFilter === "All" ||
        notification.type === typeFilter;

      const matchesAudience =
        audienceFilter === "All" ||
        notification.audience === audienceFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesAudience
      );
    });
  }, [
    notifications,
    search,
    statusFilter,
    typeFilter,
    audienceFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredNotifications.length / pageSize)
  );

  const paginatedNotifications = filteredNotifications.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const sentCount = notifications.filter(
    (n) => n.status === "Sent"
  ).length;

  const scheduledCount = notifications.filter(
    (n) => n.status === "Scheduled"
  ).length;

  const failedCount = notifications.filter(
    (n) => n.status === "Failed"
  ).length;

  const totalDelivered = notifications.reduce(
    (sum, n) => sum + n.delivered,
    0
  );

  function updateForm(
    key: keyof typeof form,
    value: string | Channel[]
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function toggleChannel(channel: Channel) {
    setForm((current) => ({
      ...current,
      channels: current.channels.includes(channel)
        ? current.channels.filter((item) => item !== channel)
        : [...current.channels, channel],
    }));
  }

  function createNotification() {
    if (
      !form.title.trim() ||
      !form.message.trim() ||
      form.channels.length === 0
    ) {
      return;
    }

    if (form.schedule === "later" && !form.scheduledDate) {
      return;
    }

    const isScheduled = form.schedule === "later";

    const newNotification: Notification = {
      id: `NTF-${Date.now().toString().slice(-6)}`,
      title: form.title.trim(),
      message: form.message.trim(),
      type: form.type,
      audience: form.audience,
      channel: form.channels,
      status: isScheduled ? "Scheduled" : "Sent",
      recipients: 0,
      delivered: 0,
      failed: 0,
      date: isScheduled
        ? new Date(form.scheduledDate).toLocaleString("en-NG")
        : new Date().toLocaleString("en-NG"),
      createdBy: "Admin",
    };

    setNotifications((current) => [
      newNotification,
      ...current,
    ]);

    setPage(1);
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setAudienceFilter("All");
    setShowCreateModal(false);

    setForm({
      title: "",
      message: "",
      type: "Announcement",
      audience: "All Users",
      channels: ["In-app"],
      schedule: "now",
      scheduledDate: "",
    });
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    setNotifications((current) =>
      current.filter((n) => n.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
    setShowDeleteModal(false);
  }

  function retryNotification(notification: Notification) {
    setNotifications((current) =>
      current.map((item) =>
        item.id === notification.id
          ? {
              ...item,
              status: "Sent",
              failed: 0,
              delivered: item.recipients,
            }
          : item
      )
    );

    setSelectedNotification(null);
  }

  function cancelScheduled(notification: Notification) {
    setNotifications((current) =>
      current.filter((item) => item.id !== notification.id)
    );

    setSelectedNotification(null);
  }

  function exportCSV() {
    const headers = [
      "ID",
      "Title",
      "Type",
      "Audience",
      "Channels",
      "Status",
      "Recipients",
      "Delivered",
      "Failed",
      "Date",
      "Created By",
    ];

    const rows = filteredNotifications.map((n) => [
      n.id,
      n.title,
      n.type,
      n.audience,
      n.channel.join("; "),
      n.status,
      n.recipients,
      n.delivered,
      n.failed,
      n.date,
      n.createdBy,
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
    link.download = "sellora-notifications.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setAudienceFilter("All");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage platform notifications and communicate with users.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={exportCSV}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <DownloadIcon />
            Export
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Create notification
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Notifications Sent"
          value={sentCount}
          description="Successfully sent notifications"
          icon={Send}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Total Delivered"
          value={totalDelivered.toLocaleString("en-NG")}
          description="Recorded successful deliveries"
          icon={CheckCircle2}
          iconClass="bg-green-50 text-green-600"
        />

        <StatCard
          title="Scheduled"
          value={scheduledCount}
          description="Waiting for scheduled delivery"
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Failed"
          value={failedCount}
          description="Notifications with delivery failures"
          icon={AlertCircle}
          iconClass="bg-red-50 text-red-600"
        />
      </div>

      {/* Notification table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                Notification History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredNotifications.length} notifications found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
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
                  placeholder="Search notifications..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
                />
              </div>

              <button
                onClick={() => {
                  const next =
                    typeFilter === "All" ? "Announcement" : "All";
                  setTypeFilter(next);
                  setPage(1);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Filter size={17} />
                {typeFilter === "All" ? "Quick filter" : "Clear type"}
              </button>
            </div>
          </div>

          {/* Status tabs */}
          <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
            {["All", "Sent", "Scheduled", "Failed"].map((status) => {
              const count =
                status === "All"
                  ? notifications.length
                  : notifications.filter((n) => n.status === status).length;

              return (
                <button
                  key={status}
                  onClick={() => {
                    setStatusFilter(status);
                    setPage(1);
                  }}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium ${
                    statusFilter === status
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {status}
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filters */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FilterSelect
              label="Notification type"
              value={typeFilter}
              onChange={(value) => {
                setTypeFilter(value);
                setPage(1);
              }}
              options={[
                "All",
                "Order",
                "Payment",
                "Account",
                "Store",
                "Product",
                "Security",
                "Announcement",
                "System",
              ]}
            />

            <FilterSelect
              label="Audience"
              value={audienceFilter}
              onChange={(value) => {
                setAudienceFilter(value);
                setPage(1);
              }}
              options={["All", "All Users", "Buyers", "Sellers", "Admins"]}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Notification</th>
                <th className="px-5 py-4 font-semibold">Audience</th>
                <th className="px-5 py-4 font-semibold">Channels</th>
                <th className="px-5 py-4 font-semibold">Delivery</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedNotifications.map((notification) => {
                const Icon = typeIcons[notification.type];

                return (
                  <tr
                    key={notification.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                          <Icon size={17} />
                        </div>
                        <div className="max-w-[260px]">
                          <p className="text-sm font-semibold text-gray-900">
                            {notification.title}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {notification.id} · {notification.type}
                          </p>
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-700">
                        {notification.audience}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex gap-1.5">
                        {notification.channel.map((channel) => (
                          <ChannelIcon key={channel} channel={channel} />
                        ))}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-semibold text-gray-800">
                        {notification.delivered.toLocaleString("en-NG")}
                        <span className="font-normal text-gray-400">
                          {" "}/{" "}
                          {notification.recipients.toLocaleString("en-NG")}
                        </span>
                      </p>
                      {notification.failed > 0 && (
                        <p className="mt-1 text-xs text-red-500">
                          {notification.failed} failed
                        </p>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[notification.status]}`}
                      >
                        {notification.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {notification.date}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() =>
                          setSelectedNotification(notification)
                        }
                        className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} className="inline" />
                        <span className="ml-1">View</span>
                      </button>
                    </td>
                  </tr>
                );
              })}

              {paginatedNotifications.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Bell className="mx-auto text-gray-300" size={28} />
                    <p className="mt-3 font-semibold text-gray-800">
                      No notifications found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                    <button
                      onClick={resetFilters}
                      className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <strong className="text-gray-800">
              {filteredNotifications.length === 0
                ? 0
                : (page - 1) * pageSize + 1}
              {" - "}
              {Math.min(page * pageSize, filteredNotifications.length)}
            </strong>{" "}
            of{" "}
            <strong className="text-gray-800">
              {filteredNotifications.length}
            </strong>{" "}
            notifications
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() =>
                setPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Create notification modal */}
      {showCreateModal && (
        <Modal onClose={() => setShowCreateModal(false)}>
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              Create notification
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Compose a message for your selected audience.
            </p>
          </div>

          <div className="space-y-4 p-5">
            <FormField label="Notification title">
              <input
                value={form.title}
                onChange={(e) => updateForm("title", e.target.value)}
                placeholder="Enter notification title"
                maxLength={120}
                className="form-input"
              />
            </FormField>

            <FormField label="Message">
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => updateForm("message", e.target.value)}
                placeholder="Write your notification message..."
                maxLength={1000}
                className="form-input resize-none"
              />
              <p className="mt-1 text-right text-xs text-gray-400">
                {form.message.length}/1000
              </p>
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Notification type">
                <select
                  value={form.type}
                  onChange={(e) =>
                    updateForm("type", e.target.value)
                  }
                  className="form-input"
                >
                  {[
                    "Announcement",
                    "System",
                    "Order",
                    "Payment",
                    "Account",
                    "Store",
                    "Product",
                    "Security",
                  ].map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Target audience">
                <select
                  value={form.audience}
                  onChange={(e) =>
                    updateForm("audience", e.target.value)
                  }
                  className="form-input"
                >
                  {[
                    "All Users",
                    "Buyers",
                    "Sellers",
                    "Admins",
                  ].map((audience) => (
                    <option key={audience}>{audience}</option>
                  ))}
                </select>
              </FormField>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Delivery channels
              </label>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(["In-app", "Email", "Push"] as Channel[]).map(
                  (channel) => {
                    const checked = form.channels.includes(channel);

                    return (
                      <button
                        type="button"
                        key={channel}
                        onClick={() => toggleChannel(channel)}
                        className={`flex items-center justify-center gap-2 rounded-lg border p-3 text-sm font-medium ${
                          checked
                            ? "border-blue-300 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        {channel === "In-app" && <Bell size={17} />}
                        {channel === "Email" && <Mail size={17} />}
                        {channel === "Push" && <Smartphone size={17} />}
                        {channel}
                        {checked && <Check size={15} />}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Delivery schedule
              </label>

              <div className="flex gap-3">
                <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 p-3 text-sm">
                  <input
                    type="radio"
                    checked={form.schedule === "now"}
                    onChange={() => updateForm("schedule", "now")}
                  />
                  Send now
                </label>

                <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 p-3 text-sm">
                  <input
                    type="radio"
                    checked={form.schedule === "later"}
                    onChange={() => updateForm("schedule", "later")}
                  />
                  Schedule
                </label>
              </div>

              {form.schedule === "later" && (
                <input
                  type="datetime-local"
                  value={form.scheduledDate}
                  min={new Date().toISOString().slice(0, 16)}
                  onChange={(e) =>
                    updateForm("scheduledDate", e.target.value)
                  }
                  className="form-input mt-3"
                />
              )}
            </div>

            <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              This prototype only creates a local notification record.
              It does not send emails, push notifications, or in-app
              messages to real users.
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={createNotification}
                disabled={
                  !form.title.trim() ||
                  !form.message.trim() ||
                  form.channels.length === 0 ||
                  (form.schedule === "later" && !form.scheduledDate)
                }
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {form.schedule === "later"
                  ? "Schedule notification"
                  : "Create notification"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Details modal */}
      {selectedNotification && (
        <Modal onClose={() => setSelectedNotification(null)}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                Notification details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {selectedNotification.id}
              </p>
            </div>
            <button
              onClick={() => setSelectedNotification(null)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div>
              <div className="flex flex-wrap gap-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${typeStyles[selectedNotification.type]}`}
                >
                  {selectedNotification.type}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[selectedNotification.status]}`}
                >
                  {selectedNotification.status}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-gray-900">
                {selectedNotification.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                {selectedNotification.message}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4">
              <DetailItem
                label="Audience"
                value={selectedNotification.audience}
              />
              <DetailItem
                label="Created by"
                value={selectedNotification.createdBy}
              />
              <DetailItem
                label="Recipients"
                value={selectedNotification.recipients.toLocaleString("en-NG")}
              />
              <DetailItem
                label="Delivered"
                value={selectedNotification.delivered.toLocaleString("en-NG")}
              />
              <DetailItem
                label="Failed"
                value={selectedNotification.failed.toLocaleString("en-NG")}
              />
              <DetailItem
                label="Date"
                value={selectedNotification.date}
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-gray-800">
                Delivery channels
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedNotification.channel.map((channel) => (
                  <span
                    key={channel}
                    className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row">
              {selectedNotification.status === "Failed" && (
                <button
                  onClick={() =>
                    retryNotification(selectedNotification)
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <RotateCcw size={16} />
                  Retry
                </button>
              )}

              {selectedNotification.status === "Scheduled" && (
                <button
                  onClick={() =>
                    cancelScheduled(selectedNotification)
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <X size={16} />
                  Cancel schedule
                </button>
              )}

              <button
                onClick={() => {
                  setDeleteTarget(selectedNotification);
                  setSelectedNotification(null);
                  setShowDeleteModal(true);
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                <Trash2 size={16} />
                Delete record
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirmation */}
      {showDeleteModal && deleteTarget && (
        <Modal onClose={() => setShowDeleteModal(false)}>
          <div className="p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Delete notification record?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are deleting the local record for{" "}
              <strong>{deleteTarget.title}</strong>. This action cannot
              be undone in this prototype.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof Bell;
  iconClass: string;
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
        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-500">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function ChannelIcon({ channel }: { channel: Channel }) {
  const Icon =
    channel === "Email"
      ? Mail
      : channel === "Push"
        ? Smartphone
        : Bell;

  return (
    <span
      title={channel}
      className="rounded-md bg-gray-100 p-1.5 text-gray-500"
    >
      <Icon size={14} />
    </span>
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
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value}
      </p>
    </div>
  );
}

function DownloadIcon() {
  return <Download size={17} />;
}
