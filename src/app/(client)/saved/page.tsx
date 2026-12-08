
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Search,
  Heart,
  ShoppingBag,
  Trash2,
  SlidersHorizontal,
  Grid2X2,
  List,
  ArrowUpDown,
  MapPin,
  Store,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  condition: string;
  location: string;
  seller: string;
  sellerAvatar: string;
  image: string;
  savedDate: string;
  availability: "available" | "sold" | "unavailable";
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 28500,
    oldPrice: 35000,
    category: "Electronics",
    condition: "Brand New",
    location: "Owerri, Imo",
    seller: "David Electronics",
    sellerAvatar: "https://i.pravatar.cc/150?img=12",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    savedDate: "Today",
    availability: "available",
  },
  {
    id: 2,
    name: "Luxury Women's Handbag",
    price: 35000,
    category: "Fashion",
    condition: "Brand New",
    location: "Port Harcourt, Rivers",
    seller: "Grace Collections",
    sellerAvatar: "https://i.pravatar.cc/150?img=44",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    savedDate: "Yesterday",
    availability: "available",
  },
  {
    id: 3,
    name: "Smart Wrist Watch",
    price: 22000,
    oldPrice: 27000,
    category: "Electronics",
    condition: "Brand New",
    location: "Enugu, Enugu",
    seller: "Michael Stores",
    sellerAvatar: "https://i.pravatar.cc/150?img=11",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    savedDate: "Yesterday",
    availability: "available",
  },
  {
    id: 4,
    name: "Classic Men's Sneakers",
    price: 45000,
    category: "Fashion",
    condition: "Brand New",
    location: "Lagos, Lagos",
    seller: "Jennifer Fashion",
    sellerAvatar: "https://i.pravatar.cc/150?img=47",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    savedDate: "2 days ago",
    availability: "sold",
  },
  {
    id: 5,
    name: "Modern Living Room Chair",
    price: 85000,
    category: "Home & Living",
    condition: "Brand New",
    location: "Owerri, Imo",
    seller: "Home Comfort",
    sellerAvatar: "https://i.pravatar.cc/150?img=32",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
    savedDate: "3 days ago",
    availability: "available",
  },
  {
    id: 6,
    name: "Digital Camera",
    price: 125000,
    oldPrice: 140000,
    category: "Electronics",
    condition: "Used - Excellent",
    location: "Abuja, FCT",
    seller: "Tech World",
    sellerAvatar: "https://i.pravatar.cc/150?img=60",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    savedDate: "4 days ago",
    availability: "unavailable",
  },
];

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty",
  "Other",
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);
}

