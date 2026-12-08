
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Store,
  Plus,
  Package,
  Eye,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Edit,
  Trash2,
  ExternalLink,
  Settings,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  Filter,
  TrendingUp,
  Image as ImageIcon,
  ShoppingBag,
  ArrowUpRight,
  BarChart3,
  Camera,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  views: number;
  likes: number;
  availability: "available" | "sold" | "unavailable";
  status: "active" | "draft" | "rejected";
  date: string;
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 28500,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    views: 1240,
    likes: 86,
    availability: "available",
    status: "active",
    date: "Dec 5, 2026",
  },
  {
    id: 2,
    name: "Luxury Women's Handbag",
    price: 35000,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    views: 890,
    likes: 54,
    availability: "available",
    status: "active",
    date: "Dec 4, 2026",
  },
  {
    id: 3,
    name: "Smart Wrist Watch",
    price: 22000,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    views: 650,
    likes: 32,
    availability: "sold",
    status: "active",
    date: "Dec 3, 2026",
  },
  {
    id: 4,
    name: "Classic Men's Sneakers",
    price: 45000,
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    views: 430,
    likes: 21,
    availability: "available",
    status: "draft",
    date: "Dec 2, 2026",
  },
  {
    id: 5,
    name: "Modern Living Room Chair",
    price: 85000,
    category: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=500",
    views: 320,
    likes: 18,
    availability: "unavailable",
    status: "active",
    date: "Dec 1, 2026",
  },
];

const tabs = ["Overview", "Products", "Posts", "About"];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

