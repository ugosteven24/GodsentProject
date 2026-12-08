
"use client";

import { useMemo, useState } from "react";
import {
  Search, SlidersHorizontal, Heart, Bookmark, MessageCircle,
  MapPin, BadgeCheck, TrendingUp, Flame, ShoppingBag,
  X, ChevronDown, Grid2X2, List, ArrowUpDown,
  Store, Star, Clock, Tag, Sparkles
} from "lucide-react";

const categories = [
  "All",
  "Electronics",
  "Phones",
  "Fashion",
  "Shoes",
  "Beauty",
  "Home & Living",
  "Accessories",
  "Sports",
];

const products = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro Max",
    store: "Tech Hub Nigeria",
    username: "@techhub",
    category: "Phones",
    price: 1250000,
    oldPrice: 1400000,
    location: "Lagos",
    rating: 4.9,
    reviews: 124,
    likes: 2400,
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=700",
    avatar: "TH",
    verified: true,
    featured: true,
    badge: "Popular",
  },
  {
    id: 2,
    name: "Nike Air Max Sneakers",
    store: "Fashion House",
    username: "@fashionhouse",
    category: "Shoes",
    price: 85000,
    oldPrice: 100000,
    location: "Owerri",
    rating: 4.8,
    reviews: 86,
    likes: 1800,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    avatar: "FH",
    verified: true,
    featured: true,
    badge: "Trending",
  },
  {
    id: 3,
    name: "Premium Leather Handbag",
    store: "Luxury Collections",
    username: "@luxuryco",
    category: "Fashion",
    price: 65000,
    oldPrice: null,
    location: "Abuja",
    rating: 4.7,
    reviews: 42,
    likes: 950,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    avatar: "LC",
    verified: true,
    featured: false,
    badge: null,
  },
  {
    id: 4,
    name: "Modern Living Room Chair",
    store: "Home Essentials",
    username: "@homeessentials",
    category: "Home & Living",
    price: 320000,
    oldPrice: null,
    location: "Port Harcourt",
    rating: 4.6,
    reviews: 32,
    likes: 780,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700",
    avatar: "HE",
    verified: false,
    featured: false,
    badge: "New",
  },
  {
    id: 5,
    name: "Samsung Galaxy Watch",
    store: "Gadget World",
    username: "@gadgetworld",
    category: "Electronics",
    price: 180000,
    oldPrice: 210000,
    location: "Lagos",
    rating: 4.8,
    reviews: 65,
    likes: 1200,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    avatar: "GW",
    verified: true,
    featured: false,
    badge: "Popular",
  },
  {
    id: 6,
    name: "Classic Men's Wristwatch",
    store: "Time Pieces",
    username: "@timepieces",
    category: "Accessories",
    price: 45000,
    oldPrice: null,
    location: "Enugu",
    rating: 4.5,
    reviews: 28,
    likes: 560,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700",
    avatar: "TP",
    verified: false,
    featured: false,
    badge: null,
  },
  {
    id: 7,
    name: "Wireless Headphones",
    store: "Sound Store",
    username: "@soundstore",
    category: "Electronics",
    price: 75000,
    oldPrice: 90000,
    location: "Owerri",
    rating: 4.7,
    reviews: 53,
    likes: 890,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    avatar: "SS",
    verified: true,
    featured: false,
    badge: "Deal",
  },
  {
    id: 8,
    name: "Designer Sunglasses",
    store: "Luxury Collections",
    username: "@luxuryco",
    category: "Accessories",
    price: 28000,
    oldPrice: null,
    location: "Abuja",
    rating: 4.6,
    reviews: 19,
    likes: 430,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
    avatar: "LC",
    verified: true,
    featured: false,
    badge: null,
  },
];

const stores = [
  { name: "Tech Hub Nigeria", username: "@techhub", avatar: "TH", category: "Electronics", location: "Lagos", followers: "12.5k", verified: true },
  { name: "Fashion House", username: "@fashionhouse", avatar: "FH", category: "Fashion", location: "Owerri", followers: "8.2k", verified: true },
  { name: "Luxury Collections", username: "@luxuryco", avatar: "LC", category: "Fashion", location: "Abuja", followers: "5.6k", verified: true },
  { name: "Home Essentials", username: "@homeessentials", avatar: "HE", category: "Home & Living", location: "Port Harcourt", followers: "3.1k", verified: false },
];

