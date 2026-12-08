
"use client";

import { useMemo, useState } from "react";
import {
  Store,
  Search,
  CheckCircle,
  Clock,
  Ban,
  Package,
  ShoppingBag,
  Wallet,
  MoreHorizontal,
  Eye,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CalendarDays,
  Mail,
  Phone,
  Filter,
  Download,
  ExternalLink,
} from "lucide-react";

type StoreStatus = "Approved" | "Pending" | "Suspended" | "Rejected";

type StoreData = {
  id: number;
  name: string;
  slug: string;
  owner: string;
  email: string;
  phone: string;
  location: string;
  category: string;
  status: StoreStatus;
  products: number;
  orders: number;
  totalSales: number;
  joinedAt: string;
  avatar: string;
};

const initialStores: StoreData[] = [
  {
    id: 1,
    name: "Grace Fashion House",
    slug: "grace-fashion-house",
    owner: "Grace Eze",
    email: "grace.eze@gmail.com",
    phone: "+234 806 234 5678",
    location: "Enugu, Enugu State",
    category: "Fashion",
    status: "Approved",
    products: 45,
    orders: 83,
    totalSales: 2450000,
    joinedAt: "Nov 28, 2026",
    avatar: "GF",
  },
  {
    id: 2,
    name: "Mary Collections",
    slug: "mary-collections",
    owner: "Mary Johnson",
    email: "mary.johnson@gmail.com",
    phone: "+234 802 456 7890",
    location: "Lagos, Lagos State",
    category: "Fashion",
    status: "Pending",
    products: 8,
    orders: 0,
    totalSales: 0,
    joinedAt: "Nov 22, 2026",
    avatar: "MC",
  },
  {
    id: 3,
    name: "Blessing Beauty Store",
    slug: "blessing-beauty-store",
    owner: "Blessing Obi",
    email: "blessing.obi@gmail.com",
    phone: "+234 805 678 9012",
    location: "Asaba, Delta State",
    category: "Beauty",
    status: "Approved",
    products: 29,
    orders: 56,
    totalSales: 1680000,
    joinedAt: "Nov 18, 2026",
    avatar: "BB",
  },
  {
    id: 4,
    name: "Esther Home Essentials",
    slug: "esther-home-essentials",
    owner: "Esther Okoro",
    email: "esther.okoro@gmail.com",
    phone: "+234 804 890 1234",
    location: "Owerri, Imo State",
    category: "Home & Living",
    status: "Suspended",
    products: 16,
    orders: 21,
    totalSales: 735000,
    joinedAt: "Nov 12, 2026",
    avatar: "EH",
  },
  {
    id: 5,
    name: "DP Electronics",
    slug: "dp-electronics",
    owner: "Daniel Peter",
    email: "daniel.peter@gmail.com",
    phone: "+234 803 111 2233",
    location: "Port Harcourt, Rivers State",
    category: "Electronics",
    status: "Approved",
    products: 62,
    orders: 104,
    totalSales: 5800000,
    joinedAt: "Nov 10, 2026",
    avatar: "DP",
  },
  {
    id: 6,
    name: "Chika Footwear",
    slug: "chika-footwear",
    owner: "Chika Nwosu",
    email: "chika.nwosu@gmail.com",
    phone: "+234 807 222 3344",
    location: "Aba, Abia State",
    category: "Shoes",
    status: "Pending",
    products: 12,
    orders: 0,
    totalSales: 0,
    joinedAt: "Nov 08, 2026",
    avatar: "CF",
  },
  {
    id: 7,
    name: "Ifeoma Lifestyle",
    slug: "ifeoma-lifestyle",
    owner: "Ifeoma Williams",
    email: "ifeoma.w@gmail.com",
    phone: "+234 808 333 4455",
    location: "Abuja, FCT",
    category: "Lifestyle",
    status: "Approved",
    products: 37,
    orders: 49,
    totalSales: 1920000,
    joinedAt: "Nov 05, 2026",
    avatar: "IL",
  },
  {
    id: 8,
    name: "Uche Gadgets",
    slug: "uche-gadgets",
    owner: "Emmanuel Uche",
    email: "emmanuel.uche@gmail.com",
    phone: "+234 809 444 5566",
    location: "Uyo, Akwa Ibom",
    category: "Electronics",
    status: "Rejected",
    products: 5,
    orders: 2,
    totalSales: 85000,
    joinedAt: "Nov 02, 2026",
    avatar: "UG",
  },
];

type StatusFilter = "All" | StoreStatus;