export default function SavedPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("recent");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showUnavailable, setShowUnavailable] = useState(true);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.seller.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesAvailability =
        showUnavailable || product.availability === "available";

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAvailability
      );
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort, showUnavailable]);

  function removeProduct(id: number) {
    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );
  }

  const availableCount = products.filter(
    (product) => product.availability === "available"
  ).length;

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Saved Products
            </h1>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-600">
              {products.length}
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Keep track of products you are interested in.
          </p>
        </div>

        <Link
          href="/explore"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          <ShoppingBag size={17} />
          Discover products
        </Link>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-gray-500">
            <Bookmark size={17} />
            <span className="text-xs font-medium">Total saved</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {products.length}
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-2 text-gray-500">
            <ShoppingBag size={17} />
            <span className="text-xs font-medium">Available products</span>
          </div>
          <p className="mt-3 text-2xl font-bold text-green-600">
            {availableCount}
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-1">
          <div className="flex items-center gap-2 text-gray-500">
            <Heart size={17} />
            <span className="text-xs font-medium">Your collection</span>
          </div>
          <p className="mt-3 text-lg font-bold text-gray-900">
            Personal wishlist
          </p>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">

        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your saved products..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-orange-400 focus:bg-white"
            />
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 sm:flex-none">
              <ArrowUpDown
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-8 text-xs font-medium text-gray-600 outline-none focus:border-orange-400 sm:w-44"
              >
                <option value="recent">Recently saved</option>
                <option value="low">Price: Low to high</option>
                <option value="high">Price: High to low</option>
              </select>
            </div>

            <div className="flex rounded-xl border border-gray-200 p-1">
              <button
                onClick={() => setView("grid")}
                className={`rounded-lg p-2 ${
                  view === "grid"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-400 hover:bg-gray-50"
                }`}
                title="Grid view"
              >
                <Grid2X2 size={18} />
              </button>

              <button
                onClick={() => setView("list")}
                className={`rounded-lg p-2 ${
                  view === "list"
                    ? "bg-orange-50 text-orange-600"
                    : "text-gray-400 hover:bg-gray-50"
                }`}
                title="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                category === item
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-500">
          <input
            type="checkbox"
            checked={showUnavailable}
            onChange={(event) =>
              setShowUnavailable(event.target.checked)
            }
            className="h-4 w-4 accent-orange-500"
          />
          Include sold and unavailable products
        </label>
      </div>

      {/* PRODUCT RESULTS HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-gray-900">
            Your collection
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            {filteredProducts.length} product
            {filteredProducts.length === 1 ? "" : "s"} found
          </p>
        </div>
      </div>

      {/* PRODUCT GRID / LIST */}
      {filteredProducts.length > 0 ? (
        <div
          className={
            view === "grid"
              ? "grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "flex flex-col gap-3"
          }
        >
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className={`group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:shadow-md ${
                view === "list"
                  ? "flex flex-col sm:flex-row"
                  : ""
              }`}
            >
              {/* IMAGE */}
              <div
                className={`relative overflow-hidden bg-gray-100 ${
                  view === "grid"
                    ? "aspect-square"
                    : "h-48 sm:h-36 sm:w-40 sm:shrink-0"
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {product.oldPrice && (
                  <span className="absolute left-2 top-2 rounded-md bg-red-500 px-2 py-1 text-[10px] font-bold text-white">
                    SALE
                  </span>
                )}

                {product.availability !== "available" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                    <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-gray-800">
                      {product.availability === "sold"
                        ? "SOLD"
                        : "UNAVAILABLE"}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => removeProduct(product.id)}
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm transition hover:bg-red-50 hover:text-red-500"
                  title="Remove from saved products"
                >
                  <Bookmark size={17} fill="currentColor" />
                </button>
              </div>

              {/* PRODUCT DETAILS */}
              <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[10px] font-semibold uppercase tracking-wide text-orange-600">
                    {product.category}
                  </span>
                  <span className="shrink-0 text-[10px] text-gray-400">
                    {product.savedDate}
                  </span>
                </div>

                <h3 className="mt-2 line-clamp-2 text-sm font-semibold text-gray-900">
                  {product.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>

                  {product.oldPrice && (
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-[11px] text-gray-500">
                  {product.condition}
                </p>

                <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-400">
                  <MapPin size={13} />
                  <span className="truncate">{product.location}</span>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">
                  <img
                    src={product.sellerAvatar}
                    alt={product.seller}
                    className="h-7 w-7 rounded-full object-cover"
                  />

                  <span className="min-w-0 flex-1 truncate text-xs font-medium text-gray-600">
                    {product.seller}
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className={`flex flex-1 items-center justify-center rounded-lg py-2.5 text-xs font-semibold transition ${
                      product.availability === "available"
                        ? "bg-orange-500 text-white hover:bg-orange-600"
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {product.availability === "available"
                      ? "View product"
                      : "View details"}
                  </Link>

                  <button
                    onClick={() => removeProduct(product.id)}
                    className="flex items-center justify-center rounded-lg border border-gray-200 px-3 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                    title="Remove saved product"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-20 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <Bookmark size={30} />
          </div>

          <h3 className="mt-4 text-lg font-bold text-gray-900">
            No saved products found
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
            {products.length === 0
              ? "You haven't saved any products yet. Explore Sellora and bookmark products you like."
              : "Try changing your search or filters to find your saved products."}
          </p>

          <Link
            href="/explore"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <ShoppingBag size={17} />
            Explore products
          </Link>
        </div>
      )}
    </div>
  );
}
