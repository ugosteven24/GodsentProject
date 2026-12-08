
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Trash2,
  ChevronLeft,
  ChevronRight,
  X,
  Filter,
  AlertTriangle,
  Store,
  User,
  CalendarDays,
  Tag,
  Image as ImageIcon,
} from "lucide-react";

type ProductStatus = "Approved" | "Pending" | "Rejected" | "Suspended";

type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  store: string;
  seller: string;
  status: ProductStatus;
  stock: number;
  createdAt: string;
  image: string;
  sku: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Classic Leather Handbag",
    description: "Premium leather handbag suitable for everyday use.",
    price: 45000,
    category: "Fashion",
    store: "Grace Fashion House",
    seller: "Grace Okoro",
    status: "Approved",
    stock: 15,
    createdAt: "Dec 02, 2026",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    sku: "FAS-001",
  },
  {
    id: 2,
    name: "Wireless Bluetooth Headphones",
    description: "Wireless headphones with noise cancellation and long battery life.",
    price: 38000,
    category: "Electronics",
    store: "DP Electronics",
    seller: "Daniel Peters",
    status: "Pending",
    stock: 20,
    createdAt: "Dec 03, 2026",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    sku: "ELE-002",
  },
  {
    id: 3,
    name: "Women's Sneakers",
    description: "Comfortable casual sneakers for everyday activities.",
    price: 28000,
    category: "Shoes",
    store: "Chika Footwear",
    seller: "Chika Nwosu",
    status: "Approved",
    stock: 32,
    createdAt: "Dec 03, 2026",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    sku: "SHO-003",
  },
  {
    id: 4,
    name: "Vitamin C Face Serum",
    description: "Facial skincare serum for daily skincare routines.",
    price: 12000,
    category: "Beauty",
    store: "Blessing Beauty Store",
    seller: "Blessing Eze",
    status: "Pending",
    stock: 45,
    createdAt: "Dec 04, 2026",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
    sku: "BEA-004",
  },
  {
    id: 5,
    name: "Modern Table Lamp",
    description: "Modern decorative lamp for bedrooms and living rooms.",
    price: 22000,
    category: "Home & Living",
    store: "Home Comfort NG",
    seller: "David James",
    status: "Rejected",
    stock: 8,
    createdAt: "Dec 04, 2026",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
    sku: "HOM-005",
  },
  {
    id: 6,
    name: "Smartphone 128GB",
    description: "Android smartphone with 128GB storage.",
    price: 285000,
    category: "Electronics",
    store: "Urban Tech Hub",
    seller: "Samuel Okafor",
    status: "Approved",
    stock: 12,
    createdAt: "Dec 05, 2026",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    sku: "ELE-006",
  },
  {
    id: 7,
    name: "Office Chair",
    description: "Ergonomic adjustable office chair.",
    price: 95000,
    category: "Home & Living",
    store: "Home Comfort NG",
    seller: "David James",
    status: "Suspended",
    stock: 5,
    createdAt: "Dec 05, 2026",
    image: "https://images.unsplash.com/photo-1505843490701-5be5d1b1e823?w=500",
    sku: "HOM-007",
  },
  {
    id: 8,
    name: "Men's Wristwatch",
    description: "Stylish wristwatch suitable for formal and casual outfits.",
    price: 55000,
    category: "Fashion",
    store: "Grace Fashion House",
    seller: "Grace Okoro",
    status: "Pending",
    stock: 18,
    createdAt: "Dec 06, 2026",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    sku: "FAS-008",
  },
];