export default function StoresPage() {
  const [stores, setStores] = useState<StoreData[]>(initialStores);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedStore, setSelectedStore] = useState<StoreData | null>(null);
  const [menuStoreId, setMenuStoreId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const storesPerPage = 6;

  const stats = useMemo(() => {
    return {
      total: stores.length,
      approved: stores.filter((store) => store.status === "Approved").length,
      pending: stores.filter((store) => store.status === "Pending").length,
      suspended: stores.filter((store) => store.status === "Suspended").length,
      products: stores.reduce((sum, store) => sum + store.products, 0),
      orders: stores.reduce((sum, store) => sum + store.orders, 0),
      sales: stores.reduce((sum, store) => sum + store.totalSales, 0),
    };
  }, [stores]);

  const categories = useMemo(
    () => ["All", ...new Set(stores.map((store) => store.category))],
    [stores]
  );

  const filteredStores = useMemo(() => {
    return stores.filter((store) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        store.name.toLowerCase().includes(searchValue) ||
        store.owner.toLowerCase().includes(searchValue) ||
        store.email.toLowerCase().includes(searchValue) ||
        store.location.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || store.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || store.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [stores, search, statusFilter, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStores.length / storesPerPage)
  );

  const paginatedStores = filteredStores.slice(
    (currentPage - 1) * storesPerPage,
    currentPage * storesPerPage
  );

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function getStatusStyle(status: StoreStatus) {
    switch (status) {
      case "Approved":
        return "bg-green-50 text-green-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
      case "Suspended":
        return "bg-red-50 text-red-700";
      case "Rejected":
        return "bg-gray-100 text-gray-600";
    }
  }

  function updateStoreStatus(storeId: number, status: StoreStatus) {
    setStores((previous) =>
      previous.map((store) =>
        store.id === storeId ? { ...store, status } : store
      )
    );

    setSelectedStore((previous) =>
      previous?.id === storeId ? { ...previous, status } : previous
    );

    setMenuStoreId(null);
  }

  function exportStores() {
    const headers = [
      "Store",
      "Owner",
      "Email",
      "Phone",
      "Category",
      "Location",
      "Status",
      "Products",
      "Orders",
      "Total Sales",
    ];

    const rows = filteredStores.map((store) => [
      store.name,
      store.owner,
      store.email,
      store.phone,
      store.category,
      store.location,
      store.status,
      store.products,
      store.orders,
      store.totalSales,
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
    link.download = "sellora-stores.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Stores
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage registered stores, review applications and monitor store activity.
          </p>
        </div>

        <button
          onClick={exportStores}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export Stores
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Stores"
          value={stats.total.toLocaleString()}
          icon={<Store size={21} />}
          color="blue"
        />

        <StatCard
          title="Approved Stores"
          value={stats.approved.toLocaleString()}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <StatCard
          title="Pending Approval"
          value={stats.pending.toLocaleString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <StatCard
          title="Suspended Stores"
          value={stats.suspended.toLocaleString()}
          icon={<Ban size={21} />}
          color="red"
        />
      </div>

      {/* Store performance */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Products"
          value={stats.products.toLocaleString()}
          icon={<Package size={20} />}
        />

        <SummaryCard
          title="Total Orders"
          value={stats.orders.toLocaleString()}
          icon={<ShoppingBag size={20} />}
        />

        <SummaryCard
          title="Combined Sales"
          value={formatCurrency(stats.sales)}
          icon={<Wallet size={20} />}
        />
      </div>

      {/* Stores table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Filters */}
        <div className="space-y-4 border-b border-gray-100 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">
                All Stores
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredStores.length} stores found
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
                  placeholder="Search stores or owners..."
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
                  onChange={(event) => {
                    setStatusFilter(event.target.value as StatusFilter);
                    setCurrentPage(1);
                  }}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-40"
                >
                  <option value="All">All Status</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <select
                value={categoryFilter}
                onChange={(event) => {
                  setCategoryFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-44"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Status tabs */}
          <div className="flex gap-5 overflow-x-auto">
            {(["All", "Approved", "Pending", "Suspended", "Rejected"] as StatusFilter[]).map(
              (status) => {
                const active = statusFilter === status;

                return (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setCurrentPage(1);
                    }}
                    className={`relative whitespace-nowrap pb-2 text-sm font-medium ${
                      active
                        ? "text-blue-600"
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {status === "All" ? "All Stores" : status}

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
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Store</th>
                <th className="px-5 py-4">Owner</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Total Sales</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedStores.map((store) => (
                <tr
                  key={store.id}
                  className="transition hover:bg-gray-50/70"
                >
                  {/* Store */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                        {store.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {store.name}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-400">
                          /{store.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Owner */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {store.owner}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-500">
                      {store.email}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {store.category}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {store.products}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {store.orders}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(store.totalSales)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        store.status
                      )}`}
                    >
                      {store.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() =>
                          setMenuStoreId(
                            menuStoreId === store.id ? null : store.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label={`Actions for ${store.name}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {menuStoreId === store.id && (
                        <>
                          <button
                            aria-label="Close actions menu"
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setMenuStoreId(null)}
                          />

                          <div className="absolute right-0 top-10 z-20 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedStore(store);
                                setMenuStoreId(null);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={16} />
                              View Details
                            </button>

                            {store.status !== "Approved" && (
                              <button
                                onClick={() =>
                                  updateStoreStatus(store.id, "Approved")
                                }
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-green-600 hover:bg-gray-50"
                              >
                                <Check size={16} />
                                Approve Store
                              </button>
                            )}

                            {store.status !== "Rejected" && (
                              <button
                                onClick={() =>
                                  updateStoreStatus(store.id, "Rejected")
                                }
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-gray-50"
                              >
                                <X size={16} />
                                Reject Store
                              </button>
                            )}

                            {store.status !== "Suspended" && (
                              <button
                                onClick={() =>
                                  updateStoreStatus(store.id, "Suspended")
                                }
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-gray-50"
                              >
                                <Ban size={16} />
                                Suspend Store
                              </button>
                            )}

                            {store.status === "Suspended" && (
                              <button
                                onClick={() =>
                                  updateStoreStatus(store.id, "Approved")
                                }
                                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-green-600 hover:bg-gray-50"
                              >
                                <CheckCircle size={16} />
                                Reactivate Store
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedStores.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Store size={22} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No stores found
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
              {filteredStores.length === 0
                ? 0
                : (currentPage - 1) * storesPerPage + 1}
              -
              {Math.min(
                currentPage * storesPerPage,
                filteredStores.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredStores.length}
            </span>{" "}
            stores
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

      {/* Store details modal */}
      {selectedStore && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedStore(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Store Details
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Store and owner information
                </p>
              </div>

              <button
                onClick={() => setSelectedStore(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                  {selectedStore.avatar}
                </div>

                <div className="min-w-0">
                  <h4 className="truncate text-lg font-bold text-gray-900">
                    {selectedStore.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedStore.category}
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                      selectedStore.status
                    )}`}
                  >
                    {selectedStore.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <DetailRow
                  icon={<Store size={17} />}
                  label="Store Owner"
                  value={selectedStore.owner}
                />

                <DetailRow
                  icon={<Mail size={17} />}
                  label="Email Address"
                  value={selectedStore.email}
                />

                <DetailRow
                  icon={<Phone size={17} />}
                  label="Phone Number"
                  value={selectedStore.phone}
                />

                <DetailRow
                  icon={<MapPin size={17} />}
                  label="Location"
                  value={selectedStore.location}
                />

                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Registration Date"
                  value={selectedStore.joinedAt}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <MetricCard
                  label="Products"
                  value={selectedStore.products.toString()}
                />

                <MetricCard
                  label="Orders"
                  value={selectedStore.orders.toString()}
                />

                <MetricCard
                  label="Total Sales"
                  value={formatCurrency(selectedStore.totalSales)}
                />
              </div>

              <div className="mt-6 space-y-3">
                {selectedStore.status === "Pending" && (
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        updateStoreStatus(selectedStore.id, "Approved")
                      }
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                    >
                      Approve Store
                    </button>

                    <button
                      onClick={() =>
                        updateStoreStatus(selectedStore.id, "Rejected")
                      }
                      className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Reject Store
                    </button>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedStore(null)}
                    className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>

                  {selectedStore.status !== "Suspended" ? (
                    <button
                      onClick={() =>
                        updateStoreStatus(selectedStore.id, "Suspended")
                      }
                      className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Suspend Store
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        updateStoreStatus(selectedStore.id, "Approved")
                      }
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                    >
                      Reactivate Store
                    </button>
                  )}
                </div>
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
  color: "blue" | "green" | "orange" | "red";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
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

function SummaryCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-5">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-2 text-xl font-bold text-gray-900">{value}</p>
      </div>

      <div className="rounded-lg bg-gray-100 p-3 text-gray-600">
        {icon}
      </div>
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

function MetricCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 text-base font-bold text-gray-900">{value}</p>
    </div>
  );
}
