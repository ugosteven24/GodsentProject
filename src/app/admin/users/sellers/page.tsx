
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Store,
  StoreIcon,
  Package,
  ShoppingBag,
  Wallet,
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
  ExternalLink,
} from "lucide-react";

type SellerStatus = "Active" | "Suspended" | "Pending";
type StoreStatus = "Approved" | "Pending" | "Rejected";

type Seller = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: SellerStatus;
  storeStatus: StoreStatus;
  storeName: string;
  location: string;
  joinedAt: string;
  products: number;
  orders: number;
  totalSales: number;
  avatar: string;
};

const initialSellers: Seller[] = [
  {
    id: 1,
    name: "Grace Eze",
    email: "grace.eze@gmail.com",
    phone: "+234 806 234 5678",
    status: "Active",
    storeStatus: "Approved",
    storeName: "Grace Fashion House",
    location: "Enugu, Enugu State",
    joinedAt: "Nov 28, 2026",
    products: 45,
    orders: 83,
    totalSales: 2450000,
    avatar: "GE",
  },
  {
    id: 2,
    name: "Mary Johnson",
    email: "mary.johnson@gmail.com",
    phone: "+234 802 456 7890",
    status: "Pending",
    storeStatus: "Pending",
    storeName: "Mary Collections",
    location: "Lagos, Lagos State",
    joinedAt: "Nov 22, 2026",
    products: 8,
    orders: 0,
    totalSales: 0,
    avatar: "MJ",
  },
  {
    id: 3,
    name: "Blessing Obi",
    email: "blessing.obi@gmail.com",
    phone: "+234 805 678 9012",
    status: "Active",
    storeStatus: "Approved",
    storeName: "Blessing Beauty Store",
    location: "Asaba, Delta State",
    joinedAt: "Nov 18, 2026",
    products: 29,
    orders: 56,
    totalSales: 1680000,
    avatar: "BO",
  },
  {
    id: 4,
    name: "Esther Okoro",
    email: "esther.okoro@gmail.com",
    phone: "+234 804 890 1234",
    status: "Suspended",
    storeStatus: "Approved",
    storeName: "Esther Home Essentials",
    location: "Owerri, Imo State",
    joinedAt: "Nov 12, 2026",
    products: 16,
    orders: 21,
    totalSales: 735000,
    avatar: "EO",
  },
  {
    id: 5,
    name: "Daniel Peter",
    email: "daniel.peter@gmail.com",
    phone: "+234 803 111 2233",
    status: "Active",
    storeStatus: "Approved",
    storeName: "DP Electronics",
    location: "Port Harcourt, Rivers State",
    joinedAt: "Nov 10, 2026",
    products: 62,
    orders: 104,
    totalSales: 5800000,
    avatar: "DP",
  },
  {
    id: 6,
    name: "Chika Nwosu",
    email: "chika.nwosu@gmail.com",
    phone: "+234 807 222 3344",
    status: "Pending",
    storeStatus: "Pending",
    storeName: "Chika Footwear",
    location: "Aba, Abia State",
    joinedAt: "Nov 08, 2026",
    products: 12,
    orders: 0,
    totalSales: 0,
    avatar: "CN",
  },
  {
    id: 7,
    name: "Ifeoma Williams",
    email: "ifeoma.w@gmail.com",
    phone: "+234 808 333 4455",
    status: "Active",
    storeStatus: "Approved",
    storeName: "Ifeoma Lifestyle",
    location: "Abuja, FCT",
    joinedAt: "Nov 05, 2026",
    products: 37,
    orders: 49,
    totalSales: 1920000,
    avatar: "IW",
  },
  {
    id: 8,
    name: "Emmanuel Uche",
    email: "emmanuel.uche@gmail.com",
    phone: "+234 809 444 5566",
    status: "Suspended",
    storeStatus: "Rejected",
    storeName: "Uche Gadgets",
    location: "Uyo, Akwa Ibom",
    joinedAt: "Nov 02, 2026",
    products: 5,
    orders: 2,
    totalSales: 85000,
    avatar: "EU",
  },
];

type StatusFilter = "All" | SellerStatus;
type StoreFilter = "All" | StoreStatus;

