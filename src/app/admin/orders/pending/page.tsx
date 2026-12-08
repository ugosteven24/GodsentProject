
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Clock,
  ShoppingBag,
  AlertTriangle,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  User,
  Store,
  Package,
  MapPin,
  Phone,
  CalendarDays,
  CreditCard,
  Filter,
  CheckCircle,
  XCircle,
} from "lucide-react";

type PaymentStatus = "Paid" | "Pending" | "Failed";

type PendingOrder = {
  id: string;
  buyer: string;
  email: string;
  phone: string;
  store: string;
  seller: string;
  items: string[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  deliveryAddress: string;
  date: string;
};

const initialOrders: PendingOrder[] = [
  {
    id: "SLR-2026-003",
    buyer: "Peter Eze",
    email: "peter.eze@gmail.com",
    phone: "08071234567",
    store: "Blessing Beauty Store",
    seller: "Blessing Eze",
    items: ["Skincare Set", "Body Lotion"],
    itemCount: 2,
    subtotal: 32000,
    deliveryFee: 2000,
    total: 34000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Pending",
    deliveryAddress: "World Bank, Owerri, Imo State",
    date: "Dec 05, 2026",
  },
  {
    id: "SLR-2026-007",
    buyer: "Emeka Nwosu",
    email: "emeka.nwosu@gmail.com",
    phone: "08034567890",
    store: "DP Electronics",
    seller: "Daniel Peters",
    items: ["Bluetooth Speaker"],
    itemCount: 1,
    subtotal: 65000,
    deliveryFee: 3500,
    total: 68500,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "New Owerri, Imo State",
    date: "Dec 06, 2026",
  },
  {
    id: "SLR-2026-008",
    buyer: "Grace Michael",
    email: "grace.michael@gmail.com",
    phone: "08023456789",
    store: "Grace Fashion House",
    seller: "Grace Okoro",
    items: ["Women's Handbag", "Ladies Sandals"],
    itemCount: 2,
    subtotal: 58000,
    deliveryFee: 2500,
    total: 60500,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    deliveryAddress: "Ikenegbu, Owerri, Imo State",
    date: "Dec 06, 2026",
  },
  {
    id: "SLR-2026-009",
    buyer: "David Obi",
    email: "david.obi@gmail.com",
    phone: "08081234567",
    store: "Chika Footwear",
    seller: "Chika Nwosu",
    items: ["Nike Sneakers"],
    itemCount: 1,
    subtotal: 78000,
    deliveryFee: 3500,
    total: 81500,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    deliveryAddress: "Orji, Owerri, Imo State",
    date: "Dec 07, 2026",
  },
  {
    id: "SLR-2026-010",
    buyer: "Esther Uche",
    email: "esther.uche@gmail.com",
    phone: "08101234567",
    store: "Uche Gadgets",
    seller: "Uche Nnamdi",
    items: ["Power Bank"],
    itemCount: 1,
    subtotal: 25000,
    deliveryFee: 2000,
    total: 27000,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    deliveryAddress: "Amakohia, Owerri, Imo State",
    date: "Dec 07, 2026",
  },
];

export default function PendingOrdersPage() {
  const [orders, setOrders] = useState<PendingOrder[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] =
    useState<PendingOrder | null>(null);
  const [cancelOrder, setCancelOrder] =
    useState<PendingOrder | null>(null);
  const [cancelReason, setCancelReason] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [notice, setNotice] = useState("");

  const perPage = 6;

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase().trim();

    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.buyer.toLowerCase().includes(query) ||
        order.store.toLowerCase().includes(query) ||
        order.seller.toLowerCase().includes(query);

      const matchesPayment =
        paymentFilter === "All" ||
        order.paymentStatus === paymentFilter;

      return matchesSearch && matchesPayment;
    });
  }, [orders, search, paymentFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / perPage)
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalValue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const paidValue = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((sum, order) => sum + order.total, 0);

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function confirmCancellation() {
    if (!cancelOrder) return;

    if (!cancelReason.trim()) {
      setNotice("Please provide a cancellation reason.");
      return;
    }

    setOrders((previous) =>
      previous.filter((order) => order.id !== cancelOrder.id)
    );

    setNotice(
      `${cancelOrder.id} has been removed from the pending list. Cancellation reason: ${cancelReason.trim()}`
    );

    setCancelOrder(null);
    setCancelReason("");
    setSelectedOrder(null);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Orders</span>
          <span>/</span>
          <span className="text-blue-600">Pending Orders</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Pending Orders
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor orders waiting for seller acceptance or processing.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
            <Clock size={22} className="text-amber-600" />
            <div>
              <p className="text-lg font-bold text-amber-700">
                {orders.length}
              </p>
              <p className="text-xs text-amber-600">
                Awaiting action
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notice */}
      {notice && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <span>{notice}</span>
          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Pending Orders"
          value={orders.length.toString()}
          icon={<ShoppingBag size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Total Pending Value"
          value={formatCurrency(totalValue)}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Paid Orders Value"
          value={formatCurrency(paidValue)}
          icon={<CheckCircle size={21} />}
          color="green"
        />
      </div>

      {/* Payment Filters */}
      <div className="flex flex-wrap gap-2">
        {["All", "Paid", "Pending", "Failed"].map((status) => (
          <button
            key={status}
            onClick={() => {
              setPaymentFilter(status);
              setCurrentPage(1);
            }}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              paymentFilter === status
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            {status === "All" ? "All Payments" : status}
            <span className="ml-2 text-xs opacity-75">
              {status === "All"
                ? orders.length
                : orders.filter(
                    (order) => order.paymentStatus === status
                  ).length}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Orders Awaiting Action
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length} pending orders found
            </p>
          </div>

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
              placeholder="Search order, buyer, store..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-72"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Order</th>
                <th className="px-5 py-4">Buyer</th>
                <th className="px-5 py-4">Store / Seller</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Order Date</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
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
                      {order.email}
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

                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="px-5 py-4">
                    <PaymentBadge status={order.paymentStatus} />
                    <p className="mt-1 text-xs text-gray-400">
                      {order.paymentMethod}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {order.date}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedOrders.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <CheckCircle
                      size={30}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No pending orders found
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      There are no orders matching your search.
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
              : (currentPage - 1) * perPage + 1}
            -
            {Math.min(currentPage * perPage, filteredOrders.length)} of{" "}
            {filteredOrders.length} orders
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm ${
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
              className="rounded-lg border border-gray-200 p-2 text-gray-600 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="my-auto w-full max-w-2xl rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-bold text-gray-900">
                  Pending Order Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                  Pending
                </span>
                <PaymentBadge status={selectedOrder.paymentStatus} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Buyer Information
                  </p>
                  <DetailRow
                    icon={<User size={16} />}
                    label="Buyer"
                    value={selectedOrder.buyer}
                  />
                  <DetailRow
                    icon={<CreditCard size={16} />}
                    label="Email"
                    value={selectedOrder.email}
                  />
                  <DetailRow
                    icon={<Phone size={16} />}
                    label="Phone"
                    value={selectedOrder.phone}
                  />
                </div>

                <div className="rounded-xl border border-gray-200 p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Seller Information
                  </p>
                  <DetailRow
                    icon={<Store size={16} />}
                    label="Store"
                    value={selectedOrder.store}
                  />
                  <DetailRow
                    icon={<User size={16} />}
                    label="Seller"
                    value={selectedOrder.seller}
                  />
                </div>
              </div>

              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  Ordered Items
                </h4>

                <div className="rounded-xl border border-gray-200 p-4">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex items-center gap-3 border-b border-gray-100 py-3 last:border-0"
                    >
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Package size={18} />
                      </div>
                      <p className="text-sm font-medium text-gray-800">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Delivery Information
                </p>
                <DetailRow
                  icon={<MapPin size={16} />}
                  label="Address"
                  value={selectedOrder.deliveryAddress}
                />
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <h4 className="mb-4 font-semibold text-gray-900">
                  Payment Summary
                </h4>

                <div className="space-y-3 text-sm">
                  <PriceRow
                    label="Subtotal"
                    value={formatCurrency(selectedOrder.subtotal)}
                  />
                  <PriceRow
                    label="Delivery Fee"
                    value={formatCurrency(selectedOrder.deliveryFee)}
                  />
                  <div className="flex justify-between border-t border-gray-200 pt-3 font-bold text-gray-900">
                    <span>Total</span>
                    <span>{formatCurrency(selectedOrder.total)}</span>
                  </div>
                </div>

                <div className="mt-4 flex justify-between text-xs text-gray-500">
                  <span>Payment Method</span>
                  <span className="font-medium text-gray-800">
                    {selectedOrder.paymentMethod}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  Order Date
                </span>
                <span>{selectedOrder.date}</span>
              </div>

              <div className="border-t border-gray-100 pt-5">
                <button
                  onClick={() => setCancelOrder(selectedOrder)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
                >
                  <XCircle size={17} />
                  Cancel Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation */}
      {cancelOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle size={23} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Cancel This Order?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to cancel{" "}
              <strong className="text-gray-800">
                {cancelOrder.id}
              </strong>
              . Record a reason for this decision.
            </p>

            <div className="mt-4">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Cancellation Reason *
              </label>
              <textarea
                value={cancelReason}
                onChange={(event) =>
                  setCancelReason(event.target.value)
                }
                rows={4}
                placeholder="Explain why this order is being cancelled..."
                className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setCancelOrder(null);
                  setCancelReason("");
                }}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Keep Order
              </button>

              <button
                onClick={confirmCancellation}
                className="flex-1 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700"
              >
                Confirm Cancellation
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
  color: "blue" | "green" | "orange";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    orange: "bg-orange-50 text-orange-600",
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

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const styles: Record<PaymentStatus, string> = {
    Paid: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Failed: "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}>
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
    <div className="mb-3 flex items-start gap-3 last:mb-0">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="break-words text-sm font-medium text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function PriceRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between text-gray-600">
      <span>{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
