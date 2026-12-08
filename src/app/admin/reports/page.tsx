
"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  XCircle,
  Clock3,
  ShieldAlert,
  MessageSquare,
  Store,
  Package,
  ShoppingBag,
  User,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  X,
  MoreHorizontal,
  Flag,
  ExternalLink,
  CircleAlert,
  FileText,
} from "lucide-react";

type ReportType =
  | "Product"
  | "Store"
  | "User"
  | "Order"
  | "Message"
  | "Review";

type ReportStatus =
  | "Open"
  | "Under Review"
  | "Resolved"
  | "Dismissed";

type Priority = "Low" | "Medium" | "High" | "Critical";

type Report = {
  id: string;
  type: ReportType;
  subject: string;
  description: string;
  reporter: string;
  reporterEmail: string;
  reportedParty: string;
  reason: string;
  priority: Priority;
  status: ReportStatus;
  date: string;
  reference: string;
  evidence: string[];
  adminNote?: string;
};

const initialReports: Report[] = [
  {
    id: "RPT-1048",
    type: "Product",
    subject: "Suspected counterfeit iPhone 15 Pro",
    description:
      "The seller is advertising this phone as an original iPhone, but the specifications and images appear suspicious. I believe this may be a counterfeit product.",
    reporter: "Daniel Okafor",
    reporterEmail: "daniel@example.com",
    reportedParty: "DP Electronics",
    reason: "Counterfeit or fake product",
    priority: "Critical",
    status: "Open",
    date: "Dec 07, 2026",
    reference: "PRD-2081",
    evidence: [
      "Product listing screenshots",
      "Seller product description",
    ],
  },
  {
    id: "RPT-1047",
    type: "Store",
    subject: "Store requesting payment outside Sellora",
    description:
      "The store owner asked me to transfer money directly to a personal bank account instead of using the platform.",
    reporter: "Grace Nwosu",
    reporterEmail: "grace@example.com",
    reportedParty: "Mary Collections",
    reason: "Off-platform transaction",
    priority: "High",
    status: "Under Review",
    date: "Dec 07, 2026",
    reference: "STR-0018",
    evidence: ["Chat conversation screenshot"],
  },
  {
    id: "RPT-1046",
    type: "Order",
    subject: "Order marked delivered but not received",
    description:
      "My order was marked as delivered, but I have not received the package. I have contacted the seller without getting a response.",
    reporter: "Michael Eze",
    reporterEmail: "michael@example.com",
    reportedParty: "Grace Fashion House",
    reason: "Order not delivered",
    priority: "High",
    status: "Open",
    date: "Dec 06, 2026",
    reference: "ORD-3092",
    evidence: ["Order confirmation"],
  },
  {
    id: "RPT-1045",
    type: "User",
    subject: "Harassment and abusive messages",
    description:
      "This user has repeatedly sent insulting and threatening messages after I asked about a product.",
    reporter: "Chika Obi",
    reporterEmail: "chika@example.com",
    reportedParty: "User: Uche Martins",
    reason: "Harassment or abusive behavior",
    priority: "Medium",
    status: "Under Review",
    date: "Dec 06, 2026",
    reference: "USR-0082",
    evidence: ["Reported message conversation"],
  },
  {
    id: "RPT-1044",
    type: "Review",
    subject: "Review contains false information",
    description:
      "The review appears to contain false claims about our store. The customer did not purchase from us.",
    reporter: "Esther Home Essentials",
    reporterEmail: "esther@example.com",
    reportedParty: "Review by John",
    reason: "False or misleading review",
    priority: "Low",
    status: "Open",
    date: "Dec 05, 2026",
    reference: "REV-0041",
    evidence: ["Review reference"],
  },
  {
    id: "RPT-1043",
    type: "Message",
    subject: "Suspicious payment link sent in chat",
    description:
      "A user sent me an external payment link and claimed I needed to pay a verification fee to complete my purchase.",
    reporter: "John Paul",
    reporterEmail: "john@example.com",
    reportedParty: "User: Peter James",
    reason: "Scam or suspicious activity",
    priority: "Critical",
    status: "Open",
    date: "Dec 05, 2026",
    reference: "MSG-1208",
    evidence: ["Message screenshot"],
  },
  {
    id: "RPT-1042",
    type: "Product",
    subject: "Misleading product images",
    description:
      "The product images do not match the item delivered to me. The seller is still using the same images to advertise the product.",
    reporter: "Ifeoma Nnamdi",
    reporterEmail: "ifeoma@example.com",
    reportedParty: "Chika Footwear",
    reason: "Misleading product listing",
    priority: "Medium",
    status: "Resolved",
    date: "Dec 04, 2026",
    reference: "PRD-1093",
    evidence: ["Product images"],
    adminNote: "Seller was contacted and listing was corrected.",
  },
  {
    id: "RPT-1041",
    type: "Store",
    subject: "Store using another business identity",
    description:
      "The store appears to be using another business's name and images without permission.",
    reporter: "Uche Okoro",
    reporterEmail: "uche@example.com",
    reportedParty: "Uche Gadgets",
    reason: "Impersonation",
    priority: "High",
    status: "Dismissed",
    date: "Dec 03, 2026",
    reference: "STR-0022",
    evidence: ["Store profile screenshot"],
    adminNote: "Insufficient evidence to support the allegation.",
  },
];