export default function SellersPage() {
  const [sellers, setSellers] = useState<Seller[]>(initialSellers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [storeFilter, setStoreFilter] = useState<StoreFilter>("All");
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [menuSellerId, setMenuSellerId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const sellersPerPage = 6;

  const stats = useMemo(() => {
    return {
      total: sellers.length,
      active: sellers.filter((seller) => seller.status === "Active").length,
      pending: sellers.filter((seller) => seller.storeStatus === "Pending")
        .length,
      products: sellers.reduce(
        (sum, seller) => sum + seller.products,
        0
      ),
      orders: sellers.reduce((sum, seller) => sum + seller.orders, 0),
      sales: sellers.reduce(
        (sum, seller) => sum + seller.totalSales,
        0
      ),
    };
  }, [sellers]);

  const filteredSellers = useMemo(() => {
    return sellers.filter((seller) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        seller.name.toLowerCase().includes(searchValue) ||
        seller.email.toLowerCase().includes(searchValue) ||
        seller.phone.toLowerCase().includes(searchValue) ||
        seller.storeName.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || seller.status === statusFilter;

      const matchesStore =
        storeFilter === "All" || seller.storeStatus === storeFilter;

      return matchesSearch && matchesStatus && matchesStore;
    });
  }, [sellers, search, statusFilter, storeFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSellers.length / sellersPerPage)
  );

  const paginatedSellers = filteredSellers.slice(
    (currentPage - 1) * sellersPerPage,
    currentPage * sellersPerPage
  );

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function getStatusStyle(status: SellerStatus) {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700";
      case "Suspended":
        return "bg-red-50 text-red-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
    }
  }

  function getStoreStatusStyle(status: StoreStatus) {
    switch (status) {
      case "Approved":
        return "bg-green-50 text-green-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
      case "Rejected":
        return "bg-red-50 text-red-700";
    }
  }

  function toggleSellerStatus(sellerId: number) {
    setSellers((previous) =>
      previous.map((seller) =>
        seller.id === sellerId
          ? {
              ...seller,
              status:
                seller.status === "Suspended" ? "Active" : "Suspended",
            }
          : seller
      )
    );

    setSelectedSeller((previous) => {
      if (!previous || previous.id !== sellerId) return previous;

      return {
        ...previous,
        status:
          previous.status === "Suspended" ? "Active" : "Suspended",
      };
    });

    setMenuSellerId(null);
  }

  function updateStoreStatus(
    sellerId: number,
    storeStatus: StoreStatus
  ) {
    setSellers((previous) =>
      previous.map((seller) =>
        seller.id === sellerId
          ? {
              ...seller,
              storeStatus,
              status:
                storeStatus === "Approved"
                  ? "Active"
                  : storeStatus === "Rejected"
                    ? "Suspended"
                    : "Pending",
            }
          : seller
      )
    );

    setSelectedSeller((previous) => {
      if (!previous || previous.id !== sellerId) return previous;

      return {
        ...previous,
        storeStatus,
        status:
          storeStatus === "Approved"
            ? "Active"
            : storeStatus === "Rejected"
              ? "Suspended"
              : "Pending",
      };
    });

    setMenuSellerId(null);
  }

  function exportSellers() {
    const headers = [
      "Seller",
      "Email",
      "Phone",
      "Store",
      "Account Status",
      "Store Status",
      "Location",
      "Products",
      "Orders",
      "Total Sales",
    ];

    const rows = filteredSellers.map((seller) => [
      seller.name,
      seller.email,
      seller.phone,
      seller.storeName,
      seller.status,
      seller.storeStatus,
      seller.location,
      seller.products,
      seller.orders,
      seller.totalSales,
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
    link.download = "sellora-sellers.csv";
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
            <span className="text-blue-600">Sellers</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Sellers
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage seller accounts, stores, products and sales activity.
          </p>
        </div>

        <button
          onClick={exportSellers}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export Sellers
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Sellers"
          value={stats.total.toLocaleString()}
          icon={<Store size={21} />}
          color="blue"
        />

        <StatCard
          title="Active Sellers"
          value={stats.active.toLocaleString()}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <StatCard
          title="Pending Stores"
          value={stats.pending.toLocaleString()}
          icon={<StoreIcon size={21} />}
          color="orange"
        />

        <StatCard
          title="Total Products"
          value={stats.products.toLocaleString()}
          icon={<Package size={21} />}
          color="purple"
        />
      </div>

      {/* Sales overview */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Combined Seller Sales
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {formatCurrency(stats.sales)}
              </h2>
            </div>

            <div className="rounded-lg bg-green-50 p-3 text-green-600">
              <Wallet size={22} />
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Total sales represented by the sample data
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                Total Seller Orders
              </p>

              <h2 className="mt-2 text-2xl font-bold text-gray-900">
                {stats.orders.toLocaleString()}
              </h2>
            </div>

            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <ShoppingBag size={22} />
            </div>
          </div>

          <p className="mt-3 text-xs text-gray-400">
            Combined orders across all listed sellers
          </p>
        </div>
      </div>

      {/* Sellers table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Filters */}
        <div className="space-y-4 border-b border-gray-100 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">
                All Sellers
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {filteredSellers.length} sellers found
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
                  placeholder="Search sellers or stores..."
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
                  <option value="All">All Accounts</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>

              <select
                value={storeFilter}
                onChange={(event) => {
                  setStoreFilter(event.target.value as StoreFilter);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-40"
              >
                <option value="All">All Stores</option>
                <option value="Approved">Approved Stores</option>
                <option value="Pending">Pending Stores</option>
                <option value="Rejected">Rejected Stores</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Seller / Store</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Orders</th>
                <th className="px-5 py-4">Total Sales</th>
                <th className="px-5 py-4">Store Status</th>
                <th className="px-5 py-4">Account</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedSellers.map((seller) => (
                <tr
                  key={seller.id}
                  className="transition hover:bg-gray-50/70"
                >
                  {/* Seller */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-50 text-sm font-bold text-purple-600">
                        {seller.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {seller.name}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {seller.storeName}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-400">
                          {seller.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {seller.location}
                  </td>

                  {/* Products */}
                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {seller.products}
                  </td>

                  {/* Orders */}
                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {seller.orders}
                  </td>

                  {/* Sales */}
                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(seller.totalSales)}
                  </td>

                  {/* Store status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStoreStatusStyle(
                        seller.storeStatus
                      )}`}
                    >
                      {seller.storeStatus}
                    </span>
                  </td>

                  {/* Account status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        seller.status
                      )}`}
                    >
                      {seller.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() =>
                          setMenuSellerId(
                            menuSellerId === seller.id ? null : seller.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                        aria-label={`Actions for ${seller.name}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {menuSellerId === seller.id && (
                        <>
                          <button
                            aria-label="Close actions menu"
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setMenuSellerId(null)}
                          />

                          <div className="absolute right-0 top-10 z-20 w-52 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedSeller(seller);
                                setMenuSellerId(null);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={16} />
                              View Details
                            </button>

                            {seller.storeStatus === "Pending" && (
                              <>
                                <button
                                  onClick={() =>
                                    updateStoreStatus(seller.id, "Approved")
                                  }
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-green-600 hover:bg-gray-50"
                                >
                                  <CheckCircle size={16} />
                                  Approve Store
                                </button>

                                <button
                                  onClick={() =>
                                    updateStoreStatus(seller.id, "Rejected")
                                  }
                                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-gray-50"
                                >
                                  <X size={16} />
                                  Reject Store
                                </button>
                              </>
                            )}

                            <button
                              onClick={() => toggleSellerStatus(seller.id)}
                              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-gray-50 ${
                                seller.status === "Suspended"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {seller.status === "Suspended" ? (
                                <CheckCircle size={16} />
                              ) : (
                                <Ban size={16} />
                              )}

                              {seller.status === "Suspended"
                                ? "Activate Seller"
                                : "Suspend Seller"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedSellers.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Store size={22} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No sellers found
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
              {filteredSellers.length === 0
                ? 0
                : (currentPage - 1) * sellersPerPage + 1}
              -
              {Math.min(
                currentPage * sellersPerPage,
                filteredSellers.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredSellers.length}
            </span>{" "}
            sellers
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

      {/* Seller details modal */}
      {selectedSeller && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedSeller(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Seller Details
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Seller and store information
                </p>
              </div>

              <button
                onClick={() => setSelectedSeller(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-lg font-bold text-purple-600">
                  {selectedSeller.avatar}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedSeller.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedSeller.storeName}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        selectedSeller.status
                      )}`}
                    >
                      {selectedSeller.status}
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStoreStatusStyle(
                        selectedSeller.storeStatus
                      )}`}
                    >
                      Store: {selectedSeller.storeStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <DetailRow
                  icon={<Mail size={17} />}
                  label="Email Address"
                  value={selectedSeller.email}
                />

                <DetailRow
                  icon={<Phone size={17} />}
                  label="Phone Number"
                  value={selectedSeller.phone}
                />

                <DetailRow
                  icon={<MapPin size={17} />}
                  label="Location"
                  value={selectedSeller.location}
                />

                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Date Joined"
                  value={selectedSeller.joinedAt}
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <MetricCard
                  label="Products"
                  value={selectedSeller.products.toString()}
                />

                <MetricCard
                  label="Orders"
                  value={selectedSeller.orders.toString()}
                />

                <MetricCard
                  label="Total Sales"
                  value={formatCurrency(selectedSeller.totalSales)}
                />
              </div>

              <div className="mt-6 space-y-3">
                {selectedSeller.storeStatus === "Pending" && (
                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        updateStoreStatus(selectedSeller.id, "Approved")
                      }
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                    >
                      Approve Store
                    </button>

                    <button
                      onClick={() =>
                        updateStoreStatus(selectedSeller.id, "Rejected")
                      }
                      className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                      Reject Store
                    </button>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedSeller(null)}
                    className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>

                  <button
                    onClick={() => toggleSellerStatus(selectedSeller.id)}
                    className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                      selectedSeller.status === "Suspended"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    {selectedSeller.status === "Suspended"
                      ? "Activate Seller"
                      : "Suspend Seller"}
                  </button>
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
  color: "blue" | "green" | "orange" | "purple";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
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
