
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Flag,
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  Store,
  User,
  CalendarDays,
  Package,
  MessageSquare,
  Filter,
  ShieldAlert,
  Ban,
  Trash2,
} from "lucide-react";

type ReportStatus = "Pending" | "Under Review" | "Resolved" | "Dismissed";

type ReportReason =
  | "Counterfeit Product"
  | "Misleading Description"
  | "Prohibited Product"
  | "Wrong Image"
  | "Inappropriate Content"
  | "Other";

type ReportedProduct = {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  sku: string;
  price: number;
  category: string;
  store: string;
  seller: string;
  reporter: string;
  reporterEmail: string;
  reason: ReportReason;
  description: string;
  reportedAt: string;
  status: ReportStatus;
  reportCount: number;
};

const initialReports: ReportedProduct[] = [
  {
    id: 1,
    productId: 102,
    productName: "Premium Wireless Headphones",
    productImage:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    sku: "ELE-102",
    price: 18000,
    category: "Electronics",
    store: "DP Electronics",
    seller: "Daniel Peters",
    reporter: "John Okafor",
    reporterEmail: "john.okafor@gmail.com",
    reason: "Counterfeit Product",
    description:
      "The product was advertised as an original branded headphone, but the buyer believes the item is counterfeit.",
    reportedAt: "Dec 06, 2026",
    status: "Pending",
    reportCount: 4,
  },
  {
    id: 2,
    productId: 105,
    productName: "Original Leather Handbag",
    productImage:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    sku: "FAS-105",
    price: 45000,
    category: "Fashion",
    store: "Grace Fashion House",
    seller: "Grace Okoro",
    reporter: "Mary James",
    reporterEmail: "mary.james@gmail.com",
    reason: "Misleading Description",
    description:
      "The listing claims genuine leather, but the reporter says the product description does not accurately represent the material.",
    reportedAt: "Dec 05, 2026",
    status: "Under Review",
    reportCount: 2,
  },
  {
    id: 3,
    productId: 108,
    productName: "Unapproved Medical Product",
    productImage:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    sku: "BEA-108",
    price: 12000,
    category: "Beauty",
    store: "Blessing Beauty Store",
    seller: "Blessing Eze",
    reporter: "Peter Eze",
    reporterEmail: "peter.eze@gmail.com",
    reason: "Prohibited Product",
    description:
      "The buyer believes this listing contains claims or products that may violate marketplace policies.",
    reportedAt: "Dec 04, 2026",
    status: "Pending",
    reportCount: 3,
  },
  {
    id: 4,
    productId: 110,
    productName: "Designer Sneakers",
    productImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    sku: "SHO-110",
    price: 28000,
    category: "Shoes",
    store: "Chika Footwear",
    seller: "Chika Nwosu",
    reporter: "David Obi",
    reporterEmail: "david.obi@gmail.com",
    reason: "Wrong Image",
    description:
      "The reporter claims the uploaded image is different from the actual product being sold.",
    reportedAt: "Dec 03, 2026",
    status: "Resolved",
    reportCount: 1,
  },
  {
    id: 5,
    productId: 115,
    productName: "Luxury Wristwatch",
    productImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    sku: "FAS-115",
    price: 55000,
    category: "Fashion",
    store: "Mary Collections",
    seller: "Mary Johnson",
    reporter: "Chika Paul",
    reporterEmail: "chika.paul@gmail.com",
    reason: "Other",
    description:
      "The reporter has raised concerns about the accuracy of the listing and requests an admin review.",
    reportedAt: "Dec 02, 2026",
    status: "Dismissed",
    reportCount: 1,
  },
];

type ReportAction = {
  report: ReportedProduct;
  action: "review" | "resolve" | "dismiss" | "suspend";
};

