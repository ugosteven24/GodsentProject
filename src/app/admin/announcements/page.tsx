
"use client";

import { useMemo, useState } from "react";
import {
  Megaphone,
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  X,
  CalendarDays,
  Clock,
  CheckCircle2,
  Archive,
  Send,
  Users,
  Store,
  ShoppingBag,
  Pin,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  AlertCircle,
  FileText,
} from "lucide-react";

type AnnouncementStatus = "Published" | "Draft" | "Scheduled" | "Archived";
type AnnouncementType =
  | "General"
  | "Promotion"
  | "Maintenance"
  | "Policy Update"
  | "Important";
type Audience = "Everyone" | "Buyers" | "Sellers" | "Admins";

type Announcement = {
  id: string;
  title: string;
  content: string;
  type: AnnouncementType;
  audience: Audience;
  status: AnnouncementStatus;
  author: string;
  createdAt: string;
  publishAt?: string;
  expiresAt?: string;
  pinned: boolean;
  views: number;
};

const initialAnnouncements: Announcement[] = [
  {
    id: "ANN-1008",
    title: "Welcome to the new Sellora marketplace",
    content:
      "Welcome to Sellora! Discover products, connect with trusted sellers, and enjoy a better online shopping experience. We are excited to have you here.",
    type: "General",
    audience: "Everyone",
    status: "Published",
    author: "Super Admin",
    createdAt: "Dec 08, 2026",
    pinned: true,
    views: 1240,
  },
  {
    id: "ANN-1007",
    title: "Important seller guidelines update",
    content:
      "We have updated our seller guidelines. All sellers are encouraged to review the new requirements for product listings, customer communication, and order fulfillment.",
    type: "Policy Update",
    audience: "Sellers",
    status: "Published",
    author: "Admin",
    createdAt: "Dec 07, 2026",
    pinned: true,
    views: 435,
  },
  {
    id: "ANN-1006",
    title: "Scheduled platform maintenance",
    content:
      "Sellora will undergo scheduled maintenance. Some platform features may be temporarily unavailable during this period.",
    type: "Maintenance",
    audience: "Everyone",
    status: "Scheduled",
    author: "Super Admin",
    createdAt: "Dec 07, 2026",
    publishAt: "Dec 10, 2026 08:00 AM",
    pinned: false,
    views: 0,
  },
  {
    id: "ANN-1005",
    title: "Special shopping week",
    content:
      "Get ready for our special shopping week. Explore participating stores and discover exciting offers from sellers across Sellora.",
    type: "Promotion",
    audience: "Buyers",
    status: "Published",
    author: "Admin",
    createdAt: "Dec 06, 2026",
    pinned: false,
    views: 890,
  },
  {
    id: "ANN-1004",
    title: "New store registration requirements",
    content:
      "Please ensure your store information is complete and accurate before submitting your store for approval.",
    type: "Policy Update",
    audience: "Sellers",
    status: "Draft",
    author: "Admin",
    createdAt: "Dec 05, 2026",
    pinned: false,
    views: 0,
  },
  {
    id: "ANN-1003",
    title: "Improved marketplace experience",
    content:
      "We have made improvements to product discovery and marketplace navigation to help buyers find products more easily.",
    type: "General",
    audience: "Everyone",
    status: "Published",
    author: "Admin",
    createdAt: "Dec 04, 2026",
    pinned: false,
    views: 760,
  },
  {
    id: "ANN-1002",
    title: "Seller onboarding webinar",
    content:
      "Join our upcoming seller onboarding session to learn how to manage your store and grow your business on Sellora.",
    type: "General",
    audience: "Sellers",
    status: "Archived",
    author: "Admin",
    createdAt: "Nov 28, 2026",
    pinned: false,
    views: 215,
  },
  {
    id: "ANN-1001",
    title: "Welcome new buyers",
    content:
      "Thank you for joining Sellora. Start exploring products and connect directly with sellers.",
    type: "General",
    audience: "Buyers",
    status: "Published",
    author: "System Admin",
    createdAt: "Nov 25, 2026",
    pinned: false,
    views: 520,
  },
];

const statusStyles: Record<AnnouncementStatus, string> = {
  Published: "bg-green-50 text-green-700",
  Draft: "bg-gray-100 text-gray-700",
  Scheduled: "bg-amber-50 text-amber-700",
  Archived: "bg-purple-50 text-purple-700",
};

