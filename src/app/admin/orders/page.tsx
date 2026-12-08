
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  CalendarDays,
  User,
  Store,
  CreditCard,
  Package,
  MapPin,
  Phone,
  Filter,
  Download,
  MoreVertical,
} from "lucide-react";

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Completed"
  | "Cancelled";

type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";

type Order = {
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
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  date: string;
  deliveryAddress: string;
};

const initialOrders: Order[] = [
  {
    id: "SLR-2026-001",
    buyer: "John Okafor",
    buyerEmail: "john.okafor@gmail.com",
    buyerPhone: "08031234567",
    seller: "Daniel Peters",
    store: "DP Electronics",
    items: ["Samsung Galaxy A55", "Wireless Earbuds"],
    itemCount: 2,
    subtotal: 385000,
    deliveryFee: 5000,
    total: 390000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    status: "Completed",
    date: "Dec 06, 2026",
    deliveryAddress: "Ikenegbu, Owerri, Imo State",
  },
  {
    id: "SLR-2026-002",
    buyer: "Mary James",
    buyerEmail: "mary.james@gmail.com",
    buyerPhone: "08061234567",
    seller: "Grace Okoro",
    store: "Grace Fashion House",
    items: ["Women's Handbag"],
    itemCount: 1,
    subtotal: 45000,
    deliveryFee: 2500,
    total: 47500,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    status: "Processing",
    date: "Dec 06, 2026",
    deliveryAddress: "New Owerri, Imo State",
  },
  {
    id: "SLR-2026-003",
    buyer: "Peter Eze",
    buyerEmail: "peter.eze@gmail.com",
    buyerPhone: "08071234567",
    seller: "Blessing Eze",
    store: "Blessing Beauty Store",
    items: ["Skincare Set", "Body Lotion"],
    itemCount: 2,
    subtotal: 32000,
    deliveryFee: 2000,
    total: 34000,
    paymentMethod: "Bank Transfer",
    paymentStatus: "Pending",
    status: "Pending",
    date: "Dec 05, 2026",
    deliveryAddress: "World Bank, Owerri, Imo State",
  },
  {
    id: "SLR-2026-004",
    buyer: "David Obi",
    buyerEmail: "david.obi@gmail.com",
    buyerPhone: "08081234567",
    seller: "Chika Nwosu",
    store: "Chika Footwear",
    items: ["Nike Sneakers"],
    itemCount: 1,
    subtotal: 78000,
    deliveryFee: 3500,
    total: 81500,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    status: "Shipped",
    date: "Dec 05, 2026",
    deliveryAddress: "Orji, Owerri, Imo State",
  },
  {
    id: "SLR-2026-005",
    buyer: "Chika Paul",
    buyerEmail: "chika.paul@gmail.com",
    buyerPhone: "08091234567",
    seller: "Mary Johnson",
    store: "Mary Collections",
    items: ["Luxury Wristwatch"],
    itemCount: 1,
    subtotal: 55000,
    deliveryFee: 2500,
    total: 57500,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
    status: "Cancelled",
    date: "Dec 04, 2026",
    deliveryAddress: "Egbu Road, Owerri, Imo State",
  },
  {
    id: "SLR-2026-006",
    buyer: "Esther Uche",
    buyerEmail: "esther.uche@gmail.com",
    buyerPhone: "08101234567",
    seller: "Uche Nnamdi",
    store: "Uche Gadgets",
    items: ["Bluetooth Speaker", "Power Bank"],
    itemCount: 2,
    subtotal: 92000,
    deliveryFee: 4000,
    total: 96000,
    paymentMethod: "Card",
    paymentStatus: "Paid",
    status: "Processing",
    date: "Dec 03, 2026",
    deliveryAddress: "Amakohia, Owerri, Imo State",
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [notice, setNotice] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [confirmOrder, setConfirmOrder] = useState<{
    order: Order;
    status: OrderStatus;
  } | null>(null);

  const perPage = 6;

  const filteredOrders = useMemo(() => {
    const query = search.toLowerCase().trim();

    return orders.filter((order) => {
      const matchesSearch =
        order.id.toLowerCase().includes(query) ||
        order.buyer.toLowerCase().includes(query) ||
        order.seller.toLowerCase().includes(query) ||
        order.store.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "All" ||
        order.paymentStatus === paymentFilter;

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [orders, search, statusFilter, paymentFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / perPage)
  );

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalRevenue = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((sum, order) => sum + order.total, 0);

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const cancelledCount = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function updateOrderStatus(order: Order, status: OrderStatus) {
    if (
      status === "Cancelled" &&
      order.paymentStatus === "Paid"
    ) {
      setNotice(
        "This order has already been paid. Process the refund separately before completing cancellation."
      );
      setConfirmOrder(null);
      return;
    }

    setOrders((previous) =>
      previous.map((item) =>
        item.id === order.id ? { ...item, status } : item
      )
    );

    setNotice(`${order.id} status changed to ${status}.`);
    setConfirmOrder(null);
    setOpenMenu(null);

    if (selectedOrder?.id === order.id) {
      setSelectedOrder({ ...order, status });
    }
  }

  function exportCSV() {
    const headers = [
      "Order ID",
      "Buyer",
      "Seller",
      "Store",
      "Items",
      "Total",
      "Payment Method",
      "Payment Status",
      "Order Status",
      "Date",
    ];

    const rows = filteredOrders.map((order) => [
      order.id,
      order.buyer,
      order.seller,
      order.store,
      order.items.join("; "),
      order.total,
      order.paymentMethod,
      order.paymentStatus,
      order.status,
      order.date,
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
    link.download = "sellora-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Sales</span>
          <span>/</span>
          <span className="text-blue-600">Orders</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor and manage orders placed across the Sellora marketplace.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            <Download size={17} />
            Export Orders
          </button>
        </div>
      </div>

      {/* Notice */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          <span>{notice}</span>
          <button
            onClick={() => setNotice("")}
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Orders"
          value={orders.length.toString()}
          icon={<ShoppingBag size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Paid Order Value"
          value={formatCurrency(totalRevenue)}
          icon={<CreditCard size={21} />}
          color="green"
        />

        <SummaryCard
          title="Pending Orders"
          value={pendingCount.toString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Completed Orders"
          value={completedCount.toString()}
          icon={<CheckCircle size={21} />}
          color="purple"
        />
      </div>

      {/* Status Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          "All",
          "Pending",
          "Processing",
          "Shipped",
          "Completed",
          "Cancelled",
        ].map((status) => (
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
                ? orders.length
                : orders.filter((order) => order.status === status).length}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              All Marketplace Orders
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredOrders.length} orders found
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
                placeholder="Search order, buyer, store..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={paymentFilter}
                onChange={(event) => {
                  setPaymentFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-500 sm:w-44"
              >
                <option value="All">All Payments</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Failed">Failed</option>
                <option value="Refunded">Refunded</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Order</th>
                <th className="px-5 py-4">Buyer</th>
                <th className="px-5 py-4">Store / Seller</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Order Status</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4 text-right">Actions</th>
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

                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">
                    {formatCurrency(order.total)}
                  </td>

                  <td className="px-5 py-4">
                    <PaymentBadge status={order.paymentStatus} />
                    <p className="mt-1 text-xs text-gray-400">
                      {order.paymentMethod}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <OrderStatusBadge status={order.status} />
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {order.date}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        title="View order"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                      </button>

                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenu(
                              openMenu === order.id ? null : order.id
                            )
                          }
                          aria-label="Order options"
                          className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                        >
                          <MoreVertical size={16} />
                        </button>

                        {openMenu === order.id && (
                          <div className="absolute right-0 top-10 z-20 w-48 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
                            {getNextStatuses(order).map((status) => (
                              <button
                                key={status}
                                onClick={() => {
                                  setConfirmOrder({ order, status });
                                  setOpenMenu(null);
                                }}
                                className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50"
                              >
                                Mark as {status}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedOrders.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <ShoppingBag
                      size={30}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No orders found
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
                <h3 className="font-bold text-gray-900">Order Details</h3>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedOrder.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                aria-label="Close order details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <OrderStatusBadge status={selectedOrder.status} />
                <PaymentBadge status={selectedOrder.paymentStatus} />
              </div>

              {/* Buyer and Seller */}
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
                    value={selectedOrder.buyerEmail}
                  />
                  <DetailRow
                    icon={<Phone size={16} />}
                    label="Phone"
                    value={selectedOrder.buyerPhone}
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

              {/* Items */}
              <div>
                <h4 className="mb-3 font-semibold text-gray-900">
                  Ordered Items
                </h4>

                <div className="rounded-xl border border-gray-200 p-4">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={`${item}-${index}`}
                      className="flex items-center justify-between gap-3 py-2"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                          <Package size={18} />
                        </div>
                        <p className="text-sm font-medium text-gray-800">
                          {item}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400">
                        Item {index + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery */}
              <div className="rounded-xl border border-gray-200 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Delivery Information
                </p>
                <DetailRow
                  icon={<MapPin size={16} />}
                  label="Delivery Address"
                  value={selectedOrder.deliveryAddress}
                />
              </div>

              {/* Payment */}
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

                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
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

              {getNextStatuses(selectedOrder).length > 0 && (
                <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                  {getNextStatuses(selectedOrder).map((status) => (
                    <button
                      key={status}
                      onClick={() =>
                        setConfirmOrder({
                          order: selectedOrder,
                          status,
                        })
                      }
                      className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold ${
                        status === "Cancelled"
                          ? "border border-red-200 text-red-600 hover:bg-red-50"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      Mark as {status}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Status Confirmation */}
      {confirmOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <ShoppingBag size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Update Order Status?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Change order{" "}
              <strong className="text-gray-800">
                {confirmOrder.order.id}
              </strong>{" "}
              to{" "}
              <strong className="text-gray-800">
                {confirmOrder.status}
              </strong>
              ?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmOrder(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  updateOrderStatus(
                    confirmOrder.order,
                    confirmOrder.status
                  )
                }
                className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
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

function getNextStatuses(order: Order): OrderStatus[] {
  switch (order.status) {
    case "Pending":
      return ["Processing", "Cancelled"];
    case "Processing":
      return ["Shipped", "Cancelled"];
    case "Shipped":
      return ["Completed"];
    default:
      return [];
  }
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

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    Pending: "bg-amber-50 text-amber-700",
    Processing: "bg-blue-50 text-blue-700",
    Shipped: "bg-purple-50 text-purple-700",
    Completed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const styles: Record<PaymentStatus, string> = {
    Paid: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Failed: "bg-red-50 text-red-700",
    Refunded: "bg-gray-100 text-gray-600",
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