function AvailabilityBadge({
  availability,
}: {
  availability: Product["availability"];
}) {
  const styles = {
    available: "bg-green-50 text-green-700",
    sold: "bg-blue-50 text-blue-700",
    unavailable: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${styles[availability]}`}
    >
      {availability}
    </span>
  );
}

export default function MyStorePage() {
  const [products, setProducts] = useState(initialProducts);
  const [activeTab, setActiveTab] = useState("Overview");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [menuId, setMenuId] = useState<number | null>(null);

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (p) => p.status === "active"
  ).length;

  const availableProducts = products.filter(
    (p) => p.availability === "available"
  ).length;

  const totalViews = products.reduce((sum, p) => sum + p.views, 0);
  const totalLikes = products.reduce((sum, p) => sum + p.likes, 0);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      product.status === filter ||
      product.availability === filter;

    return matchesSearch && matchesFilter;
  });

  function updateAvailability(
    id: number,
    availability: Product["availability"]
  ) {
    setProducts((previous) =>
      previous.map((product) =>
        product.id === id
          ? { ...product, availability }
          : product
      )
    );
    setMenuId(null);
  }

  function deleteProduct(id: number) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
    setMenuId(null);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* STORE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              My Store
            </h1>
            <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">
              <CheckCircle2 size={12} />
              Approved
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Manage your business, products and store activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/store/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
          >
            <Settings size={16} />
            Store settings
          </Link>

          <Link
            href="/store/products/create"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
          >
            <Plus size={17} />
            Add product
          </Link>
        </div>
      </div>

      {/* STORE COVER */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="relative h-40 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 sm:h-52">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400"
            alt="Store cover"
            className="h-full w-full object-cover opacity-60"
          />

          <button className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-black/30 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/50">
            <Camera size={15} />
            Edit cover
          </button>
        </div>

        <div className="relative flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-12 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="relative">
              <img
                src="https://i.pravatar.cc/200?img=12"
                alt="Store profile"
                className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-sm"
              />

              <button
                className="absolute bottom-1 right-1 rounded-full bg-orange-500 p-1.5 text-white shadow"
                title="Edit store image"
              >
                <Camera size={13} />
              </button>
            </div>

            <div className="pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">
                  David Electronics
                </h2>
                <CheckCircle2
                  size={17}
                  className="text-blue-500"
                />
              </div>

              <p className="mt-0.5 text-xs text-gray-500">
                @david_electronics
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={13} />
                  Owerri, Imo State
                </span>

                <span className="flex items-center gap-1">
                  <CalendarDays size={13} />
                  Joined December 2026
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/store/edit"
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              <Edit size={15} />
              Edit store
            </Link>

            <Link
              href="/store/david-electronics"
              className="flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-gray-800"
            >
              <ExternalLink size={15} />
              View public store
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-100 px-5 py-4">
          <p className="max-w-3xl text-sm leading-relaxed text-gray-600">
            Your trusted destination for quality electronics,
            accessories and gadgets at affordable prices.
          </p>
        </div>
      </div>

      {/* STORE NAVIGATION */}
      <div className="flex gap-6 overflow-x-auto border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative shrink-0 pb-3 text-sm font-semibold transition ${
              activeTab === tab
                ? "text-orange-600"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab}

            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-orange-500" />
            )}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {activeTab === "Overview" && (
        <div className="space-y-6">

          {/* STATISTICS */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                label: "Total products",
                value: totalProducts,
                icon: Package,
                color: "bg-orange-50 text-orange-600",
              },
              {
                label: "Product views",
                value: totalViews.toLocaleString(),
                icon: Eye,
                color: "bg-blue-50 text-blue-600",
              },
              {
                label: "Total likes",
                value: totalLikes.toLocaleString(),
                icon: Heart,
                color: "bg-pink-50 text-pink-600",
              },
              {
                label: "Available products",
                value: availableProducts,
                icon: CheckCircle2,
                color: "bg-green-50 text-green-600",
              },
            ].map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500">
                      {stat.label}
                    </span>

                    <div className={`rounded-xl p-2 ${stat.color}`}>
                      <Icon size={18} />
                    </div>
                  </div>

                  <p className="mt-4 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>

          {/* STORE ACTIVITY */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-900">
                    Store performance
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Product engagement overview
                  </p>
                </div>

                <Link
                  href="/store/analytics"
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700"
                >
                  View analytics
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Eye size={16} />
                    <span className="text-xs">Product views</span>
                  </div>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    {totalViews.toLocaleString()}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-green-600">
                    <TrendingUp size={13} />
                    Demo metric
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <Heart size={16} />
                    <span className="text-xs">Product likes</span>
                  </div>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    {totalLikes}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-400">
                    Across all products
                  </p>
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-orange-50 p-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-white p-2 text-orange-600">
                    <BarChart3 size={19} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">
                      Grow your store
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600">
                      Add quality product photos and clear descriptions
                      to help buyers understand what you sell.
                    </p>
                    <Link
                      href="/store/products/create"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-orange-600"
                    >
                      Add a product <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* STORE QUICK ACTIONS */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h3 className="font-bold text-gray-900">
                Quick actions
              </h3>

              <div className="mt-4 space-y-2">
                <Link
                  href="/store/products/create"
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <div className="rounded-lg bg-orange-50 p-2 text-orange-600">
                    <Plus size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Add product
                    </p>
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      List a new product
                    </p>
                  </div>
                </Link>

                <Link
                  href="/store/posts/create"
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <ImageIcon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Create post
                    </p>
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      Share an update
                    </p>
                  </div>
                </Link>

                <Link
                  href="/store/settings"
                  className="flex items-center gap-3 rounded-xl border border-gray-100 p-3 transition hover:border-orange-200 hover:bg-orange-50"
                >
                  <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <Settings size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Store settings
                    </p>
                    <p className="mt-0.5 text-[10px] text-gray-500">
                      Update business information
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* RECENT PRODUCTS */}
          <ProductTable
            products={products.slice(0, 4)}
            menuId={menuId}
            setMenuId={setMenuId}
            updateAvailability={updateAvailability}
            deleteProduct={deleteProduct}
            showViewAll={() => setActiveTab("Products")}
          />
        </div>
      )}

      {/* PRODUCTS */}
      {activeTab === "Products" && (
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-bold text-gray-900">
                Your products
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Manage your product listings and availability.
              </p>
            </div>

            <Link
              href="/store/products/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
            >
              <Plus size={16} />
              Add product
            </Link>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-xs text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="all">All products</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="rejected">Rejected</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>

          <ProductTable
            products={filteredProducts}
            menuId={menuId}
            setMenuId={setMenuId}
            updateAvailability={updateAvailability}
            deleteProduct={deleteProduct}
          />
        </div>
      )}

      {/* POSTS */}
      {activeTab === "Posts" && (
        <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <ImageIcon size={28} />
          </div>
          <h3 className="mt-4 font-bold text-gray-900">
            Your store posts
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
            Share product updates, promotions and business news with
            people following your store.
          </p>
          <Link
            href="/store/posts/create"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-xs font-semibold text-white hover:bg-orange-600"
          >
            <Plus size={16} />
            Create a post
          </Link>
        </div>
      )}

      {/* ABOUT */}
      {activeTab === "About" && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">
              Store information
            </h3>
            <Link
              href="/store/edit"
              className="flex items-center gap-2 text-xs font-semibold text-orange-600"
            >
              <Edit size={15} />
              Edit information
            </Link>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-xs text-gray-400">Store name</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                David Electronics
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Username</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                @david_electronics
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Description</p>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-gray-700">
                Your trusted destination for quality electronics,
                accessories and gadgets at affordable prices.
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Location</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                Owerri, Imo State, Nigeria
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Store status</p>
              <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                <CheckCircle2 size={14} />
                Approved
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductTable({
  products,
  menuId,
  setMenuId,
  updateAvailability,
  deleteProduct,
  showViewAll,
}: {
  products: Product[];
  menuId: number | null;
  setMenuId: (id: number | null) => void;
  updateAvailability: (
    id: number,
    availability: Product["availability"]
  ) => void;
  deleteProduct: (id: number) => void;
  showViewAll?: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <h3 className="font-bold text-gray-900">
          {showViewAll ? "Recent products" : "Product listings"}
        </h3>

        {showViewAll && (
          <button
            onClick={showViewAll}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            View all
          </button>
        )}
      </div>

      {products.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <Package size={30} className="mx-auto text-gray-300" />
          <p className="mt-3 text-sm font-semibold text-gray-700">
            No products found
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Try a different search or filter.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Product",
                    "Price",
                    "Views",
                    "Availability",
                    "Status",
                    "",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-gray-400"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="min-w-0">
                          <p className="max-w-48 truncate text-xs font-semibold text-gray-800">
                            {product.name}
                          </p>
                          <p className="mt-1 text-[10px] text-gray-400">
                            {product.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-xs font-bold text-gray-800">
                      {formatPrice(product.price)}
                    </td>

                    <td className="px-5 py-3 text-xs text-gray-600">
                      {product.views.toLocaleString()}
                    </td>

                    <td className="px-5 py-3">
                      <AvailabilityBadge
                        availability={product.availability}
                      />
                    </td>

                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${
                          product.status === "active"
                            ? "bg-green-50 text-green-700"
                            : product.status === "draft"
                              ? "bg-gray-100 text-gray-600"
                              : "bg-red-50 text-red-600"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="relative px-5 py-3">
                      <button
                        onClick={() =>
                          setMenuId(
                            menuId === product.id ? null : product.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>

                      {menuId === product.id && (
                        <div className="absolute right-5 top-12 z-30 w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                          <Link
                            href={`/store/products/${product.id}/edit`}
                            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-gray-600 hover:bg-gray-50"
                          >
                            <Edit size={14} />
                            Edit product
                          </Link>

                          {(
                            [
                              "available",
                              "sold",
                              "unavailable",
                            ] as const
                          )
                            .filter(
                              (status) =>
                                status !== product.availability
                            )
                            .map((status) => (
                              <button
                                key={status}
                                onClick={() =>
                                  updateAvailability(product.id, status)
                                }
                                className="block w-full rounded-lg px-3 py-2.5 text-left text-xs capitalize text-gray-600 hover:bg-gray-50"
                              >
                                Mark as {status}
                              </button>
                            ))}

                          <button
                            onClick={() => deleteProduct(product.id)}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete product
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE PRODUCT LIST */}
          <div className="divide-y divide-gray-100 md:hidden">
            {products.map((product) => (
              <div key={product.id} className="flex gap-3 p-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h4 className="line-clamp-2 text-xs font-semibold text-gray-800">
                    {product.name}
                  </h4>
                  <p className="mt-1 text-sm font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <AvailabilityBadge
                      availability={product.availability}
                    />
                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold capitalize text-gray-600">
                      {product.status}
                    </span>
                  </div>

                  <p className="mt-2 text-[10px] text-gray-400">
                    {product.views} views · {product.likes} likes
                  </p>
                </div>

                <button
                  onClick={() =>
                    setMenuId(
                      menuId === product.id ? null : product.id
                    )
                  }
                  className="h-fit rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                >
                  <MoreHorizontal size={18} />
                </button>

                {menuId === product.id && (
                  <div className="absolute right-5 z-30 mt-8 w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                    <Link
                      href={`/store/products/${product.id}/edit`}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-gray-600 hover:bg-gray-50"
                    >
                      <Edit size={14} />
                      Edit product
                    </Link>

                    {(
                      [
                        "available",
                        "sold",
                        "unavailable",
                      ] as const
                    )
                      .filter(
                        (status) => status !== product.availability
                      )
                      .map((status) => (
                        <button
                          key={status}
                          onClick={() =>
                            updateAvailability(product.id, status)
                          }
                          className="block w-full rounded-lg px-3 py-2.5 text-left text-xs capitalize text-gray-600 hover:bg-gray-50"
                        >
                          Mark as {status}
                        </button>
                      ))}

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                      Delete product
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