const statuses: ProductStatus[] = [
  "Approved",
  "Pending",
  "Rejected",
  "Suspended",
];

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    product: Product;
    action: "approve" | "reject" | "suspend" | "delete";
  } | null>(null);
  const [notice, setNotice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const perPage = 6;

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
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

      const matchesStatus =
        statusFilter === "All" || product.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || product.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [products, search, statusFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * perPage,
    currentPage * perPage
  );

  const pendingCount = products.filter((p) => p.status === "Pending").length;
  const approvedCount = products.filter((p) => p.status === "Approved").length;
  const suspendedCount = products.filter((p) => p.status === "Suspended").length;

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function executeAction() {
    if (!confirmAction) return;

    const { product, action } = confirmAction;

    if (action === "delete") {
      setProducts((previous) =>
        previous.filter((item) => item.id !== product.id)
      );
      setNotice(`${product.name} has been removed.`);
    } else {
      const newStatus: ProductStatus =
        action === "approve"
          ? "Approved"
          : action === "reject"
            ? "Rejected"
            : "Suspended";

      setProducts((previous) =>
        previous.map((item) =>
          item.id === product.id
            ? { ...item, status: newStatus }
            : item
        )
      );

      setNotice(`${product.name} has been ${newStatus.toLowerCase()}.`);
    }

    setConfirmAction(null);
    setSelectedProduct(null);
    setCurrentPage(1);
  }

  function exportCSV() {
    const headers = [
      "Product",
      "SKU",
      "Store",
      "Seller",
      "Category",
      "Price",
      "Stock",
      "Status",
      "Created At",
    ];

    const rows = filteredProducts.map((product) => [
      product.name,
      product.sku,
      product.store,
      product.seller,
      product.category,
      product.price,
      product.stock,
      product.status,
      product.createdAt,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sellora-products.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
          <span>Products</span>
          <span>/</span>
          <span className="text-blue-600">All Products</span>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Products
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage product listings across the Sellora marketplace.
            </p>
          </div>

          <button
            onClick={exportCSV}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Export Products
          </button>
        </div>
      </div>

      {/* Notification */}
      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Close notification">
            <X size={17} />
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Products"
          value={products.length.toString()}
          icon={<Package size={21} />}
          color="blue"
        />

        <SummaryCard
          title="Approved Products"
          value={approvedCount.toString()}
          icon={<CheckCircle size={21} />}
          color="green"
        />

        <SummaryCard
          title="Pending Approval"
          value={pendingCount.toString()}
          icon={<Clock size={21} />}
          color="orange"
        />

        <SummaryCard
          title="Suspended Products"
          value={suspendedCount.toString()}
          icon={<AlertTriangle size={21} />}
          color="red"
        />
      </div>

      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {["All", ...statuses].map((status) => (
          <button
            key={status}
            onClick={() => {
              setStatusFilter(status);
              setCurrentPage(1);
            }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              statusFilter === status
                ? "bg-blue-600 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            {status}
            <span className="ml-2 text-xs opacity-75">
              {status === "All"
                ? products.length
                : products.filter((p) => p.status === status).length}
            </span>
          </button>
        ))}
      </div>

      {/* Product table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              All Products
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredProducts.length} products found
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

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Store / Seller</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Price</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-12 w-12 rounded-lg border border-gray-100 object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          SKU: {product.sku}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {product.store}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {product.seller}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {product.category}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(product.price)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {product.stock}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={product.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        title="View product"
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() =>
                          setConfirmAction({ product, action: "delete" })
                        }
                        title="Remove product"
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <Package className="mx-auto text-gray-300" size={28} />
                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No products found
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
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
            ))}

            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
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

      {/* Product details modal */}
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
                  Product Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Review product information and listing status.
                </p>
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                aria-label="Close details"
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="h-52 w-full rounded-xl object-cover"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedProduct.name}
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    SKU: {selectedProduct.sku}
                  </p>
                </div>
                <StatusBadge status={selectedProduct.status} />
              </div>

              <p className="text-sm leading-6 text-gray-600">
                {selectedProduct.description}
              </p>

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
                  label="Date Submitted"
                  value={selectedProduct.createdAt}
                />
              </div>

              <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-5">
                {selectedProduct.status !== "Approved" && (
                  <button
                    onClick={() =>
                      setConfirmAction({
                        product: selectedProduct,
                        action: "approve",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-medium text-white hover:bg-green-700"
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>
                )}

                {selectedProduct.status !== "Rejected" && (
                  <button
                    onClick={() =>
                      setConfirmAction({
                        product: selectedProduct,
                        action: "reject",
                      })
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertTriangle size={23} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {confirmAction.action === "approve"
                ? "Approve product?"
                : confirmAction.action === "reject"
                  ? "Reject product?"
                  : confirmAction.action === "suspend"
                    ? "Suspend product?"
                    : "Remove product?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Are you sure you want to{" "}
              {confirmAction.action}{" "}
              <span className="font-semibold text-gray-800">
                {confirmAction.product.name}
              </span>
              ?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={executeAction}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                  confirmAction.action === "delete" ||
                  confirmAction.action === "reject" ||
                  confirmAction.action === "suspend"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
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

function SummaryCard({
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
        <div className={`rounded-lg p-2.5 ${colors[color]}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: ProductStatus }) {
  const styles: Record<ProductStatus, string> = {
    Approved: "bg-green-50 text-green-700",
    Pending: "bg-amber-50 text-amber-700",
    Rejected: "bg-red-50 text-red-700",
    Suspended: "bg-gray-100 text-gray-700",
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
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="truncate text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