const formatPrice = (price: number) =>
  "₦" + price.toLocaleString("en-NG");

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [location, setLocation] = useState("All locations");
  const [activeTab, setActiveTab] = useState("Products");
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState("grid");
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [followed, setFollowed] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        `${product.name} ${product.store} ${product.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesLocation =
        location === "All locations" || product.location === location;

      const matchesMin =
        minPrice === "" || product.price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" || product.price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation &&
        matchesMin &&
        matchesMax
      );
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => b.likes - a.likes);
    }

    return result;
  }, [search, category, location, minPrice, maxPrice, sort]);

  const filteredStores = stores.filter((store) => {
    const matchesSearch =
      `${store.name} ${store.category} ${store.username}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return (
      matchesSearch &&
      (category === "All" || store.category === category)
    );
  });

  function toggleLike(id: number) {
    setLiked((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  }

  function toggleSave(id: number) {
    setSaved((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  }

  function toggleFollow(name: string) {
    setFollowed((old) =>
      old.includes(name)
        ? old.filter((item) => item !== name)
        : [...old, name]
    );
  }

  function clearFilters() {
    setCategory("All");
    setLocation("All locations");
    setMinPrice("");
    setMaxPrice("");
    setSort("popular");
    setSearch("");
  }

  return (
    <div className="min-h-screen bg-[#f8f9fc]">

      {/* PAGE HEADER */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-[1450px] px-4 py-7 md:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-indigo-600">
                <CompassIcon /> Discover Sellora
              </div>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-900">
                Explore
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Discover products, meet sellers and find things you love.
              </p>
            </div>

            <div className="flex w-full items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 md:max-w-md">
              <Search size={19} className="text-gray-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products or stores..."
                className="w-full bg-transparent py-3.5 text-sm outline-none"
              />
              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={17} className="text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1450px] px-4 py-7 md:px-8">

        {/* TRENDING BANNER */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-indigo-700 p-7 text-white md:p-10">
          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
              <Flame size={15} /> Trending on Sellora
            </div>
            <h2 className="text-3xl font-black leading-tight md:text-4xl">
              Find something<br />you'll love.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-indigo-100">
              Explore amazing products from independent sellers and stores
              around Nigeria.
            </p>
            <button
              onClick={() => {
                setCategory("All");
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-6 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              Explore products
            </button>
          </div>

          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full bg-indigo-500/50" />
          <div className="absolute -bottom-40 right-24 h-80 w-80 rounded-full bg-purple-500/30" />
          <ShoppingBag className="absolute bottom-8 right-12 hidden h-40 w-40 rotate-12 text-white/15 md:block" />
        </section>

        {/* TRENDING SEARCHES */}
        <section className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp size={19} className="text-indigo-600" />
            <h2 className="font-bold text-gray-900">Trending searches</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["iPhone 15", "Sneakers", "Laptops", "Wristwatches", "Dresses", "Headphones"].map((term) => (
              <button
                key={term}
                onClick={() => setSearch(term)}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-600 hover:border-indigo-300 hover:text-indigo-600"
              >
                # {term}
              </button>
            ))}
          </div>
        </section>

        {/* CATEGORY CARDS */}
        <section className="mb-9">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Browse categories</h2>
            <button onClick={() => setCategory("All")} className="text-sm font-semibold text-indigo-600">
              View all
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8">
            {[
              { name: "Electronics", emoji: "💻", color: "bg-blue-50" },
              { name: "Phones", emoji: "📱", color: "bg-purple-50" },
              { name: "Fashion", emoji: "👗", color: "bg-pink-50" },
              { name: "Shoes", emoji: "👟", color: "bg-orange-50" },
              { name: "Beauty", emoji: "💄", color: "bg-rose-50" },
              { name: "Home & Living", emoji: "🛋️", color: "bg-green-50" },
              { name: "Accessories", emoji: "⌚", color: "bg-yellow-50" },
              { name: "Sports", emoji: "⚽", color: "bg-cyan-50" },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setCategory(item.name)}
                className={`rounded-2xl border p-4 text-center transition hover:-translate-y-1 hover:border-indigo-300 ${
                  category === item.name
                    ? "border-indigo-500 bg-indigo-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${item.color}`}>
                  {item.emoji}
                </div>
                <p className="mt-3 text-xs font-semibold text-gray-700">{item.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* TABS */}
        <section id="products">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200">
            <div className="flex gap-7">
              {["Products", "Stores"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`border-b-2 pb-4 text-sm font-bold ${
                    activeTab === tab
                      ? "border-indigo-600 text-indigo-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mb-3 flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold ${
                  showFilters ? "border-indigo-500 text-indigo-600" : "border-gray-200 text-gray-600"
                }`}
              >
                <SlidersHorizontal size={15} /> Filters
              </button>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs outline-none"
              >
                <option value="popular">Most popular</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>

              <button
                onClick={() => setView("grid")}
                className={`hidden rounded-lg border p-2 sm:block ${view === "grid" ? "border-indigo-500 bg-indigo-50 text-indigo-600" : "border-gray-200 text-gray-500"}`}
              >
                <Grid2X2 size={17} />
              </button>
              <button
                onClick={() => setView("list")}
                className={`hidden rounded-lg border p-2 sm:block ${view === "list" ? "border-indigo-500 bg-indigo-50 text-indigo-600" : "border-gray-200 text-gray-500"}`}
              >
                <List size={17} />
              </button>
            </div>
          </div>

          {/* FILTER PANEL */}
          {showFilters && (
            <div className="my-5 grid gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-600">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none"
                >
                  {categories.map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-600">Location</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none"
                >
                  {["All locations", "Lagos", "Owerri", "Abuja", "Port Harcourt", "Enugu"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-600">Minimum price (₦)</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="e.g. 10000"
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-gray-600">Maximum price (₦)</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="e.g. 500000"
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
                <button onClick={clearFilters} className="text-sm font-semibold text-red-500">
                  Clear all filters
                </button>
              </div>
            </div>
          )}

          {/* RESULTS COUNT */}
          <div className="my-5 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900">
                {activeTab === "Products" ? "Discover products" : "Discover stores"}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {activeTab === "Products"
                  ? `${filteredProducts.length} products found`
                  : `${filteredStores.length} stores found`}
              </p>
            </div>
          </div>

          {/* PRODUCT GRID */}
          {activeTab === "Products" && (
            <>
              {filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
                  <ShoppingBag size={36} className="mx-auto text-gray-300" />
                  <h3 className="mt-4 font-bold">No products found</h3>
                  <p className="mt-1 text-sm text-gray-500">Try changing your search or filters.</p>
                  <button onClick={clearFilters} className="mt-4 text-sm font-semibold text-indigo-600">Clear filters</button>
                </div>
              ) : (
                <div className={view === "grid" ? "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" : "space-y-4"}>
                  {filteredProducts.map((product) => (
                    <article
                      key={product.id}
                      className={`group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg ${
                        view === "list" ? "flex" : ""
                      }`}
                    >
                      <div className={`relative overflow-hidden bg-gray-100 ${view === "list" ? "w-36 shrink-0 sm:w-56" : "aspect-square"}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />

                        {product.badge && (
                          <span className="absolute left-2 top-2 rounded-md bg-indigo-600 px-2 py-1 text-[10px] font-bold text-white">
                            {product.badge}
                          </span>
                        )}

                        <button
                          onClick={() => toggleLike(product.id)}
                          className="absolute right-2 top-2 rounded-full bg-white/95 p-2 text-gray-600 shadow-sm"
                        >
                          <Heart size={17} fill={liked.includes(product.id) ? "red" : "none"} className={liked.includes(product.id) ? "text-red-500" : ""} />
                        </button>

                        <button
                          onClick={() => toggleSave(product.id)}
                          className="absolute bottom-2 right-2 rounded-full bg-white/95 p-2 text-gray-600 shadow-sm"
                        >
                          <Bookmark size={16} fill={saved.includes(product.id) ? "currentColor" : "none"} className={saved.includes(product.id) ? "text-indigo-600" : ""} />
                        </button>
                      </div>

                      <div className="min-w-0 flex-1 p-3 sm:p-4">
                        <div className="mb-2 flex items-center gap-1">
                          <span className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">{product.category}</span>
                        </div>

                        <h3 className="line-clamp-2 text-sm font-bold text-gray-900">
                          {product.name}
                        </h3>

                        <div className="mt-2 flex items-center gap-1">
                          <span className="text-base font-black text-indigo-600">{formatPrice(product.price)}</span>
                        </div>

                        {product.oldPrice && (
                          <p className="mt-0.5 text-xs text-gray-400 line-through">{formatPrice(product.oldPrice)}</p>
                        )}

                        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                          <div className="flex min-w-0 items-center gap-2">
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-bold text-indigo-700">
                              {product.avatar}
                            </div>
                            <div className="min-w-0">
                              <p className="flex items-center gap-1 truncate text-[10px] font-semibold text-gray-700">
                                {product.store}
                                {product.verified && <BadgeCheck size={12} className="shrink-0 fill-blue-500 text-white" />}
                              </p>
                              <p className="flex items-center gap-1 text-[10px] text-gray-400">
                                <MapPin size={10} /> {product.location}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-xs text-gray-500">
                            <Star size={13} className="fill-yellow-400 text-yellow-400" />
                            {product.rating} ({product.reviews})
                          </span>
                          <span className="text-[10px] text-gray-400">
                            <Heart size={12} className="mr-1 inline" />
                            {product.likes.toLocaleString()}
                          </span>
                        </div>

                        <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white hover:bg-indigo-700">
                          <MessageCircle size={15} /> Contact seller
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {/* STORES */}
          {activeTab === "Stores" && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredStores.map((store) => (
                <div key={store.name} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
                      {store.avatar}
                    </div>
                    <div>
                      <h3 className="flex items-center gap-1 text-sm font-bold">
                        {store.name}
                        {store.verified && <BadgeCheck size={15} className="fill-blue-500 text-white" />}
                      </h3>
                      <p className="text-xs text-gray-500">{store.username}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-gray-500">{store.category}</p>
                  <div className="mt-2 flex justify-between text-xs text-gray-500">
                    <span><MapPin size={13} className="mr-1 inline" />{store.location}</span>
                    <span>{store.followers} followers</span>
                  </div>
                  <button
                    onClick={() => toggleFollow(store.name)}
                    className={`mt-5 w-full rounded-xl py-2.5 text-sm font-bold ${
                      followed.includes(store.name)
                        ? "border border-gray-200 bg-white text-gray-600"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}
                  >
                    {followed.includes(store.name) ? "Following" : "Follow store"}
                  </button>
                </div>
              ))}
              {filteredStores.length === 0 && (
                <div className="col-span-full rounded-2xl bg-white p-10 text-center text-sm text-gray-500">
                  No stores found.
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function CompassIcon() {
  return <Sparkles size={16} />;
}