const currency = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

const statusStyles: Record<ReportStatus, string> = {
  Open: "bg-blue-50 text-blue-700",
  "Under Review": "bg-amber-50 text-amber-700",
  Resolved: "bg-green-50 text-green-700",
  Dismissed: "bg-gray-100 text-gray-600",
};

const priorityStyles: Record<Priority, string> = {
  Low: "bg-gray-100 text-gray-600",
  Medium: "bg-blue-50 text-blue-700",
  High: "bg-orange-50 text-orange-700",
  Critical: "bg-red-50 text-red-700",
};

const typeIcons: Record<ReportType, typeof Package> = {
  Product: Package,
  Store: Store,
  User: User,
  Order: ShoppingBag,
  Message: MessageSquare,
  Review: FileText,
};

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(initialReports);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [decision, setDecision] = useState<"Resolved" | "Dismissed">(
    "Resolved"
  );
  const [adminNote, setAdminNote] = useState("");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const pageSize = 6;

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const query = search.toLowerCase();

      const matchesSearch =
        report.id.toLowerCase().includes(query) ||
        report.subject.toLowerCase().includes(query) ||
        report.reporter.toLowerCase().includes(query) ||
        report.reportedParty.toLowerCase().includes(query) ||
        report.reference.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || report.status === statusFilter;

      const matchesType =
        typeFilter === "All" || report.type === typeFilter;

      const matchesPriority =
        priorityFilter === "All" || report.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesPriority
      );
    });
  }, [reports, search, statusFilter, typeFilter, priorityFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReports.length / pageSize)
  );

  const paginatedReports = filteredReports.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const openCount = reports.filter((r) => r.status === "Open").length;
  const reviewingCount = reports.filter(
    (r) => r.status === "Under Review"
  ).length;
  const resolvedCount = reports.filter(
    (r) => r.status === "Resolved"
  ).length;
  const criticalCount = reports.filter(
    (r) => r.priority === "Critical" && r.status !== "Dismissed"
  ).length;

  function updateReportStatus(
    id: string,
    status: ReportStatus,
    note?: string
  ) {
    setReports((current) =>
      current.map((report) =>
        report.id === id
          ? {
              ...report,
              status,
              adminNote: note?.trim() || report.adminNote,
            }
          : report
      )
    );

    setSelectedReport((current) =>
      current?.id === id
        ? {
            ...current,
            status,
            adminNote: note?.trim() || current.adminNote,
          }
        : current
    );
  }

  function startDecision(nextDecision: "Resolved" | "Dismissed") {
    setDecision(nextDecision);
    setAdminNote(selectedReport?.adminNote || "");
    setShowDecisionModal(true);
  }

  function confirmDecision() {
    if (!selectedReport) return;

    updateReportStatus(
      selectedReport.id,
      decision,
      adminNote
    );

    setShowDecisionModal(false);
    setSelectedReport(null);
    setAdminNote("");
  }

  function exportCSV() {
    const headers = [
      "Report ID",
      "Type",
      "Subject",
      "Reporter",
      "Reported Party",
      "Reason",
      "Priority",
      "Status",
      "Date",
      "Reference",
    ];

    const rows = filteredReports.map((report) => [
      report.id,
      report.type,
      report.subject,
      report.reporter,
      report.reportedParty,
      report.reason,
      report.priority,
      report.status,
      report.date,
      report.reference,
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
    link.download = "sellora-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setTypeFilter("All");
    setPriorityFilter("All");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Reports & Complaints
            </h1>
            <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
              {openCount} open
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            Review reported activities and manage marketplace complaints.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <FileText size={17} />
          Export reports
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Open Reports"
          value={openCount}
          description="Awaiting investigation"
          icon={Flag}
          iconClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Under Review"
          value={reviewingCount}
          description="Currently being investigated"
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Critical Reports"
          value={criticalCount}
          description="Require urgent attention"
          icon={ShieldAlert}
          iconClass="bg-red-50 text-red-600"
        />
        <StatCard
          title="Resolved Reports"
          value={resolvedCount}
          description="Successfully handled"
          icon={CheckCircle2}
          iconClass="bg-green-50 text-green-600"
        />
      </div>

      {/* Critical alert */}
      {criticalCount > 0 && (
        <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-red-100 p-2 text-red-600">
              <AlertTriangle size={20} />
            </div>
            <div>
              <p className="font-semibold text-red-800">
                Critical reports need attention
              </p>
              <p className="mt-1 text-sm text-red-700">
                There are {criticalCount} unresolved critical-priority reports.
                Review them promptly.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setPriorityFilter("Critical");
              setStatusFilter("All");
              setPage(1);
            }}
            className="shrink-0 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
          >
            View critical reports
          </button>
        </div>
      )}

      {/* Reports table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                All Reports
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredReports.length} reports found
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
                  placeholder="Search reports..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 sm:w-64"
                />
              </div>

              <button
                onClick={() => setShowFilters((value) => !value)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium ${
                  showFilters
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Filter size={17} />
                Filters
              </button>
            </div>
          </div>

          {/* Status tabs */}
          <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
            {[
              "All",
              "Open",
              "Under Review",
              "Resolved",
              "Dismissed",
            ].map((status) => {
              const count =
                status === "All"
                  ? reports.length
                  : reports.filter((r) => r.status === status).length;

              return (
                <button
                  key={status}
                  onClick={() => {
                    setStatusFilter(status);
                    setPage(1);
                  }}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium transition ${
                    statusFilter === status
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {status}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      statusFilter === status
                        ? "bg-blue-50 text-blue-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-3">
              <FilterSelect
                label="Report type"
                value={typeFilter}
                onChange={(value) => {
                  setTypeFilter(value);
                  setPage(1);
                }}
                options={[
                  "All",
                  "Product",
                  "Store",
                  "User",
                  "Order",
                  "Message",
                  "Review",
                ]}
              />

              <FilterSelect
                label="Priority"
                value={priorityFilter}
                onChange={(value) => {
                  setPriorityFilter(value);
                  setPage(1);
                }}
                options={["All", "Low", "Medium", "High", "Critical"]}
              />

              <div className="flex items-end">
                <button
                  onClick={resetFilters}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                  Reset filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Report</th>
                <th className="px-5 py-4 font-semibold">Reported party</th>
                <th className="px-5 py-4 font-semibold">Reason</th>
                <th className="px-5 py-4 font-semibold">Priority</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedReports.map((report) => {
                const TypeIcon = typeIcons[report.type];

                return (
                  <tr
                    key={report.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-lg bg-gray-100 p-2 text-gray-600">
                          <TypeIcon size={17} />
                        </div>
                        <div className="max-w-[270px]">
                          <p className="font-semibold text-gray-900">
                            {report.subject}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {report.id} · {report.type}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            By {report.reporter}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-800">
                        {report.reportedParty}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Ref: {report.reference}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-600">
                        {report.reason}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[report.priority]}`}
                      >
                        {report.priority}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[report.status]}`}
                      >
                        {report.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {report.date}
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedReport(report)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={15} />
                        Review
                      </button>
                    </td>
                  </tr>
                );
              })}

              {paginatedReports.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Flag size={22} />
                    </div>
                    <p className="mt-3 font-semibold text-gray-800">
                      No reports found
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
            <span className="font-semibold text-gray-800">
              {filteredReports.length === 0
                ? 0
                : (page - 1) * pageSize + 1}
              {" - "}
              {Math.min(page * pageSize, filteredReports.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredReports.length}
            </span>{" "}
            reports
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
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
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Report details modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4">
              <div>
                <h2 className="font-bold text-gray-900">
                  Report details
                </h2>
                <p className="mt-0.5 text-xs text-gray-500">
                  {selectedReport.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {/* Subject */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyles[selectedReport.priority]}`}
                  >
                    {selectedReport.priority} priority
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[selectedReport.status]}`}
                  >
                    {selectedReport.status}
                  </span>
                  <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                    {selectedReport.type} report
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-gray-900">
                  {selectedReport.subject}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedReport.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">
                <InfoItem
                  label="Reported by"
                  value={selectedReport.reporter}
                  detail={selectedReport.reporterEmail}
                />
                <InfoItem
                  label="Reported party"
                  value={selectedReport.reportedParty}
                />
                <InfoItem
                  label="Report reason"
                  value={selectedReport.reason}
                />
                <InfoItem
                  label="Reference ID"
                  value={selectedReport.reference}
                />
                <InfoItem
                  label="Date submitted"
                  value={selectedReport.date}
                />
                <InfoItem
                  label="Report ID"
                  value={selectedReport.id}
                />
              </div>

              {/* Evidence */}
              <div>
                <h4 className="text-sm font-bold text-gray-900">
                  Submitted evidence
                </h4>

                <div className="mt-3 space-y-2">
                  {selectedReport.evidence.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex items-center justify-between rounded-lg border border-gray-200 p-3"
                    >
                      <div className="flex items-center gap-2">
                        <FileText
                          size={17}
                          className="text-gray-400"
                        />
                        <span className="text-sm text-gray-700">
                          {item}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400">
                        Evidence {index + 1}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-2 text-xs text-gray-400">
                  Prototype only: evidence names are sample data, not actual
                  uploaded files.
                </p>
              </div>

              {/* Admin note */}
              <div>
                <h4 className="text-sm font-bold text-gray-900">
                  Admin investigation note
                </h4>

                <div className="mt-2 rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-600">
                  {selectedReport.adminNote || (
                    <span className="text-gray-400">
                      No investigation note has been added.
                    </span>
                  )}
                </div>
              </div>

              {/* Status actions */}
              {selectedReport.status !== "Resolved" &&
                selectedReport.status !== "Dismissed" && (
                  <div className="border-t border-gray-100 pt-4">
                    <h4 className="text-sm font-bold text-gray-900">
                      Investigation actions
                    </h4>

                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      {selectedReport.status === "Open" && (
                        <button
                          onClick={() => {
                            updateReportStatus(
                              selectedReport.id,
                              "Under Review"
                            );
                          }}
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-100"
                        >
                          <Clock3 size={16} />
                          Start investigation
                        </button>
                      )}

                      <button
                        onClick={() => startDecision("Resolved")}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                      >
                        <CheckCircle2 size={16} />
                        Resolve report
                      </button>

                      <button
                        onClick={() => startDecision("Dismissed")}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        <XCircle size={16} />
                        Dismiss report
                      </button>
                    </div>
                  </div>
                )}

              {(selectedReport.status === "Resolved" ||
                selectedReport.status === "Dismissed") && (
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <p className="text-sm font-semibold text-gray-800">
                    This report has been {selectedReport.status.toLowerCase()}.
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    The report is retained for record-keeping.
                  </p>
                  <button
                    onClick={() => {
                      updateReportStatus(
                        selectedReport.id,
                        "Under Review"
                      );
                    }}
                    className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Reopen investigation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Decision modal */}
      {showDecisionModal && selectedReport && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {decision === "Resolved"
                    ? "Resolve report"
                    : "Dismiss report"}
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  {selectedReport.id}
                </p>
              </div>

              <button
                onClick={() => setShowDecisionModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-3">
              <p className="text-sm font-semibold text-gray-800">
                {selectedReport.subject}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Reported by {selectedReport.reporter}
              </p>
            </div>

            <label className="mt-4 block text-sm font-semibold text-gray-700">
              Investigation note
              <span className="ml-1 font-normal text-gray-400">
                (recommended)
              </span>
            </label>

            <textarea
              rows={4}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder={
                decision === "Resolved"
                  ? "Explain the action taken to resolve this report..."
                  : "Explain why this report is being dismissed..."
              }
              className="mt-2 w-full resize-none rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-blue-500"
            />

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setShowDecisionModal(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDecision}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
                  decision === "Resolved"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gray-700 hover:bg-gray-800"
                }`}
              >
                Confirm {decision}
              </button>
            </div>
          </div>
        </div>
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
  icon: typeof AlertTriangle;
  iconClass: string;
}) {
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

function InfoItem({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail?: string;
}) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-gray-800">
        {value}
      </p>
      {detail && (
        <p className="mt-0.5 break-all text-xs text-gray-500">
          {detail}
        </p>
      )}
    </div>
  );
}