export default function ReportedProductsPage() {
  const [reports, setReports] = useState<ReportedProduct[]>(initialReports);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [reasonFilter, setReasonFilter] = useState("All");
  const [selectedReport, setSelectedReport] =
    useState<ReportedProduct | null>(null);
  const [action, setAction] = useState<ReportAction | null>(null);
  const [adminNote, setAdminNote] = useState("");
  const [notice, setNotice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 6;

  const reasons = useMemo(
    () => ["All", ...new Set(reports.map((report) => report.reason))],
    [reports]
  );

  const filteredReports = useMemo(() => {
    const query = search.toLowerCase().trim();

    return reports.filter((report) => {
      const matchesSearch =
        report.productName.toLowerCase().includes(query) ||
        report.store.toLowerCase().includes(query) ||
        report.seller.toLowerCase().includes(query) ||
        report.reporter.toLowerCase().includes(query) ||
        report.sku.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || report.status === statusFilter;

      const matchesReason =
        reasonFilter === "All" || report.reason === reasonFilter;

      return matchesSearch && matchesStatus && matchesReason;
    });
  }, [reports, search, statusFilter, reasonFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReports.length / perPage)
  );

  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const pendingCount = reports.filter(
    (report) => report.status === "Pending"
  ).length;

  const reviewingCount = reports.filter(
    (report) => report.status === "Under Review"
  ).length;

  const resolvedCount = reports.filter(
    (report) => report.status === "Resolved"
  ).length;

  const totalReports = reports.reduce(
    (sum, report) => sum + report.reportCount,
    0
  );

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function openAction(
    report: ReportedProduct,
    nextAction: ReportAction["action"]
  ) {
    setAction({ report, action: nextAction });
    setAdminNote("");
  }

  function executeAction() {
    if (!action) return;

    if (
      (action.action === "resolve" ||
        action.action === "dismiss" ||
        action.action === "suspend") &&
      !adminNote.trim()
    ) {
      setNotice("Please provide an admin note before continuing.");
      return;
    }

    const { report, action: actionType } = action;

    if (actionType === "review") {
      setReports((previous) =>
        previous.map((item) =>
          item.id === report.id
            ? { ...item, status: "Under Review" }
            : item
        )
      );

      setNotice(`${report.productName} is now under review.`);
    }

    if (actionType === "resolve") {
      setReports((previous) =>
        previous.map((item) =>
          item.id === report.id
            ? { ...item, status: "Resolved" }
            : item
        )
      );

      setNotice(`Report for ${report.productName} has been resolved.`);
    }

    if (actionType === "dismiss") {
      setReports((previous) =>
        previous.map((item) =>
          item.id === report.id
            ? { ...item, status: "Dismissed" }
            : item
        )
      );

      setNotice(`Report for ${report.productName} has been dismissed.`);
    }

    if (actionType === "suspend") {
      setReports((previous) =>
        previous.map((item) =>
          item.id === report.id
            ? { ...item, status: "Resolved" }
            : item
        )
      );

      setNotice(
        `${report.productName} has been flagged for suspension.`
      );
    }

    setAction(null);
    setSelectedReport(null);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Products</span>
          <span>/</span>
          <span className="text-blue-600">Reported Products</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Reported Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Investigate products reported by buyers and enforce marketplace policies.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <Flag size={21} className="text-red-600" />
            <div>
              <p className="text-lg font-bold text-red-700">
                {pendingCount + reviewingCount}
              </p>
              <p className="text-xs text-red-600">
                Require attention
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {notice}
          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Reports"
          value={totalReports.toString()}
          icon={<Flag size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Pending Reports"
          value={pendingCount.toString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Under Review"
          value={reviewingCount.toString()}
          icon={<Eye size={21} />}
          color="purple"
        />

        <SummaryCard
          title="Resolved Reports"
          value={resolvedCount.toString()}
          icon={<CheckCircle size={21} />}
          color="green"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Pending", "Under Review", "Resolved", "Dismissed"].map(
          (status) => (
            <button
              key={status}
              onClick={() => {
                setStatusFilter(status);
                setCurrentPage(1);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                statusFilter === status
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {status}
              <span className="ml-2 text-xs opacity-75">
                {status === "All"
                  ? reports.length
                  : reports.filter((report) => report.status === status).length}
              </span>
            </button>
          )
        )}
      </div>

      {/* Reports list */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Reported Product List
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredReports.length} reports found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search reports..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={reasonFilter}
                onChange={(event) => {
                  setReasonFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-56"
              >
                {reasons.map((reason) => (
                  <option key={reason} value={reason}>
                    {reason === "All" ? "All Report Reasons" : reason}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Reported By</th>
                <th className="px-5 py-4">Report Reason</th>
                <th className="px-5 py-4">Reports</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={report.productImage}
                        alt={report.productName}
                        className="h-12 w-12 rounded-lg border border-gray-100 object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {report.productName}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {report.store} · #{report.productId}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {report.reporter}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {report.reporterEmail}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
                      {report.reason}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                    {report.reportCount}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {report.reportedAt}
                  </td>

                  <td className="px-5 py-4">
                    <ReportStatusBadge status={report.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedReport(report)}
                        title="View report"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                      </button>

                      {report.status !== "Resolved" &&
                        report.status !== "Dismissed" && (
                          <button
                            onClick={() => openAction(report, "review")}
                            title="Start review"
                            className="rounded-lg border border-blue-200 p-2 text-blue-600 hover:bg-blue-50"
                          >
                            <ShieldAlert size={16} />
                          </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedReports.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <CheckCircle
                      size={28}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No reports found
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredReports.length === 0
                ? 0
                : (currentPage - 1) * perPage + 1}
              -
              {Math.min(currentPage * perPage, filteredReports.length)}
            </span>{" "}
            of {filteredReports.length} reports
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Report details */}
      {selectedReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedReport(null)}
        >
          <div
            className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Report Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Investigate the complaint and decide what action to take.
                </p>
              </div>

              <button
                onClick={() => setSelectedReport(null)}
                aria-label="Close report"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <img
                  src={selectedReport.productImage}
                  alt={selectedReport.productName}
                  className="h-20 w-20 rounded-xl object-cover"
                />

                <div className="min-w-0">
                  <h4 className="font-bold text-gray-900">
                    {selectedReport.productName}
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    {selectedReport.store}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {formatCurrency(selectedReport.price)}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
                  <AlertTriangle size={17} />
                  Report Complaint
                </div>
                <p className="mt-2 text-sm font-semibold text-red-700">
                  {selectedReport.reason}
                </p>
                <p className="mt-2 text-sm leading-6 text-red-700">
                  {selectedReport.description}
                </p>
              </div>

              <div className="space-y-4">
                <DetailRow
                  icon={<User size={17} />}
                  label="Reported By"
                  value={selectedReport.reporter}
                />
                <DetailRow
                  icon={<MessageSquare size={17} />}
                  label="Reporter Email"
                  value={selectedReport.reporterEmail}
                />
                <DetailRow
                  icon={<Store size={17} />}
                  label="Store"
                  value={selectedReport.store}
                />
                <DetailRow
                  icon={<User size={17} />}
                  label="Seller"
                  value={selectedReport.seller}
                />
                <DetailRow
                  icon={<Package size={17} />}
                  label="Product SKU"
                  value={selectedReport.sku}
                />
                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Reported Date"
                  value={selectedReport.reportedAt}
                />
                <DetailRow
                  icon={<Flag size={17} />}
                  label="Number of Reports"
                  value={selectedReport.reportCount.toString()}
                />
              </div>

              {selectedReport.status !== "Resolved" &&
                selectedReport.status !== "Dismissed" && (
                  <div className="grid grid-cols-1 gap-3 border-t border-gray-100 pt-5 sm:grid-cols-2">
                    <button
                      onClick={() => {
                        openAction(selectedReport, "dismiss");
                        setSelectedReport(null);
                      }}
                      className="rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Dismiss Report
                    </button>

                    <button
                      onClick={() => {
                        openAction(selectedReport, "suspend");
                        setSelectedReport(null);
                      }}
                      className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
                    >
                      <Ban size={16} />
                      Suspend Product
                    </button>
                  </div>
                )}

              {selectedReport.status === "Under Review" && (
                <button
                  onClick={() => {
                    openAction(selectedReport, "resolve");
                    setSelectedReport(null);
                  }}
                  className="w-full rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                >
                  Mark as Resolved
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Action confirmation */}
      {action && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertTriangle size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {action.action === "review"
                ? "Start product review?"
                : action.action === "resolve"
                  ? "Resolve this report?"
                  : action.action === "dismiss"
                    ? "Dismiss this report?"
                    : "Suspend this product?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Product:{" "}
              <span className="font-semibold text-gray-800">
                {action.report.productName}
              </span>
            </p>

            {action.action !== "review" && (
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Admin note / decision reason
                </label>
                <textarea
                  value={adminNote}
                  onChange={(event) => setAdminNote(event.target.value)}
                  rows={4}
                  placeholder="Record why you are taking this action..."
                  className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setAction(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={executeAction}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                  action.action === "dismiss"
                    ? "bg-gray-700 hover:bg-gray-800"
                    : action.action === "review"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : action.action === "resolve"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: "blue" | "orange" | "purple" | "green";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-2.5 ${colors[color]}`}>
          {icon}
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const styles: Record<ReportStatus, string> = {
    Pending: "bg-amber-50 text-amber-700",
    "Under Review": "bg-blue-50 text-blue-700",
    Resolved: "bg-green-50 text-green-700",
    Dismissed: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="truncate text-sm font-medium text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}
