
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  ShoppingBag,
  UserCheck,
  UserX,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Filter,
  Download,
} from "lucide-react";

type BuyerStatus = "Active" | "Suspended" | "Pending";

type Buyer = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: BuyerStatus;
  location: string;
  joinedAt: string;
  orders: number;
  totalSpent: number;
  avatar: string;
};

const initialBuyers: Buyer[] = [
  {
    id: 1,
    name: "John Okafor",
    email: "john.okafor@gmail.com",
    phone: "+234 803 123 4567",
    status: "Active",
    location: "Owerri, Imo State",
    joinedAt: "Dec 02, 2026",
    orders: 12,
    totalSpent: 285000,
    avatar: "JO",
  },
  {
    id: 2,
    name: "David Nwachukwu",
    email: "david.n@gmail.com",
    phone: "+234 809 345 6789",
    status: "Suspended",
    location: "Port Harcourt, Rivers State",
    joinedAt: "Nov 25, 2026",
    orders: 3,
    totalSpent: 75000,
    avatar: "DN",
  },
  {
    id: 3,
    name: "Samuel Chukwu",
    email: "samuel.c@gmail.com",
    phone: "+234 807 567 8901",
    status: "Active",
    location: "Abuja, FCT",
    joinedAt: "Nov 20, 2026",
    orders: 7,
    totalSpent: 142000,
    avatar: "SC",
  },
  {
    id: 4,
    name: "Peter Williams",
    email: "peter.w@gmail.com",
    phone: "+234 801 789 0123",
    status: "Pending",
    location: "Uyo, Akwa Ibom",
    joinedAt: "Nov 15, 2026",
    orders: 0,
    totalSpent: 0,
    avatar: "PW",
  },
  {
    id: 5,
    name: "Michael Eze",
    email: "michael.eze@gmail.com",
    phone: "+234 802 111 2233",
    status: "Active",
    location: "Enugu, Enugu State",
    joinedAt: "Nov 12, 2026",
    orders: 18,
    totalSpent: 520000,
    avatar: "ME",
  },
  {
    id: 6,
    name: "Chidinma Obi",
    email: "chidinma.obi@gmail.com",
    phone: "+234 805 222 3344",
    status: "Active",
    location: "Asaba, Delta State",
    joinedAt: "Nov 10, 2026",
    orders: 5,
    totalSpent: 98000,
    avatar: "CO",
  },
  {
    id: 7,
    name: "Emeka Johnson",
    email: "emeka.j@gmail.com",
    phone: "+234 806 333 4455",
    status: "Suspended",
    location: "Lagos, Lagos State",
    joinedAt: "Nov 08, 2026",
    orders: 2,
    totalSpent: 45000,
    avatar: "EJ",
  },
  {
    id: 8,
    name: "Ngozi Peter",
    email: "ngozi.peter@gmail.com",
    phone: "+234 807 444 5566",
    status: "Active",
    location: "Aba, Abia State",
    joinedAt: "Nov 05, 2026",
    orders: 9,
    totalSpent: 198000,
    avatar: "NP",
  },
];

type StatusFilter = "All" | BuyerStatus;

