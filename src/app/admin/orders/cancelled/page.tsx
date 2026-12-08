
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Download,
  ShoppingBag,
  XCircle,
  Wallet,
  Store,
  CalendarDays,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  User,
  CreditCard,
  Phone,
  Mail,
  Filter,
  AlertCircle,
  RotateCcw,
} from "lucide-react";

type CancelledOrder = {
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
  paymentStatus: "Paid" | "Pending" | "Refunded" | "Failed";
  refundStatus: "Not Required" | "Pending" | "Refunded";
  deliveryAddress: string;
  date: string;
  cancelledAt: string;
  cancelledBy: "Buyer" | "Seller" | "Admin" | "System";
  cancellationReason: string;
};

const initialOrders: CancelledOrder[] = [
  {
    id: "ORD-2026-101",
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
    paymentStatus: "Refunded",
    refundStatus: "Refunded",
    deliveryAddress: "Ikenegbu, Owerri, Imo State",
    date: "2026-12-01",
    cancelledAt: "2026-12-02",
    cancelledBy: "Buyer",
    cancellationReason: "Buyer changed their mind.",
  },
  {
    id: "ORD-2026-102",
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
    paymentStatus: "Pending",
    refundStatus: "Not Required",
    deliveryAddress: "New Owerri, Imo State",
    date: "2026-12-02",
    cancelledAt: "2026-12-02",
    cancelledBy: "Seller",
    cancellationReason: "Product was out of stock.",
  },
  {
    id: "ORD-2026-103",
    buyer: "Ngozi Umeh",
    buyerEmail: "ngozi@example.com",
    buyerPhone: "08123456789",
    seller: "Mary Okoro",
    store: "Mary Collections",
    items: ["Ladies Corporate Shoes"],
    itemCount: 1,
    subtotal: 45000,
    deliveryFee: 2500,
    total: 47500,
    paymentMethod: "Card",
    paymentStatus: "Refunded",
    refundStatus: "Refunded",
    deliveryAddress: "World Bank, Owerri, Imo State",
    date: "2026-11-29",
    cancelledAt: "2026-11-30",
    cancelledBy: "Admin",
    cancellationReason: "Seller failed to fulfil the order.",
  },
  {
    id: "ORD-2026-104",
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
    paymentMethod: "Card",
    paymentStatus: "Paid",
    refundStatus: "Pending",
    deliveryAddress: "Orji, Owerri, Imo State",
    date: "2026-11-27",
    cancelledAt: "2026-11-28",
    cancelledBy: "Buyer",
    cancellationReason: "Wrong product was ordered.",
  },
  {
    id: "ORD-2026-105",
    buyer: "Ifeoma Daniel",
    buyerEmail: "ifeoma@example.com",
    buyerPhone: "08056781234",
    seller: "Esther Nnamdi",
    store: "Esther Home Essentials",
    items: ["Modern Living Room Rug"],
    itemCount: 1,
    subtotal: 75000,
    deliveryFee: 4000,
    total: 79000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Failed",
    refundStatus: "Not Required",
    deliveryAddress: "Umuahia, Abia State",
    date: "2026-11-26",
    cancelledAt: "2026-11-26",
    cancelledBy: "System",
    cancellationReason: "Payment was not completed within the allowed time.",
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

export default function CancelledOrdersPage() {
  const [orders] = useState<CancelledOrder[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("all");
  const [reasonFilter, setReasonFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] =
    useState<CancelledOrder | null>(null);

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

      const cancelledDate = new Date(`${order.cancelledAt}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let matchesDate = true;

      if (dateFilter === "today") {
        matchesDate =
          cancelledDate.toDateString() === today.toDateString();
      } else if (dateFilter === "7days") {
        const start = new Date(today);
        start.setDate(today.getDate() - 7);
        matchesDate = cancelledDate >= start && cancelledDate <= today;
      } else if (dateFilter === "30days") {
        const start = new Date(today);
        start.setDate(today.getDate() - 30);
        matchesDate = cancelledDate >= start && cancelledDate <= today;
      }

      const matchesReason =
        reasonFilter === "all" || order.cancelledBy === reasonFilter;

      return matchesSearch && matchesDate && matchesReason;
    });
  }, [orders, search, dateFilter, reasonFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / itemsPerPage)
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalValue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const refundedAmount = orders
    .filter((order) => order.refundStatus === "Refunded")
    .reduce((sum, order) => sum + order.total, 0);

  const pendingRefunds = orders.filter(
    (order) => order.refundStatus === "Pending"
  );

  const exportCSV = () => {
    const headers = [
      "Order ID",
      "Buyer",
      "Buyer Email",
      "Seller",
      "Store",
      "Items",
      "Total",
      "Payment Method",
      "Payment Status",
      "Refund Status",
      "Cancelled By",
      "Cancellation Reason",
      "Order Date",
      "Cancelled Date",
    ];

    const rows = filteredOrders.map((order) => [
      order.id,
      order.buyer,
      order.buyerEmail,
      order.seller,
      order.store,
      order.items.join("; "),
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.refundStatus,
      order.cancelledBy,
      order.cancellationReason,
      order.date,
      order.cancelledAt,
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
    link.download = "sellora-cancelled-orders.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Cancelled Orders
            </h1>
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
              {orders.length} cancelled
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Monitor cancelled orders, cancellation reasons and refunds.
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
          title="Cancelled Orders"
          value={orders.length.toString()}
          description="Total cancelled orders"
          icon={<XCircle size={21} />}
          color="red"
        />

        <StatCard
          title="Cancelled Order Value"
          value={formatCurrency(totalValue)}
          description="Gross value of cancelled orders"
          icon={<ShoppingBag size={21} />}
          color="orange"
        />

        <StatCard
          title="Refunded Amount"
          value={formatCurrency(refundedAmount)}
          description="Amount marked as refunded"
          icon={<Wallet size={21} />}
          color="green"
        />

        <StatCard
          title="Pending Refunds"
          value={pendingRefunds.length.toString()}
          description="Requires refund processing"
          icon={<AlertCircle size={21} />}
          color="purple"
        />
      </div>

      {/* Refund warning */}
      {pendingRefunds.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4">
          <AlertCircle
            size={20}
            className="mt-0.5 shrink-0 text-orange-600"
          />
          <div>
            <p className="text-sm font-semibold text-orange-800">
              Refunds require attention
            </p>
            <p className="mt-1 text-sm text-orange-700">
              {pendingRefunds.length} cancelled order(s) have pending refunds.
              Review the payment records and process eligible refunds.
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid gap-3 lg:grid-cols-[1fr_190px_190px]">
          <div className="relative">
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

          <div className="relative">
            <Filter
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <select
              value={reasonFilter}
              onChange={(e) => {
                setReasonFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-700 outline-none focus:border-blue-500"
            >
              <option value="all">All cancellation sources</option>
              <option value="Buyer">Buyer cancelled</option>
              <option value="Seller">Seller cancelled</option>
              <option value="Admin">Admin cancelled</option>
              <option value="System">System cancelled</option>
            </select>
          </div>

          <select
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
          >
            <option value="all">All dates</option>
            <option value="today">Cancelled today</option>
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-900">
              Cancelled Orders
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length} order(s) found
            </p>
          </div>

          <span className="rounded-md bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
            Cancelled
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Order</th>
                <th className="px-5 py-3 font-semibold">Buyer</th>
                <th className="px-5 py-3 font-semibold">Store / Seller</th>
                <th className="px-5 py-3 font-semibold">Total</th>
                <th className="px-5 py-3 font-semibold">Payment</th>
                <th className="px-5 py-3 font-semibold">Refund</th>
                <th className="px-5 py-3 font-semibold">Cancelled By</th>
                <th className="px-5 py-3 font-semibold">Date</th>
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

                  <td className="px-5 py-4 text-sm font-bold text-gray-900">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-gray-700">
                      {order.paymentStatus}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {order.paymentMethod}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <RefundBadge status={order.refundStatus} />
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {order.cancelledBy}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(order.cancelledAt)}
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
                  <td colSpan={9} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <ShoppingBag size={22} />
                    </div>
                    <p className="mt-3 font-medium text-gray-800">
                      No cancelled orders found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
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
            {filteredOrders.length === 0
              ? 0
              : (currentPage - 1) * itemsPerPage + 1}{" "}
            to{" "}
            {Math.min(
              currentPage * itemsPerPage,
              filteredOrders.length
            )}{" "}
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

      {/* Details modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-4">
              <div>
                <h2 className="font-bold text-gray-900">
                  Cancelled Order Details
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
              {/* Cancellation status */}
              <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">
                <div className="rounded-full bg-red-100 p-2 text-red-600">
                  <XCircle size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-red-800">
                    Order cancelled
                  </p>
                  <p className="mt-1 text-xs text-red-700">
                    Cancelled on {formatDate(selectedOrder.cancelledAt)} by{" "}
                    {selectedOrder.cancelledBy}.
                  </p>

                  <div className="mt-3 rounded-lg bg-white/70 p-3">
                    <p className="text-xs font-semibold text-gray-700">
                      Cancellation reason
                    </p>
                    <p className="mt-1 text-sm text-gray-700">
                      {selectedOrder.cancellationReason}
                    </p>
                  </div>
                </div>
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
                        <ShoppingBag size={17} className="text-gray-500" />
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

              {/* Payment and refund */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <CreditCard size={16} />
                  Payment & Refund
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
                      label="Order total"
                      value={formatCurrency(selectedOrder.total)}
                      strong
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Payment method</span>
                    <span className="font-medium text-gray-800">
                      {selectedOrder.paymentMethod}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Payment status</span>
                    <PaymentBadge status={selectedOrder.paymentStatus} />
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">Refund status</span>
                    <RefundBadge status={selectedOrder.refundStatus} />
                  </div>
                </div>
              </div>

              {/* Delivery address */}
              <div>
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <MapPin size={16} />
                  Delivery Address
                </h3>

                <div className="rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
                  {selectedOrder.deliveryAddress}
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
                    Cancelled date
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-800">
                    {formatDate(selectedOrder.cancelledAt)}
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
  color: "red" | "orange" | "green" | "purple";
}) {
  const colors = {
    red: "bg-red-50 text-red-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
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

function RefundBadge({
  status,
}: {
  status: CancelledOrder["refundStatus"];
}) {
  const styles = {
    "Not Required": "bg-gray-100 text-gray-600",
    Pending: "bg-orange-50 text-orange-700",
    Refunded: "bg-green-50 text-green-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}

function PaymentBadge({
  status,
}: {
  status: CancelledOrder["paymentStatus"];
}) {
  const styles = {
    Paid: "bg-blue-50 text-blue-700",
    Pending: "bg-orange-50 text-orange-700",
    Refunded: "bg-green-50 text-green-700",
    Failed: "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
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
      <span
        className={
          strong
            ? "text-sm font-semibold text-gray-900"
            : "text-sm text-gray-500"
        }
      >
        {label}
      </span>

      <span
        className={
          strong
            ? "text-base font-bold text-gray-900"
            : "text-sm font-medium text-gray-800"
        }
      >
        {value}
      </span>
    </div>
  );
}