const typeStyles: Record<AnnouncementType, string> = {
  General: "bg-blue-50 text-blue-700",
  Promotion: "bg-pink-50 text-pink-700",
  Maintenance: "bg-orange-50 text-orange-700",
  "Policy Update": "bg-purple-50 text-purple-700",
  Important: "bg-red-50 text-red-700",
};

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(initialAnnouncements);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [audienceFilter, setAudienceFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState<Announcement | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Announcement | null>(null);
  const [showDelete, setShowDelete] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [form, setForm] = useState({
    title: "",
    content: "",
    type: "General" as AnnouncementType,
    audience: "Everyone" as Audience,
    publishOption: "publish" as "publish" | "draft" | "schedule",
    publishAt: "",
    expiresAt: "",
    pinned: false,
  });

  const pageSize = 6;

  const filtered = useMemo(() => {
    const query = search.toLowerCase();

    return announcements.filter((item) => {
      const matchesSearch =
        item.id.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      const matchesAudience =
        audienceFilter === "All" || item.audience === audienceFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesAudience
      );
    });
  }, [announcements, search, statusFilter, typeFilter, audienceFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const paginated = filtered.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const publishedCount = announcements.filter(
    (item) => item.status === "Published"
  ).length;

  const draftCount = announcements.filter(
    (item) => item.status === "Draft"
  ).length;

  const scheduledCount = announcements.filter(
    (item) => item.status === "Scheduled"
  ).length;

  const totalViews = announcements.reduce(
    (sum, item) => sum + item.views,
    0
  );

  function updateForm(
    key: keyof typeof form,
    value: string | boolean
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function openCreate() {
    setEditingId(null);
    setForm({
      title: "",
      content: "",
      type: "General",
      audience: "Everyone",
      publishOption: "publish",
      publishAt: "",
      expiresAt: "",
      pinned: false,
    });
    setShowForm(true);
  }

  function openEdit(item: Announcement) {
    setEditingId(item.id);

    setForm({
      title: item.title,
      content: item.content,
      type: item.type,
      audience: item.audience,
      publishOption:
        item.status === "Scheduled"
          ? "schedule"
          : item.status === "Draft"
            ? "draft"
            : "publish",
      publishAt: "",
      expiresAt: "",
      pinned: item.pinned,
    });

    setShowForm(true);
    setSelected(null);
  }

  function saveAnnouncement() {
    if (!form.title.trim() || !form.content.trim()) return;

    if (form.publishOption === "schedule" && !form.publishAt) {
      return;
    }

    if (
      form.publishAt &&
      form.expiresAt &&
      new Date(form.expiresAt) <= new Date(form.publishAt)
    ) {
      return;
    }

    const status: AnnouncementStatus =
      form.publishOption === "draft"
        ? "Draft"
        : form.publishOption === "schedule"
          ? "Scheduled"
          : "Published";

    const currentDate = new Date().toLocaleDateString("en-NG", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    if (editingId) {
      setAnnouncements((current) =>
        current.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: form.title.trim(),
                content: form.content.trim(),
                type: form.type,
                audience: form.audience,
                status,
                pinned: form.pinned,
                publishAt:
                  status === "Scheduled"
                    ? new Date(form.publishAt).toLocaleString("en-NG")
                    : undefined,
                expiresAt: form.expiresAt
                  ? new Date(form.expiresAt).toLocaleString("en-NG")
                  : undefined,
              }
            : item
        )
      );
    } else {
      const newAnnouncement: Announcement = {
        id: `ANN-${Date.now().toString().slice(-6)}`,
        title: form.title.trim(),
        content: form.content.trim(),
        type: form.type,
        audience: form.audience,
        status,
        author: "Admin",
        createdAt: currentDate,
        publishAt:
          status === "Scheduled"
            ? new Date(form.publishAt).toLocaleString("en-NG")
            : undefined,
        expiresAt: form.expiresAt
          ? new Date(form.expiresAt).toLocaleString("en-NG")
          : undefined,
        pinned: form.pinned,
        views: 0,
      };

      setAnnouncements((current) => [
        newAnnouncement,
        ...current,
      ]);
    }

    setPage(1);
    setShowForm(false);
    setEditingId(null);
  }

  function changeStatus(
    item: Announcement,
    status: AnnouncementStatus
  ) {
    setAnnouncements((current) =>
      current.map((announcement) =>
        announcement.id === item.id
          ? { ...announcement, status }
          : announcement
      )
    );

    setSelected(null);
  }

  function togglePin(item: Announcement) {
    setAnnouncements((current) =>
      current.map((announcement) =>
        announcement.id === item.id
          ? { ...announcement, pinned: !announcement.pinned }
          : announcement
      )
    );

    setSelected(null);
  }

  function confirmDelete() {
    if (!deleteTarget) return;

    setAnnouncements((current) =>
      current.filter((item) => item.id !== deleteTarget.id)
    );

    setDeleteTarget(null);
    setShowDelete(false);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setAudienceFilter("All");
    setPage(1);
  }

  function exportCSV() {
    const headers = [
      "ID",
      "Title",
      "Type",
      "Audience",
      "Status",
      "Author",
      "Created At",
      "Views",
      "Pinned",
    ];

    const rows = filtered.map((item) => [
      item.id,
      item.title,
      item.type,
      item.audience,
      item.status,
      item.author,
      item.createdAt,
      item.views,
      item.pinned ? "Yes" : "No",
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
    link.download = "sellora-announcements.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Announcements
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Publish platform updates, important notices, and marketplace news.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Export
          </button>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={17} />
            Create announcement
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Published"
          value={publishedCount}
          description="Currently published announcements"
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />

        <StatCard
          title="Drafts"
          value={draftCount}
          description="Announcements not yet published"
          icon={FileText}
          color="bg-gray-100 text-gray-600"
        />

        <StatCard
          title="Scheduled"
          value={scheduledCount}
          description="Waiting for their publication date"
          icon={Clock}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Total Views"
          value={totalViews}
          description="Recorded announcement views"
          icon={Eye}
          color="bg-blue-50 text-blue-600"
        />
      </div>

      {/* Main content */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                All announcements
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your published and unpublished announcements.
              </p>
            </div>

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
                placeholder="Search announcements..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-72"
              />
            </div>
          </div>

          {/* Status tabs */}
          <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
            {["All", "Published", "Draft", "Scheduled", "Archived"].map(
              (status) => {
                const count =
                  status === "All"
                    ? announcements.length
                    : announcements.filter(
                        (item) => item.status === status
                      ).length;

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
              }
            )}
          </div>

          {/* Filters */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <FilterSelect
              label="Announcement type"
              value={typeFilter}
              onChange={(value) => {
                setTypeFilter(value);
                setPage(1);
              }}
              options={[
                "All",
                "General",
                "Promotion",
                "Maintenance",
                "Policy Update",
                "Important",
              ]}
            />

            <FilterSelect
              label="Target audience"
              value={audienceFilter}
              onChange={(value) => {
                setAudienceFilter(value);
                setPage(1);
              }}
              options={["All", "Everyone", "Buyers", "Sellers", "Admins"]}
            />
          </div>
        </div>

        {/* Announcement list */}
        <div className="divide-y divide-gray-100">
          {paginated.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex min-w-0 flex-1 gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Megaphone size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-gray-900">
                      {item.title}
                    </h3>

                    {item.pinned && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-600">
                        <Pin size={11} />
                        Pinned
                      </span>
                    )}
                  </div>

                  <p className="mt-1 line-clamp-2 max-w-3xl text-sm leading-6 text-gray-500">
                    {item.content}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                    <span
                      className={`rounded-full px-2.5 py-1 font-semibold ${typeStyles[item.type]}`}
                    >
                      {item.type}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 font-semibold ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>

                    <span className="flex items-center gap-1">
                      <Users size={13} />
                      {item.audience}
                    </span>

                    <span className="flex items-center gap-1">
                      <CalendarDays size={13} />
                      {item.createdAt}
                    </span>

                    {item.status === "Published" && (
                      <span className="flex items-center gap-1">
                        <Eye size={13} />
                        {item.views.toLocaleString("en-NG")} views
                      </span>
                    )}

                    {item.status === "Scheduled" && item.publishAt && (
                      <span className="flex items-center gap-1 text-amber-700">
                        <Clock size={13} />
                        Publishes {item.publishAt}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 lg:justify-end">
                <button
                  onClick={() => setSelected(item)}
                  title="View announcement"
                  className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-100"
                >
                  <Eye size={17} />
                </button>

                <button
                  onClick={() => openEdit(item)}
                  title="Edit announcement"
                  className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Edit size={17} />
                </button>

                {item.status === "Published" && (
                  <button
                    onClick={() => changeStatus(item, "Archived")}
                    title="Archive announcement"
                    className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                  >
                    <Archive size={17} />
                  </button>
                )}

                <button
                  onClick={() => {
                    setDeleteTarget(item);
                    setShowDelete(true);
                  }}
                  title="Delete announcement"
                  className="rounded-lg border border-gray-200 p-2.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}

          {paginated.length === 0 && (
            <div className="px-5 py-16 text-center">
              <Megaphone className="mx-auto text-gray-300" size={30} />
              <h3 className="mt-3 font-semibold text-gray-900">
                No announcements found
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your filters or create a new announcement.
              </p>
              <button
                onClick={resetFilters}
                className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <strong className="text-gray-800">
              {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}
              {" - "}
              {Math.min(page * pageSize, filtered.length)}
            </strong>{" "}
            of <strong className="text-gray-800">{filtered.length}</strong>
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

      {/* Create / Edit modal */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              {editingId ? "Edit announcement" : "Create announcement"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Prepare a message for your Sellora audience.
            </p>
          </div>

          <div className="space-y-4 p-5">
            <FormField label="Announcement title">
              <input
                value={form.title}
                onChange={(e) => updateForm("title", e.target.value)}
                maxLength={150}
                placeholder="Enter announcement title"
                className="form-input"
              />
            </FormField>

            <FormField label="Announcement content">
              <textarea
                rows={6}
                value={form.content}
                onChange={(e) => updateForm("content", e.target.value)}
                maxLength={5000}
                placeholder="Write your announcement..."
                className="form-input resize-none"
              />
              <p className="mt-1 text-right text-xs text-gray-400">
                {form.content.length}/5000
              </p>
            </FormField>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Announcement type">
                <select
                  value={form.type}
                  onChange={(e) => updateForm("type", e.target.value)}
                  className="form-input"
                >
                  {[
                    "General",
                    "Promotion",
                    "Maintenance",
                    "Policy Update",
                    "Important",
                  ].map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </FormField>

              <FormField label="Target audience">
                <select
                  value={form.audience}
                  onChange={(e) => updateForm("audience", e.target.value)}
                  className="form-input"
                >
                  {["Everyone", "Buyers", "Sellers", "Admins"].map(
                    (audience) => (
                      <option key={audience}>{audience}</option>
                    )
                  )}
                </select>
              </FormField>
            </div>

            <FormField label="Publication">
              <select
                value={form.publishOption}
                onChange={(e) =>
                  updateForm("publishOption", e.target.value)
                }
                className="form-input"
              >
                <option value="publish">Publish now</option>
                <option value="draft">Save as draft</option>
                <option value="schedule">Schedule publication</option>
              </select>
            </FormField>

            {form.publishOption === "schedule" && (
              <FormField label="Publication date and time">
                <input
                  type="datetime-local"
                  min={new Date().toISOString().slice(0, 16)}
                  value={form.publishAt}
                  onChange={(e) => updateForm("publishAt", e.target.value)}
                  className="form-input"
                />
              </FormField>
            )}

            <FormField label="Optional expiry date">
              <input
                type="datetime-local"
                min={new Date().toISOString().slice(0, 16)}
                value={form.expiresAt}
                onChange={(e) => updateForm("expiresAt", e.target.value)}
                className="form-input"
              />
            </FormField>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3">
              <input
                type="checkbox"
                checked={form.pinned}
                onChange={(e) => updateForm("pinned", e.target.checked)}
                className="h-4 w-4 rounded accent-blue-600"
              />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Pin announcement
                </p>
                <p className="text-xs text-gray-500">
                  Highlight this announcement in the marketplace.
                </p>
              </div>
            </label>

            <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              This is a UI prototype. Publishing and scheduling currently
              update local page state only; they do not deliver content
              to real users.
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={saveAnnouncement}
                disabled={
                  !form.title.trim() ||
                  !form.content.trim() ||
                  (form.publishOption === "schedule" && !form.publishAt)
                }
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {editingId ? "Save changes" : "Create announcement"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Details modal */}
      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                Announcement details
              </h2>
              <p className="mt-1 text-xs text-gray-500">{selected.id}</p>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div className="flex flex-wrap gap-2">
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${typeStyles[selected.type]}`}
              >
                {selected.type}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[selected.status]}`}
              >
                {selected.status}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {selected.title}
              </h3>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                {selected.content}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
              <DetailItem label="Audience" value={selected.audience} />
              <DetailItem label="Author" value={selected.author} />
              <DetailItem label="Created" value={selected.createdAt} />
              <DetailItem
                label="Views"
                value={selected.views.toLocaleString("en-NG")}
              />
              <DetailItem
                label="Publication"
                value={selected.publishAt || selected.status}
              />
              <DetailItem
                label="Pinned"
                value={selected.pinned ? "Yes" : "No"}
              />
            </div>

            <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
              <button
                onClick={() => openEdit(selected)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Edit size={16} />
                Edit
              </button>

              <button
                onClick={() => togglePin(selected)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Pin size={16} />
                {selected.pinned ? "Unpin" : "Pin"}
              </button>

              {selected.status === "Draft" && (
                <button
                  onClick={() => changeStatus(selected, "Published")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <Send size={16} />
                  Publish
                </button>
              )}

              {selected.status === "Archived" && (
                <button
                  onClick={() => changeStatus(selected, "Draft")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Restore
                </button>
              )}

              {selected.status === "Published" && (
                <button
                  onClick={() => changeStatus(selected, "Archived")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-700"
                >
                  <Archive size={16} />
                  Archive
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Delete confirmation */}
      {showDelete && deleteTarget && (
        <Modal onClose={() => setShowDelete(false)}>
          <div className="p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Delete announcement?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to delete{" "}
              <strong>{deleteTarget.title}</strong>. This only removes
              the local prototype record.
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white"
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
  color,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof Megaphone;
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
          <option key={option}>{option}</option>
        ))}
      </select>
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
