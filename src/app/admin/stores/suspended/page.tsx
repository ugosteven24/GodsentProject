
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Store,
  Package,
  ShoppingBag,
  Ban,
  Eye,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  AlertTriangle,
  Filter,
  RotateCcw,
} from "lucide-react";

type SuspendedStore = {
  id: number;
  name: string;
  owner: string;
  email: string;
  phone: string;
  location: string;
  category: string;
  products: number;
  orders: number;
  totalSales: number;
  suspendedAt: string;
  reason: string;
  avatar: string;
};

const initialStores: SuspendedStore[] = [
  {
    id: 1,
    name: "Grace Fashion House",
    owner: "Grace Okoro",
    email: "grace.okoro@gmail.com",
    phone: "+234 803 111 2233",
    location: "Owerri, Imo State",
    category: "Fashion",
    products: 42,
    orders: 18,
    totalSales: 850000,
    suspendedAt: "Dec 02, 2026",
    reason: "Repeated customer complaints about products not matching descriptions.",
    avatar: "GF",
  },
  {
    id: 2,
    name: "DP Electronics",
    owner: "Daniel Peters",
    email: "daniel.peters@gmail.com",
    phone: "+234 806 222 3344",
    location: "Lagos, Lagos State",
    category: "Electronics",
    products: 67,
    orders: 31,
    totalSales: 2450000,
    suspendedAt: "Nov 28, 2026",
    reason: "Suspected sale of counterfeit electronic products.",
    avatar: "DP",
  },
  {
    id: 3,
    name: "Blessing Beauty Store",
    owner: "Blessing Eze",
    email: "blessing.eze@gmail.com",
    phone: "+234 807 333 4455",
    location: "Aba, Abia State",
    category: "Beauty",
    products: 29,
    orders: 12,
    totalSales: 430000,
    suspendedAt: "Nov 25, 2026",
    reason: "Multiple unresolved buyer complaints and failure to respond to support.",
    avatar: "BB",
  },
  {
    id: 4,
    name: "Uche Gadgets",
    owner: "Uche Emmanuel",
    email: "uche.emmanuel@gmail.com",
    phone: "+234 809 444 5566",
    location: "Enugu, Enugu State",
    category: "Electronics",
    products: 35,
    orders: 9,
    totalSales: 670000,
    suspendedAt: "Nov 21, 2026",
    reason: "Violation of Sellora marketplace product listing policies.",
    avatar: "UG",
  },
];

export default function SuspendedStoresPage() {
  const [stores, setStores] = useState<SuspendedStore[]>(initialStores);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedStore, setSelectedStore] =
    useState<SuspendedStore | null>(null);
  const [confirmStore, setConfirmStore] =
    useState<SuspendedStore | null>(null);
  const [notice, setNotice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 5;

  const categories = useMemo(
    () => ["All", ...new Set(stores.map((store) => store.category))],
    [stores]
  );

  const filteredStores = useMemo(() => {
    const query = search.toLowerCase().trim();

    return stores.filter((store) => {
      const matchesSearch =
        store.name.toLowerCase().includes(query) ||
        store.owner.toLowerCase().includes(query) ||
        store.email.toLowerCase().includes(query) ||
        store.location.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" ||
        store.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [stores, search, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStores.length / perPage)
  );

  const paginatedStores = filteredStores.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalProducts = stores.reduce(
    (sum, store) => sum + store.products,
    0
  );

  const totalOrders = stores.reduce(
    (sum, store) => sum + store.orders,
    0
  );

  function reactivateStore() {
    if (!confirmStore) return;

    const storeName = confirmStore.name;

    setStores((previous) =>
      previous.filter((store) => store.id !== confirmStore.id)
    );

    setConfirmStore(null);
    setSelectedStore(null);
    setCurrentPage(1);
    setNotice(`${storeName} has been reactivated.`);
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Stores</span>
          <span>/</span>
          <span className="text-blue-600">Suspended Stores</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Suspended Stores
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage stores that have been suspended for violating platform policies.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <Ban size={21} className="text-red-600" />

            <div>
              <p className="text-lg font-bold text-red-700">
                {stores.length}
              </p>
              <p className="text-xs text-red-600">
                Suspended stores
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm text-green-700">
            <CheckCircle size={17} />
            {notice}
          </div>

          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
            className="rounded p-1 hover:bg-green-100"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Suspended Stores"
          value={stores.length.toString()}
          icon={<Ban size={21} />}
          color="red"
        />

        <SummaryCard
          title="Affected Products"
          value={totalProducts.toString()}
          icon={<Package size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Previous Orders"
          value={totalOrders.toString()}
          icon={<ShoppingBag size={21} />}
          color="blue"
        />
      </div>

      {/* Stores table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Suspended Store List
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
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search stores..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <select
                value={categoryFilter}
                onChange={(event) => {
                  setCategoryFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-48"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Store</th>
                <th className="px-5 py-4">Owner</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Suspended Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedStores.map((store) => (
                <tr
                  key={store.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-sm font-bold text-red-600">
                        {store.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {store.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          ID: #{store.id.toString().padStart(4, "0")}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {store.owner}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {store.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600">
                      {store.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {store.products}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {store.suspendedAt}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      Suspended
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedStore(store)}
                        title="View details"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => setConfirmStore(store)}
                        title="Reactivate store"
                        className="flex items-center gap-1.5 rounded-lg border border-green-200 px-3 py-2 text-xs font-medium text-green-700 hover:bg-green-50"
                      >
                        <RotateCcw size={14} />
                        Reactivate
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedStores.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Store size={22} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No suspended stores found
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Try changing your search or category filter.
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
                : (currentPage - 1) * perPage + 1}
              -
              {Math.min(currentPage * perPage, filteredStores.length)}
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

      {/* Store details modal */}
      {selectedStore && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedStore(null)}
        >
          <div
            className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Suspended Store Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Review store information and suspension reason.
                </p>
              </div>

              <button
                onClick={() => setSelectedStore(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-red-50 text-lg font-bold text-red-600">
                  {selectedStore.avatar}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedStore.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedStore.category}
                  </p>

                  <span className="mt-2 inline-flex rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                    Suspended
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
                  <AlertTriangle size={17} />
                  Suspension Reason
                </div>

                <p className="mt-2 text-sm leading-6 text-red-700">
                  {selectedStore.reason}
                </p>

                <p className="mt-3 text-xs text-red-600">
                  Suspended on {selectedStore.suspendedAt}
                </p>
              </div>

              <div className="space-y-4">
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
                  icon={<Package size={17} />}
                  label="Products"
                  value={selectedStore.products.toString()}
                />

                <DetailRow
                  icon={<ShoppingBag size={17} />}
                  label="Previous Orders"
                  value={selectedStore.orders.toString()}
                />

                <DetailRow
                  icon={<ShoppingBag size={17} />}
                  label="Historical Sales"
                  value={formatCurrency(selectedStore.totalSales)}
                />
              </div>

              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => setConfirmStore(selectedStore)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                >
                  <RotateCcw size={16} />
                  Reactivate Store
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reactivation confirmation */}
      {confirmStore && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <RotateCcw size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Reactivate this store?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to reactivate{" "}
              <span className="font-semibold text-gray-800">
                {confirmStore.name}
              </span>
              . The store will be eligible to operate on Sellora again.
            </p>

            <p className="mt-3 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-700">
              Only reactivate after reviewing the original suspension reason
              and confirming that the issue has been resolved.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmStore(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={reactivateStore}
                className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
              >
                Confirm Reactivation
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
  color: "red" | "orange" | "blue";
}) {
  const colors = {
    red: "bg-red-50 text-red-600",
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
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
