
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Clock,
  Package,
  Eye,
  CheckCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Store,
  User,
  CalendarDays,
  Tag,
  Filter,
  AlertTriangle,
} from "lucide-react";

type PendingProduct = {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  category: string;
  store: string;
  seller: string;
  stock: number;
  submittedAt: string;
  image: string;
};

const initialProducts: PendingProduct[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description:
      "Premium wireless headphones with clear sound, noise reduction and long battery life.",
    sku: "ELE-002",
    price: 38000,
    category: "Electronics",
    store: "DP Electronics",
    seller: "Daniel Peters",
    stock: 20,
    submittedAt: "Dec 03, 2026",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Vitamin C Face Serum",
    description:
      "Facial skincare serum for daily skincare routines.",
    sku: "BEA-004",
    price: 12000,
    category: "Beauty",
    store: "Blessing Beauty Store",
    seller: "Blessing Eze",
    stock: 45,
    submittedAt: "Dec 04, 2026",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
  },
  {
    id: 3,
    name: "Men's Wristwatch",
    description:
      "Stylish wristwatch suitable for formal and casual outfits.",
    sku: "FAS-008",
    price: 55000,
    category: "Fashion",
    store: "Grace Fashion House",
    seller: "Grace Okoro",
    stock: 18,
    submittedAt: "Dec 06, 2026",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 4,
    name: "Leather Office Bag",
    description:
      "Durable office bag with multiple compartments for work essentials.",
    sku: "FAS-009",
    price: 32000,
    category: "Fashion",
    store: "Mary Collections",
    seller: "Mary Johnson",
    stock: 14,
    submittedAt: "Dec 06, 2026",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
  },
  {
    id: 5,
    name: "Portable Blender",
    description:
      "Rechargeable portable blender for smoothies and fresh drinks.",
    sku: "HOM-010",
    price: 27000,
    category: "Home & Living",
    store: "Home Comfort NG",
    seller: "David James",
    stock: 25,
    submittedAt: "Dec 07, 2026",
    image:
      "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600",
  },
];

type Decision = {
  product: PendingProduct;
  action: "approve" | "reject";
};

export default function PendingProductsPage() {
  const [products, setProducts] =
    useState<PendingProduct[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] =
    useState<PendingProduct | null>(null);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [reason, setReason] = useState("");
  const [notice, setNotice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 5;

  const categories = useMemo(
    () => [
      "All",
      ...new Set(products.map((product) => product.category)),
    ],
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.store.toLowerCase().includes(query) ||
        product.seller.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / perPage)
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const totalValue = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function openDecision(
    product: PendingProduct,
    action: "approve" | "reject"
  ) {
    setDecision({ product, action });
    setReason("");
  }

  function confirmDecision() {
    if (!decision) return;

    if (decision.action === "reject" && !reason.trim()) {
      setNotice("Please provide a reason for rejecting this product.");
      return;
    }

    const { product, action } = decision;

    setProducts((previous) =>
      previous.filter((item) => item.id !== product.id)
    );

    setSelectedProduct(null);
    setDecision(null);
    setCurrentPage(1);

    setNotice(
      action === "approve"
        ? `${product.name} has been approved.`
        : `${product.name} has been rejected.`
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Products</span>
          <span>/</span>
          <span className="text-blue-600">Pending Approval</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Pending Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Review product listings submitted by sellers before publishing.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
            <Clock size={21} className="text-amber-600" />
            <div>
              <p className="text-lg font-bold text-amber-700">
                {products.length}
              </p>
              <p className="text-xs text-amber-700">
                Awaiting review
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {notice}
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
          title="Pending Products"
          value={products.length.toString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Categories"
          value={(categories.length - 1).toString()}
          icon={<Tag size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Combined Listing Value"
          value={formatCurrency(totalValue)}
          icon={<Package size={21} />}
          color="purple"
        />
      </div>

      {/* Product applications */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Product Submissions
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredProducts.length} pending products found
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
                placeholder="Search products..."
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

        {/* Product cards */}
        <div className="divide-y divide-gray-100">
          {paginatedProducts.map((product) => (
            <div
              key={product.id}
              className="p-5 transition hover:bg-gray-50/60"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl border border-gray-100 object-cover"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-gray-900">
                        {product.name}
                      </h3>

                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                        Pending
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500">
                      {product.store} · {product.seller}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                      <span className="font-semibold text-gray-800">
                        {formatCurrency(product.price)}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Package size={14} />
                        {product.stock} in stock
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Tag size={14} />
                        {product.category}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {product.submittedAt}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                      SKU: {product.sku}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:shrink-0">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="flex items-center gap-2 rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Eye size={16} />
                    Review
                  </button>

                  <button
                    onClick={() => openDecision(product, "approve")}
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-3.5 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>

                  <button
                    onClick={() => openDecision(product, "reject")}
                    className="flex items-center gap-2 rounded-lg border border-red-200 px-3.5 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}

          {paginatedProducts.length === 0 && (
            <div className="px-5 py-16 text-center">
              <CheckCircle
                size={28}
                className="mx-auto text-gray-300"
              />
              <p className="mt-3 text-sm font-semibold text-gray-800">
                No pending products
              </p>
              <p className="mt-1 text-xs text-gray-500">
                There are no products matching your search.
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredProducts.length === 0
                ? 0
                : (currentPage - 1) * perPage + 1}
              -
              {Math.min(currentPage * perPage, filteredProducts.length)}
            </span>{" "}
            of {filteredProducts.length} products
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

      {/* Product review modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  Review Product
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Inspect the listing before making a decision.
                </p>
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close review"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-56 w-full rounded-xl object-cover"
              />

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedProduct.name}
                  </h4>
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-700">
                    Pending
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selectedProduct.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-4">
                <div>
                  <p className="text-xs text-gray-500">Selling Price</p>
                  <p className="mt-1 font-bold text-gray-900">
                    {formatCurrency(selectedProduct.price)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Available Stock</p>
                  <p className="mt-1 font-bold text-gray-900">
                    {selectedProduct.stock}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <DetailRow
                  icon={<Store size={17} />}
                  label="Store"
                  value={selectedProduct.store}
                />
                <DetailRow
                  icon={<User size={17} />}
                  label="Seller"
                  value={selectedProduct.seller}
                />
                <DetailRow
                  icon={<Tag size={17} />}
                  label="Category"
                  value={selectedProduct.category}
                />
                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Submitted"
                  value={selectedProduct.submittedAt}
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                <button
                  onClick={() => {
                    openDecision(selectedProduct, "reject");
                    setSelectedProduct(null);
                  }}
                  className="flex-1 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
                >
                  Reject Product
                </button>

                <button
                  onClick={() => {
                    openDecision(selectedProduct, "approve");
                    setSelectedProduct(null);
                  }}
                  className="flex-1 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                >
                  Approve Product
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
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
                <CheckCircle size={23} />
              ) : (
                <XCircle size={23} />
              )}
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {decision.action === "approve"
                ? "Approve this product?"
                : "Reject this product?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to {decision.action}{" "}
              <span className="font-semibold text-gray-800">
                {decision.product.name}
              </span>
              .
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
                  placeholder="Explain why this product is being rejected..."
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
                Confirm {decision.action === "approve" ? "Approval" : "Rejection"}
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