export default function BuyersPage() {
  const [buyers, setBuyers] = useState<Buyer[]>(initialBuyers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedBuyer, setSelectedBuyer] = useState<Buyer | null>(null);
  const [menuBuyerId, setMenuBuyerId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const buyersPerPage = 6;

  const stats = useMemo(() => {
    const totalSpent = buyers.reduce(
      (sum, buyer) => sum + buyer.totalSpent,
      0
    );

    return {
      total: buyers.length,
      active: buyers.filter((buyer) => buyer.status === "Active").length,
      suspended: buyers.filter(
        (buyer) => buyer.status === "Suspended"
      ).length,
      orders: buyers.reduce((sum, buyer) => sum + buyer.orders, 0),
      totalSpent,
    };
  }, [buyers]);

  const filteredBuyers = useMemo(() => {
    return buyers.filter((buyer) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        buyer.name.toLowerCase().includes(searchValue) ||
        buyer.email.toLowerCase().includes(searchValue) ||
        buyer.phone.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || buyer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [buyers, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredBuyers.length / buyersPerPage)
  );

  const paginatedBuyers = filteredBuyers.slice(
    (currentPage - 1) * buyersPerPage,
    currentPage * buyersPerPage
  );

  function changeStatus(status: StatusFilter) {
    setStatusFilter(status);
    setCurrentPage(1);
  }

  function toggleBuyerStatus(buyerId: number) {
    setBuyers((previous) =>
      previous.map((buyer) =>
        buyer.id === buyerId
          ? {
              ...buyer,
              status:
                buyer.status === "Suspended" ? "Active" : "Suspended",
            }
          : buyer
      )
    );

    setSelectedBuyer((previous) => {
      if (!previous || previous.id !== buyerId) return previous;

      return {
        ...previous,
        status:
          previous.status === "Suspended" ? "Active" : "Suspended",
      };
    });

    setMenuBuyerId(null);
  }

  function getStatusStyle(status: BuyerStatus) {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700";
      case "Suspended":
        return "bg-red-50 text-red-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
    }
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function exportBuyers() {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Status",
      "Location",
      "Joined",
      "Orders",
      "Total Spent",
    ];

    const rows = filteredBuyers.map((buyer) => [
      buyer.name,
      buyer.email,
      buyer.phone,
      buyer.status,
      buyer.location,
      buyer.joinedAt,
      buyer.orders,
      buyer.totalSpent,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sellora-buyers.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
            <span>Users</span>
            <span>/</span>
            <span className="text-blue-600">Buyers</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Buyers
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage customer accounts and monitor buyer activity.
          </p>
        </div>

        <button
          onClick={exportBuyers}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export Buyers
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Buyers"
          value={stats.total.toLocaleString()}
          icon={<Users size={21} />}
          color="blue"
        />

        <StatCard
          title="Active Buyers"
          value={stats.active.toLocaleString()}
          icon={<UserCheck size={21} />}
          color="green"
        />

        <StatCard
          title="Suspended Buyers"
          value={stats.suspended.toLocaleString()}
          icon={<UserX size={21} />}
          color="red"
        />

        <StatCard
          title="Total Orders"
          value={stats.orders.toLocaleString()}
          icon={<ShoppingBag size={21} />}
          color="purple"
        />
      </div>

      {/* Spending overview */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <p className="text-sm font-medium text-gray-500">
          Total Buyer Spending
        </p>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {formatCurrency(stats.totalSpent)}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Combined spending in this sample dataset
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <ShoppingBag size={17} />
            {stats.orders} recorded orders
          </div>
        </div>
      </div>

      {/* Buyers table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Filters */}
        <div className="space-y-4 border-b border-gray-100 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">
                All Buyers
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredBuyers.length} buyers found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search buyers..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    changeStatus(event.target.value as StatusFilter)
                  }
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-40"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
          </div>

          {/* Status tabs */}
          <div className="flex gap-5 overflow-x-auto">
            {(["All", "Active", "Pending", "Suspended"] as StatusFilter[]).map(
              (status) => {
                const active = statusFilter === status;

                return (
                  <button
                    key={status}
                    onClick={() => changeStatus(status)}
                    className={`relative whitespace-nowrap pb-2 text-sm font-medium ${
                      active
                        ? "text-blue-600"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {status === "All" ? "All Buyers" : status}

                    {active && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-blue-600" />
                    )}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Buyer</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Total Spent</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedBuyers.map((buyer) => (
                <tr
                  key={buyer.id}
                  className="transition hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                        {buyer.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {buyer.name}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {buyer.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {buyer.location}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {buyer.orders}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(buyer.totalSpent)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {buyer.joinedAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        buyer.status
                      )}`}
                    >
                      {buyer.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() =>
                          setMenuBuyerId(
                            menuBuyerId === buyer.id ? null : buyer.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label={`Actions for ${buyer.name}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {menuBuyerId === buyer.id && (
                        <>
                          <button
                            aria-label="Close actions menu"
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setMenuBuyerId(null)}
                          />

                          <div className="absolute right-0 top-10 z-20 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedBuyer(buyer);
                                setMenuBuyerId(null);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={16} />
                              View Details
                            </button>

                            <button
                              onClick={() => toggleBuyerStatus(buyer.id)}
                              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-gray-50 ${
                                buyer.status === "Suspended"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {buyer.status === "Suspended" ? (
                                <CheckCircle size={16} />
                              ) : (
                                <Ban size={16} />
                              )}

                              {buyer.status === "Suspended"
                                ? "Activate Buyer"
                                : "Suspend Buyer"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedBuyers.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Users size={22} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No buyers found
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Try another search term or filter.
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
              {filteredBuyers.length === 0
                ? 0
                : (currentPage - 1) * buyersPerPage + 1}
              -
              {Math.min(
                currentPage * buyersPerPage,
                filteredBuyers.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredBuyers.length}
            </span>{" "}
            buyers
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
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
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Buyer details modal */}
      {selectedBuyer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedBuyer(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Buyer Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Customer account information
                </p>
              </div>

              <button
                onClick={() => setSelectedBuyer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-lg font-bold text-blue-600">
                  {selectedBuyer.avatar}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedBuyer.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">Buyer account</p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                      selectedBuyer.status
                    )}`}
                  >
                    {selectedBuyer.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <DetailRow
                  icon={<Mail size={17} />}
                  label="Email Address"
                  value={selectedBuyer.email}
                />

                <DetailRow
                  icon={<Phone size={17} />}
                  label="Phone Number"
                  value={selectedBuyer.phone}
                />

                <DetailRow
                  icon={<MapPin size={17} />}
                  label="Location"
                  value={selectedBuyer.location}
                />

                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Date Joined"
                  value={selectedBuyer.joinedAt}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {selectedBuyer.orders}
                  </p>
                </div>

                <div className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">Total Spent</p>
                  <p className="mt-1 text-xl font-bold text-gray-900">
                    {formatCurrency(selectedBuyer.totalSpent)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setSelectedBuyer(null)}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>

                <button
                  onClick={() => toggleBuyerStatus(selectedBuyer.id)}
                  className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                    selectedBuyer.status === "Suspended"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {selectedBuyer.status === "Suspended"
                    ? "Activate Buyer"
                    : "Suspend Buyer"}
                </button>
              </div>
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
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "red" | "purple";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    purple: "bg-purple-50 text-purple-600",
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
