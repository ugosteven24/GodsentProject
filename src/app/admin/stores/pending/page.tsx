
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Clock,
  Store,
  Package,
  Eye,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  FileText,
  Filter,
} from "lucide-react";

type PendingStore = {
  id: number;
  name: string;
  slug: string;
  owner: string;
  email: string;
  phone: string;
  location: string;
  category: string;
  description: string;
  products: number;
  joinedAt: string;
  avatar: string;
};

const initialPendingStores: PendingStore[] = [
  {
    id: 1,
    name: "Mary Collections",
    slug: "mary-collections",
    owner: "Mary Johnson",
    email: "mary.johnson@gmail.com",
    phone: "+234 802 456 7890",
    location: "Lagos, Lagos State",
    category: "Fashion",
    description:
      "A fashion store offering quality women's clothing, handbags and accessories.",
    products: 8,
    joinedAt: "Nov 22, 2026",
    avatar: "MC",
  },
  {
    id: 2,
    name: "Chika Footwear",
    slug: "chika-footwear",
    owner: "Chika Nwosu",
    email: "chika.nwosu@gmail.com",
    phone: "+234 807 222 3344",
    location: "Aba, Abia State",
    category: "Shoes",
    description:
      "Affordable footwear for men, women and children.",
    products: 12,
    joinedAt: "Nov 20, 2026",
    avatar: "CF",
  },
  {
    id: 3,
    name: "Urban Tech Hub",
    slug: "urban-tech-hub",
    owner: "Samuel Okafor",
    email: "samuel.okafor@gmail.com",
    phone: "+234 803 555 6677",
    location: "Port Harcourt, Rivers State",
    category: "Electronics",
    description:
      "Sales of smartphones, laptops, accessories and other electronic devices.",
    products: 24,
    joinedAt: "Nov 18, 2026",
    avatar: "UT",
  },
  {
    id: 4,
    name: "Nneka Beauty World",
    slug: "nneka-beauty-world",
    owner: "Nneka Eze",
    email: "nneka.eze@gmail.com",
    phone: "+234 806 777 8899",
    location: "Owerri, Imo State",
    category: "Beauty",
    description:
      "Beauty products, skincare, cosmetics and personal care items.",
    products: 15,
    joinedAt: "Nov 16, 2026",
    avatar: "NB",
  },
  {
    id: 5,
    name: "Home Comfort NG",
    slug: "home-comfort-ng",
    owner: "David James",
    email: "david.james@gmail.com",
    phone: "+234 809 123 4567",
    location: "Abuja, FCT",
    category: "Home & Living",
    description:
      "Home furniture, kitchen essentials and household accessories.",
    products: 6,
    joinedAt: "Nov 14, 2026",
    avatar: "HC",
  },
];

type Decision = {
  store: PendingStore;
  action: "approve" | "reject";
};

