
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  X,
  CreditCard,
  Wallet,
  TrendingUp,
  TrendingDown,
  Clock3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RefreshCcw,
  ArrowUpRight,
  ArrowDownLeft,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Banknote,
  Building2,
  ShoppingBag,
  User,
  Receipt,
  ShieldCheck,
} from "lucide-react";

type PaymentStatus = "Successful" | "Pending" | "Failed" | "Refunded";
type PaymentMethod = "Card" | "Bank Transfer" | "USSD" | "Wallet";

type Transaction = {
  id: string;
  reference: string;
  orderId: string;
  buyer: string;
  buyerEmail: string;
  seller: string;
  store: string;
  amount: number;
  platformFee: number;
  sellerAmount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  date: string;
  provider: string;
  providerReference: string;
  description: string;
};

const initialTransactions: Transaction[] = [
  {
    id: "TXN-1008",
    reference: "SLR-PAY-928371",
    orderId: "ORD-3092",
    buyer: "Michael Eze",
    buyerEmail: "michael@example.com",
    seller: "Grace Nwosu",
    store: "Grace Fashion House",
    amount: 85000,
    platformFee: 4250,
    sellerAmount: 80750,
    method: "Card",
    status: "Successful",
    date: "Dec 08, 2026 10:42 AM",
    provider: "Paystack",
    providerReference: "PSK-928371",
    description: "Payment for fashion products",
  },
  {
    id: "TXN-1007",
    reference: "SLR-PAY-928370",
    orderId: "ORD-3091",
    buyer: "Daniel Okafor",
    buyerEmail: "daniel@example.com",
    seller: "Peter James",
    store: "DP Electronics",
    amount: 450000,
    platformFee: 22500,
    sellerAmount: 427500,
    method: "Bank Transfer",
    status: "Successful",
    date: "Dec 08, 2026 09:15 AM",
    provider: "Paystack",
    providerReference: "PSK-928370",
    description: "Payment for electronics",
  },
  {
    id: "TXN-1006",
    reference: "SLR-PAY-928369",
    orderId: "ORD-3090",
    buyer: "Chika Obi",
    buyerEmail: "chika@example.com",
    seller: "Mary Okoro",
    store: "Mary Collections",
    amount: 125000,
    platformFee: 6250,
    sellerAmount: 118750,
    method: "Card",
    status: "Pending",
    date: "Dec 08, 2026 08:30 AM",
    provider: "Paystack",
    providerReference: "PSK-928369",
    description: "Payment awaiting confirmation",
  },
  {
    id: "TXN-1005",
    reference: "SLR-PAY-928368",
    orderId: "ORD-3089",
    buyer: "Ifeoma Nnamdi",
    buyerEmail: "ifeoma@example.com",
    seller: "Esther Nnamdi",
    store: "Esther Home Essentials",
    amount: 65000,
    platformFee: 3250,
    sellerAmount: 61750,
    method: "USSD",
    status: "Failed",
    date: "Dec 07, 2026 06:20 PM",
    provider: "Paystack",
    providerReference: "PSK-928368",
    description: "Payment authorization failed",
  },
  {
    id: "TXN-1004",
    reference: "SLR-PAY-928367",
    orderId: "ORD-3088",
    buyer: "John Paul",
    buyerEmail: "john@example.com",
    seller: "Uche Martins",
    store: "Uche Gadgets",
    amount: 210000,
    platformFee: 10500,
    sellerAmount: 199500,
    method: "Bank Transfer",
    status: "Refunded",
    date: "Dec 07, 2026 02:10 PM",
    provider: "Paystack",
    providerReference: "PSK-928367",
    description: "Customer refund processed",
  },
  {
    id: "TXN-1003",
    reference: "SLR-PAY-928366",
    orderId: "ORD-3087",
    buyer: "Grace Nwosu",
    buyerEmail: "grace@example.com",
    seller: "Chika Obi",
    store: "Chika Footwear",
    amount: 55000,
    platformFee: 2750,
    sellerAmount: 52250,
    method: "Wallet",
    status: "Successful",
    date: "Dec 06, 2026 11:40 AM",
    provider: "Sellora Wallet",
    providerReference: "WAL-928366",
    description: "Wallet payment",
  },
  {
    id: "TXN-1002",
    reference: "SLR-PAY-928365",
    orderId: "ORD-3086",
    buyer: "Uche Okoro",
    buyerEmail: "uche@example.com",
    seller: "Peter James",
    store: "DP Electronics",
    amount: 320000,
    platformFee: 16000,
    sellerAmount: 304000,
    method: "Card",
    status: "Successful",
    date: "Dec 06, 2026 09:05 AM",
    provider: "Paystack",
    providerReference: "PSK-928365",
    description: "Payment for electronics",
  },
  {
    id: "TXN-1001",
    reference: "SLR-PAY-928364",
    orderId: "ORD-3085",
    buyer: "Esther Nnamdi",
    buyerEmail: "esther@example.com",
    seller: "Mary Okoro",
    store: "Mary Collections",
    amount: 98000,
    platformFee: 4900,
    sellerAmount: 93100,
    method: "Bank Transfer",
    status: "Successful",
    date: "Dec 05, 2026 04:15 PM",
    provider: "Paystack",
    providerReference: "PSK-928364",
    description: "Payment for clothing",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

const statusStyles: Record<PaymentStatus, string> = {
  Successful: "bg-green-50 text-green-700",
  Pending: "bg-amber-50 text-amber-700",
  Failed: "bg-red-50 text-red-700",
  Refunded: "bg-purple-50 text-purple-700",
};

export default function PaymentsPage() {
  const [transactions, setTransactions] =
    useState<Transaction[]>(initialTransactions);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const pageSize = 6;

  const filteredTransactions = useMemo(() => {
    const query = search.toLowerCase();

    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.id.toLowerCase().includes(query) ||
        transaction.reference.toLowerCase().includes(query) ||
        transaction.orderId.toLowerCase().includes(query) ||
        transaction.buyer.toLowerCase().includes(query) ||
        transaction.seller.toLowerCase().includes(query) ||
        transaction.store.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        transaction.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" ||
        transaction.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [transactions, search, statusFilter, methodFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / pageSize)
  );

  const paginatedTransactions = filteredTransactions.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const successfulTransactions = transactions.filter(
    (t) => t.status === "Successful"
  );

  const totalCollected = successfulTransactions.reduce(
    (sum, t) => sum + t.amount,
    0
  );

  const totalFees = successfulTransactions.reduce(
    (sum, t) => sum + t.platformFee,
    0
  );

  const totalRefunded = transactions
    .filter((t) => t.status === "Refunded")
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingCount = transactions.filter(
    (t) => t.status === "Pending"
  ).length;

  function exportCSV() {
    const headers = [
      "Transaction ID",
      "Reference",
      "Order ID",
      "Buyer",
      "Seller",
      "Store",
      "Amount",
      "Platform Fee",
      "Seller Amount",
      "Payment Method",
      "Status",
      "Date",
      "Provider",
      "Provider Reference",
    ];

    const rows = filteredTransactions.map((t) => [
      t.id,
      t.reference,
      t.orderId,
      t.buyer,
      t.seller,
      t.store,
      t.amount,
      t.platformFee,
      t.sellerAmount,
      t.method,
      t.status,
      t.date,
      t.provider,
      t.providerReference,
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
    link.download = "sellora-transactions.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setMethodFilter("All");
    setPage(1);
  }

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Payments & Transactions
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor customer payments, transaction records and platform fees.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export transactions
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Successful Payments"
          value={money(totalCollected)}
          subtitle={`${successfulTransactions.length} successful transactions`}
          icon={Wallet}
          iconClass="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Platform Fees"
          value={money(totalFees)}
          subtitle="Fees from successful sample transactions"
          icon={TrendingUp}
          iconClass="bg-green-50 text-green-600"
        />

        <StatCard
          title="Refunded Amount"
          value={money(totalRefunded)}
          subtitle="Recorded refunded transactions"
          icon={RefreshCcw}
          iconClass="bg-purple-50 text-purple-600"
        />

        <StatCard
          title="Pending Payments"
          value={pendingCount.toString()}
          subtitle="Awaiting payment confirmation"
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={20} />
        <div>
          <p className="text-sm font-semibold text-blue-900">
            Payment verification
          </p>
          <p className="mt-1 text-sm leading-5 text-blue-800">
            A transaction should only be marked successful after the payment
            provider confirms it through a verified server-side response or
            reconciliation process. Never trust a browser redirect alone.
          </p>
        </div>
      </div>

      {/* Transaction table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                Transaction History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredTransactions.length} transactions found
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search transactions..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
                />
              </div>

              <button
                onClick={() => setShowFilters((value) => !value)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium ${
                  showFilters
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <Filter size={17} />
                Filters
              </button>
            </div>
          </div>

          {/* Status tabs */}
          <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
            {["All", "Successful", "Pending", "Failed", "Refunded"].map(
              (status) => {
                const count =
                  status === "All"
                    ? transactions.length
                    : transactions.filter((t) => t.status === status).length;

                return (
                  <button
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setPage(1);
                    }}
                    className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium ${
                      statusFilter === status
                        ? "border-blue-600 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {status}
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                      {count}
                    </span>
                  </button>
                );
              }
            )}
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 sm:grid-cols-3">
              <FilterSelect
                label="Payment method"
                value={methodFilter}
                onChange={(value) => {
                  setMethodFilter(value);
                  setPage(1);
                }}
                options={[
                  "All",
                  "Card",
                  "Bank Transfer",
                  "USSD",
                  "Wallet",
                ]}
              />

              <div className="flex items-end">
                <button
                  onClick={resetFilters}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100"
                >
                  Reset filters
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Transaction</th>
                <th className="px-5 py-4 font-semibold">Buyer / Store</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Method</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-900">
                      {transaction.id}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {transaction.reference}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Order: {transaction.orderId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {transaction.buyer}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {transaction.store}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-bold text-gray-900">
                      {money(transaction.amount)}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      Fee: {money(transaction.platformFee)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CreditCard size={16} className="text-gray-400" />
                      {transaction.method}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[transaction.status]}`}
                    >
                      {transaction.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {transaction.date}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        setSelectedTransaction(transaction)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} />
                      Details
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedTransactions.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Receipt size={22} />
                    </div>
                    <p className="mt-3 font-semibold text-gray-800">
                      No transactions found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                    <button
                      onClick={resetFilters}
                      className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredTransactions.length === 0
                ? 0
                : (page - 1) * pageSize + 1}
              {" - "}
              {Math.min(page * pageSize, filteredTransactions.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredTransactions.length}
            </span>{" "}
            transactions
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() =>
                setPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Transaction details */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="font-bold text-gray-900">
                  Transaction details
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedTransaction.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedTransaction(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-xl bg-gray-50 p-5 text-center">
                <p className="text-sm text-gray-500">
                  Transaction amount
                </p>
                <h3 className="mt-2 text-3xl font-bold text-gray-900">
                  {money(selectedTransaction.amount)}
                </h3>
                <span
                  className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedTransaction.status]}`}
                >
                  {selectedTransaction.status}
                </span>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-bold text-gray-900">
                  Payment information
                </h4>
                <div className="space-y-3">
                  <DetailRow
                    label="Transaction ID"
                    value={selectedTransaction.id}
                  />
                  <DetailRow
                    label="Sellora reference"
                    value={selectedTransaction.reference}
                  />
                  <DetailRow
                    label="Provider reference"
                    value={selectedTransaction.providerReference}
                  />
                  <DetailRow
                    label="Order ID"
                    value={selectedTransaction.orderId}
                  />
                  <DetailRow
                    label="Payment provider"
                    value={selectedTransaction.provider}
                  />
                  <DetailRow
                    label="Payment method"
                    value={selectedTransaction.method}
                  />
                  <DetailRow
                    label="Date"
                    value={selectedTransaction.date}
                  />
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <h4 className="mb-3 text-sm font-bold text-gray-900">
                  Parties involved
                </h4>
                <div className="space-y-3">
                  <DetailRow
                    label="Buyer"
                    value={selectedTransaction.buyer}
                  />
                  <DetailRow
                    label="Buyer email"
                    value={selectedTransaction.buyerEmail}
                  />
                  <DetailRow
                    label="Seller"
                    value={selectedTransaction.seller}
                  />
                  <DetailRow
                    label="Store"
                    value={selectedTransaction.store}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-gray-200 p-4">
                <h4 className="mb-3 text-sm font-bold text-gray-900">
                  Payment breakdown
                </h4>
                <div className="space-y-3">
                  <DetailRow
                    label="Gross payment"
                    value={money(selectedTransaction.amount)}
                  />
                  <DetailRow
                    label="Platform fee"
                    value={money(selectedTransaction.platformFee)}
                  />
                  <DetailRow
                    label="Seller allocation"
                    value={money(selectedTransaction.sellerAmount)}
                  />
                  <div className="border-t border-gray-100 pt-3">
                    <DetailRow
                      label="Description"
                      value={selectedTransaction.description}
                    />
                  </div>
                </div>
              </div>

              <p className="text-xs leading-5 text-gray-400">
                This breakdown is sample data. Actual provider fees, taxes,
                settlement amounts, and seller balances must be calculated
                from verified payment and ledger records.
              </p>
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
  subtitle,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: typeof Wallet;
  iconClass: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-500">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="break-all text-sm font-semibold text-gray-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}
