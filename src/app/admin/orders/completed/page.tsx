
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Download,
  ShoppingBag,
  CheckCircle2,
  Wallet,
  CalendarDays,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  User,
  Store,
  CreditCard,
  PackageCheck,
  Phone,
  Mail,
  Filter,
} from "lucide-react";

type CompletedOrder = {
  id: string;
  buyer: string;
  buyerEmail: string;
  buyerPhone: string;
  seller: string;
  store: string;
  items: string[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: string;
  paymentStatus: "Paid";
  deliveryAddress: string;
  date: string;
  completedAt: string;
};

const initialOrders: CompletedOrder[] = [
  {
    id: "ORD-2026-001",
    buyer: "Amara Okafor",
    buyerEmail: "amara@example.com",
    buyerPhone: "08031234567",
    seller: "Grace Eze",
    store: "Grace Fashion House",
    items: ["Women's Ankara Gown", "Designer Handbag"],
    itemCount: 2,
    subtotal: 85000,
    deliveryFee: 3000,
    total: 88000,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "Ikenegbu, Owerri, Imo State",
    date: "2026-12-01",
    completedAt: "2026-12-03",
  },
  {
    id: "ORD-2026-002",
    buyer: "Chinedu Nwosu",
    buyerEmail: "chinedu@example.com",
    buyerPhone: "08069876543",
    seller: "David Peter",
    store: "DP Electronics",
    items: ["Samsung Galaxy A55"],
    itemCount: 1,
    subtotal: 420000,
    deliveryFee: 5000,
    total: 425000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    deliveryAddress: "New Owerri, Imo State",
    date: "2026-12-01",
    completedAt: "2026-12-04",
  },
  {
    id: "ORD-2026-003",
    buyer: "Ngozi Umeh",
    buyerEmail: "ngozi@example.com",
    buyerPhone: "08123456789",
    seller: "Mary Okoro",
    store: "Mary Collections",
    items: ["Ladies Corporate Shoes", "Leather Purse"],
    itemCount: 2,
    subtotal: 65000,
    deliveryFee: 2500,
    total: 67500,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "World Bank, Owerri, Imo State",
    date: "2026-11-29",
    completedAt: "2026-12-02",
  },
  {
    id: "ORD-2026-004",
    buyer: "Emeka Obi",
    buyerEmail: "emeka@example.com",
    buyerPhone: "09012345678",
    seller: "Blessing Chukwu",
    store: "Blessing Beauty Store",
    items: ["Skin Care Package"],
    itemCount: 1,
    subtotal: 35000,
    deliveryFee: 2000,
    total: 37000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    deliveryAddress: "Orji, Owerri, Imo State",
    date: "2026-11-28",
    completedAt: "2026-11-30",
  },
  {
    id: "ORD-2026-005",
    buyer: "Ifeoma Daniel",
    buyerEmail: "ifeoma@example.com",
    buyerPhone: "08056781234",
    seller: "Esther Nnamdi",
    store: "Esther Home Essentials",
    items: ["Modern Living Room Rug", "Throw Pillows"],
    itemCount: 2,
    subtotal: 120000,
    deliveryFee: 4000,
    total: 124000,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "Umuahia, Abia State",
    date: "2026-11-26",
    completedAt: "2026-11-29",
  },
  {
    id: "ORD-2026-006",
    buyer: "Kelechi Ibe",
    buyerEmail: "kelechi@example.com",
    buyerPhone: "08109876543",
    seller: "Uche Opara",
    store: "Uche Gadgets",
    items: ["Bluetooth Headphones"],
    itemCount: 1,
    subtotal: 28000,
    deliveryFee: 2000,
    total: 30000,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "Aba, Abia State",
    date: "2026-11-25",
    completedAt: "2026-11-27",
  },
];

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function CompletedOrdersPage() {
  const [orders] = useState<CompletedOrder[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] =
    useState<CompletedOrder | null>(null);

  const itemsPerPage = 5;

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase().trim();

    return orders.filter((order) => {
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.buyer.toLowerCase().includes(query) ||
        order.seller.toLowerCase().includes(query) ||
        order.store.toLowerCase().includes(query) ||
        order.buyerEmail.toLowerCase().includes(query);

      const completedDate = new Date(
        `${order.completedAt}T00:00:00`
      );
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let matchesDate = true;

      if (dateFilter === "today") {
        matchesDate =
          completedDate.toDateString() === today.toDateString();
      } else if (dateFilter === "7days") {
        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 7);
        matchesDate =
          completedDate >= sevenDaysAgo && completedDate <= today;
      } else if (dateFilter === "30days") {
        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 30);
        matchesDate =
          completedDate >= thirtyDaysAgo && completedDate <= today;
      }

      return matchesSearch && matchesDate;
    });
  }, [orders, search, dateFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / itemsPerPage)
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const totalItems = orders.reduce(
    (sum, order) => sum + order.itemCount,
    0
  );

  const exportCSV = () => {
    const headers = [
      "Order ID",
      "Buyer",
      "Buyer Email",
      "Seller",
      "Store",
      "Items",
      "Subtotal",
      "Delivery Fee",
      "Total",
      "Payment Method",
      "Payment Status",
      "Order Date",
      "Completed Date",
    ];

    const rows = filteredOrders.map((order) => [
      order.id,
      order.buyer,
      order.buyerEmail,
      order.seller,
      order.store,
      order.items.join("; "),
      order.subtotal,
      order.deliveryFee,
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.date,
      order.completedAt,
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
    link.download = "sellora-completed-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Completed Orders
            </h1>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              {orders.length} completed
            </span>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            View and monitor successfully completed orders on Sellora.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Completed Orders"
          value={orders.length.toString()}
          description="Successfully delivered"
          icon={<CheckCircle2 size={21} />}
          color="green"
        />

        <StatCard
          title="Total Order Value"
          value={formatCurrency(totalRevenue)}
          description="Value of completed orders"
          icon={<Wallet size={21} />}
          color="blue"
        />

        <StatCard
          title="Items Sold"
          value={totalItems.toString()}
          description="Across completed orders"
          icon={<ShoppingBag size={21} />}
          color="purple"
        />

        <StatCard
          title="Completed Stores"
          value={new Set(orders.map((order) => order.store)).size.toString()}
          description="Stores with completed orders"
          icon={<Store size={21} />}
          color="orange"
        />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search order ID, buyer, seller or store..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-gray-400" />

            <select
              value={dateFilter}
              onChange={(e) => {
                setDateFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-48"
            >
              <option value="all">All dates</option>
              <option value="today">Completed today</option>
              <option value="7days">Last 7 days</option>
              <option value="30days">Last 30 days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              Completed Orders
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length} order(s) found
            </p>
          </div>

          <span className="rounded-md bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
            Completed
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Buyer</th>
                <th className="px-5 py-3 font-semibold">Store / Seller</th>
                <th className="px-5 py-3 font-semibold">Total</th>
                <th className="px-5 py-3 font-semibold">Payment</th>
                <th className="px-5 py-3 font-semibold">Completed</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedOrders.map((order) => (
                <tr
                  key={order.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {order.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.itemCount} item(s)
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {order.buyer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.buyerEmail}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {order.store}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.seller}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-gray-900">
                      {formatCurrency(order.total)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">
                      {order.paymentMethod}
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                      Paid
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(order.completedAt)}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      <CheckCircle2 size={13} />
                      Completed
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <ShoppingBag size={22} />
                    </div>
                    <p className="mt-3 font-medium text-gray-800">
                      No completed orders found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or date filter.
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
            {filteredOrders.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            to{" "}
            {Math.min(currentPage * itemsPerPage, filteredOrders.length)}{" "}
            of {filteredOrders.length} orders
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Order details modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
              <div>
                <h2 className="font-bold text-gray-900">
                  Order Details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* Status */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-100 bg-green-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-green-100 p-2 text-green-700">
                    <PackageCheck size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-green-800">
                      Order completed
                    </p>
                    <p className="text-xs text-green-700">
                      Completed on {formatDate(selectedOrder.completedAt)}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Paid
                </span>
              </div>

              {/* Buyer and seller */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <User size={16} />
                    Buyer Information
                  </h3>

                  <p className="text-sm font-medium text-gray-800">
                    {selectedOrder.buyer}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <Mail size={14} />
                    {selectedOrder.buyerEmail}
                  </p>

                  <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                    <Phone size={14} />
                    {selectedOrder.buyerPhone}
                  </p>
                </div>

                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <Store size={16} />
                    Seller Information
                  </h3>

                  <p className="text-sm font-medium text-gray-800">
                    {selectedOrder.seller}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    {selectedOrder.store}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Items */}
              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                  Order Items
                </h3>

                <div className="space-y-3">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-white p-2 text-gray-500">
                          <ShoppingBag size={17} />
                        </div>
                        <span className="text-sm font-medium text-gray-800">
                          {item}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        Item {index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment summary */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <CreditCard size={16} />
                  Payment Summary
                </h3>

                <div className="space-y-3 rounded-xl border border-gray-100 p-4">
                  <SummaryRow
                    label="Subtotal"
                    value={formatCurrency(selectedOrder.subtotal)}
                  />
                  <SummaryRow
                    label="Delivery fee"
                    value={formatCurrency(selectedOrder.deliveryFee)}
                  />
                  <div className="border-t border-dashed border-gray-200 pt-3">
                    <SummaryRow
                      label="Total paid"
                      value={formatCurrency(selectedOrder.total)}
                      strong
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-gray-500">Payment method</span>
                    <span className="font-medium text-gray-800">
                      {selectedOrder.paymentMethod}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Payment status</span>
                    <span className="font-semibold text-green-700">
                      Paid
                    </span>
                  </div>
                </div>
              </div>

              {/* Delivery */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <MapPin size={16} />
                  Delivery Information
                </h3>

                <div className="rounded-xl bg-gray-50 p-4">
                  <p className="text-sm text-gray-700">
                    {selectedOrder.deliveryAddress}
                  </p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
                <div>
                  <p className="text-xs text-gray-500">Order date</p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {formatDate(selectedOrder.date)}
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1 text-xs text-gray-500">
                    <CalendarDays size={13} />
                    Completed date
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {formatDate(selectedOrder.completedAt)}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 px-6 py-4">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
              >
                Close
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
  icon,
  color,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  color: "green" | "blue" | "purple" | "orange";
}) {
  const colors = {
    green: "bg-green-50 text-green-600",
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-gray-500">{description}</p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={strong ? "text-sm font-semibold text-gray-900" : "text-sm text-gray-500"}>
        {label}
      </span>
      <span className={strong ? "text-base font-bold text-gray-900" : "text-sm font-medium text-gray-800"}>
        {value}
      </span>
    </div>
  );
}