export default function PendingStoresPage() {
  const [stores, setStores] = useState<PendingStore[]>(
    initialPendingStores
  );
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedStore, setSelectedStore] =
    useState<PendingStore | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [reason, setReason] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [notice, setNotice] = useState("");

  const perPage = 5;

  const categories = useMemo(
    () => ["All", ...new Set(stores.map((store) => store.category))],
    [stores]
  );

  const filteredStores = useMemo(() => {
    const value = search.toLowerCase().trim();

    return stores.filter((store) => {
      const matchesSearch =
        store.name.toLowerCase().includes(value) ||
        store.owner.toLowerCase().includes(value) ||
        store.email.toLowerCase().includes(value) ||
        store.location.toLowerCase().includes(value);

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

  function openDecision(
    store: PendingStore,
    action: "approve" | "reject"
  ) {
    setDecision({ store, action });
    setReason("");
  }

  function confirmDecision() {
    if (!decision) return;

    if (decision.action === "reject" && !reason.trim()) {
      setNotice("Please provide a rejection reason.");
      return;
    }

    const { store, action } = decision;

    setStores((previous) =>
      previous.filter((item) => item.id !== store.id)
    );

    setSelectedStore(null);
    setDecision(null);
    setNotice(
      action === "approve"
        ? `${store.name} has been approved.`
        : `${store.name} has been rejected.`
    );

    setCurrentPage(1);
  }

  function closeNotice() {
    setNotice("");
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Stores</span>
          <span>/</span>
          <span className="text-blue-600">Pending Approval</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Pending Stores
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review store applications before allowing sellers to operate.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
            <Clock size={19} className="text-amber-600" />
            <div>
              <p className="text-lg font-bold text-amber-700">
                {stores.length}
              </p>
              <p className="text-xs text-amber-700">
                Awaiting review
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Pending Applications"
          value={stores.length.toString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Products Submitted"
          value={stores
            .reduce((sum, store) => sum + store.products, 0)
            .toString()}
          icon={<Package size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Store Categories"
          value={(categories.length - 1).toString()}
          icon={<Store size={21} />}
          color="purple"
        />
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
          <p className="text-sm text-blue-700">{notice}</p>

          <button
            onClick={closeNotice}
            className="rounded p-1 text-blue-700 hover:bg-blue-100"
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Applications */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Store Applications
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {filteredStores.length} applications found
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
                placeholder="Search applications..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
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
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-48"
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

        {/* Application cards */}
        <div className="divide-y divide-gray-100">
          {paginatedStores.map((store) => (
            <div
              key={store.id}
              className="p-5 transition hover:bg-gray-50/60"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                    {store.avatar}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900">
                        {store.name}
                      </h3>

                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                        Pending
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                      Owned by {store.owner}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <Package size={14} />
                        {store.products} products
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {store.location}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        Submitted {store.joinedAt}
                      </span>
                    </div>

                    <p className="mt-3 text-xs text-gray-500">
                      Category:{" "}
                      <span className="font-medium text-gray-700">
                        {store.category}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:shrink-0">
                  <button
                    onClick={() => setSelectedStore(store)}
                    className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Eye size={16} />
                    Review
                  </button>

                  <button
                    onClick={() => openDecision(store, "approve")}
                    className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-3.5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>

                  <button
                    onClick={() => openDecision(store, "reject")}
                    className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}

          {paginatedStores.length === 0 && (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <CheckCircle size={22} />
              </div>

              <p className="mt-3 text-sm font-semibold text-gray-800">
                No pending applications
              </p>

              <p className="mt-1 text-xs text-gray-500">
                There are no stores matching your search.
              </p>
            </div>
          )}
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
            applications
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

      {/* Review modal */}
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
                  Review Store Application
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Check the store information before making a decision.
                </p>
              </div>

              <button
                onClick={() => setSelectedStore(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close review"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
                  {selectedStore.avatar}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedStore.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedStore.category}
                  </p>

                  <span className="mt-2 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                    Awaiting approval
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <FileText size={17} />
                  Store Description
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedStore.description}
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
                  icon={<CalendarDays size={17} />}
                  label="Application Date"
                  value={selectedStore.joinedAt}
                />

                <DetailRow
                  icon={<Package size={17} />}
                  label="Products Submitted"
                  value={selectedStore.products.toString()}
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  onClick={() => {
                    openDecision(selectedStore, "reject");
                    setSelectedStore(null);
                  }}
                  className="flex-1 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Reject Application
                </button>

                <button
                  onClick={() => {
                    openDecision(selectedStore, "approve");
                    setSelectedStore(null);
                  }}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                >
                  Approve Store
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Approval/rejection confirmation */}
      {decision && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                decision.action === "approve"
                  ? "bg-green-50 text-green-600"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {decision.action === "approve" ? (
                <CheckCircle size={24} />
              ) : (
                <XCircle size={24} />
              )}
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {decision.action === "approve"
                ? "Approve this store?"
                : "Reject this application?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {decision.action === "approve"
                ? `You are about to approve ${decision.store.name}. The store will be eligible to operate on Sellora.`
                : `You are about to reject ${decision.store.name}. Provide a reason so the applicant understands the decision.`}
            </p>

            {decision.action === "reject" && (
              <div className="mt-4">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Rejection reason
                </label>

                <textarea
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
                  rows={4}
                  placeholder="Explain why this store application is being rejected..."
                  className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDecision(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={confirmDecision}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                  decision.action === "approve"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirm{" "}
                {decision.action === "approve" ? "Approval" : "Rejection"}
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
  color: "orange" | "blue" | "purple";
}) {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    blue: "bg-blue-50 text-blue-600",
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
