
"use client";

import { useState } from "react";
import {
  Search, Home, Compass, MessageCircle, Bell, Heart,
  Plus, Menu, X, ShoppingBag, Store, Image, Video,
  MoreHorizontal, Bookmark, Share2, Send, SlidersHorizontal,
  ChevronRight, BadgeCheck, Camera, TrendingUp, UserRound,
  Grid2X2
} from "lucide-react";

const stories = [
  { name: "Your story", initials: "You", color: "bg-gray-200", own: true },
  { name: "Tech Hub", initials: "TH", color: "bg-blue-500" },
  { name: "Fashion House", initials: "FH", color: "bg-pink-500" },
  { name: "Gadget World", initials: "GW", color: "bg-purple-500" },
  { name: "Luxury Wear", initials: "LW", color: "bg-orange-500" },
  { name: "Shoe Plug", initials: "SP", color: "bg-green-500" },
];

const categories = [
  "All", "Electronics", "Fashion", "Phones", "Shoes",
  "Home & Living", "Beauty", "Accessories"
];

const posts = [
  {
    id: 1,
    store: "Tech Hub Nigeria",
    username: "@techhub",
    avatar: "TH",
    verified: true,
    location: "Lagos, Nigeria",
    description: "Brand new iPhone 15 Pro Max available. Original device, excellent condition. Send us a message for more details!",
    product: "iPhone 15 Pro Max",
    price: "₦1,250,000",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=900",
    likes: "2.4k",
    comments: 86,
    time: "2 hours ago",
  },
  {
    id: 2,
    store: "Fashion House",
    username: "@fashionhouse",
    avatar: "FH",
    verified: true,
    location: "Owerri, Nigeria",
    description: "Upgrade your style with our premium sneakers collection. Quality you can trust. Available in different sizes.",
    product: "Premium Sneakers",
    price: "₦85,000",
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    likes: "1.8k",
    comments: 42,
    time: "4 hours ago",
  },
  {
    id: 3,
    store: "Home Essentials",
    username: "@homeessentials",
    avatar: "HE",
    verified: false,
    location: "Abuja, Nigeria",
    description: "Make your home beautiful. Modern furniture designed for comfort and elegance. Contact us today!",
    product: "Modern Living Chair",
    price: "₦320,000",
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
    likes: "980",
    comments: 24,
    time: "6 hours ago",
  },
];

const suggestions = [
  { name: "Gadget World", username: "@gadgetworld", avatar: "GW" },
  { name: "Luxury Collections", username: "@luxuryco", avatar: "LC" },
  { name: "Shoe Plug", username: "@shoeplug", avatar: "SP" },
];

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);
  const [following, setFollowing] = useState<string[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  const toggleLike = (id: number) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSave = (id: number) => {
    setSavedPosts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleFollow = (name: string) => {
    setFollowing((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]
    );
  };

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      `${post.product} ${post.store} ${post.category}`
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
       <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,650px)_300px]">

        {/* LEFT SIDEBAR */}
 

        {/* MAIN FEED */}
        <main className="min-w-0 space-y-6">

          {/* STORIES */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-bold">Stories</h2>
              <button className="text-xs font-semibold text-indigo-600">See all</button>
            </div>

            <div className="flex gap-5 overflow-x-auto pb-2 pt-2">
              {stories.map((story) => (
                <button key={story.name} className="flex min-w-[62px] flex-col items-center gap-2">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-indigo-500 ring-offset-2 ${story.color}`}>
                    {story.own ? <Plus className="text-gray-600" /> : story.initials}
                  </div>
                  <span className="max-w-[70px] truncate text-xs text-gray-600">{story.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* CREATE POST */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                SA
              </div>
              <button className="flex-1 rounded-full bg-gray-100 px-5 py-3 text-left text-sm text-gray-500 hover:bg-gray-200">
                What are you selling or sharing today?
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
              <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-600">
                <Image size={20} className="text-green-500" /> Photo
              </button>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-red-600">
                <Video size={20} className="text-red-500" /> Video
              </button>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600">
                <ShoppingBag size={20} className="text-indigo-500" /> Product
              </button>
              <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                Create post
              </button>
            </div>
          </section>

          {/* CATEGORY FILTER */}
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-bold">Discover products</h2>
              <button className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                <SlidersHorizontal size={15} /> Filter
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "bg-indigo-600 text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-indigo-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          {/* PRODUCT SOCIAL FEED */}
          {filteredPosts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

              {/* POST HEADER */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {post.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h3 className="text-sm font-bold">{post.store}</h3>
                      {post.verified && <BadgeCheck size={15} className="fill-blue-500 text-white" />}
                    </div>
                    <p className="text-xs text-gray-500">{post.username} · {post.time}</p>
                  </div>
                </div>
                <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100">
                  <MoreHorizontal size={22} />
                </button>
              </div>

              {/* DESCRIPTION */}
              <div className="px-4 pb-3">
                <p className="text-sm leading-6 text-gray-700">{post.description}</p>
                <p className="mt-1 text-xs text-indigo-600">{post.location}</p>
              </div>

              {/* PRODUCT IMAGE */}
              <div className="relative bg-gray-100">
                <img
                  src={post.image}
                  alt={post.product}
                  className="max-h-[520px] w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-gray-800">
                  Product
                </span>
              </div>

              {/* PRODUCT DETAILS */}
              <div className="border-b border-gray-100 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-500">{post.category}</p>
                    <h3 className="mt-1 font-bold">{post.product}</h3>
                    <p className="mt-1 text-xl font-black text-indigo-600">{post.price}</p>
                  </div>
                  <button className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                    View product
                  </button>
                </div>
              </div>

              {/* SOCIAL ACTIONS */}
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-5">
                  <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-sm ${likedPosts.includes(post.id) ? "text-red-500" : "text-gray-600"}`}>
                    <Heart size={21} fill={likedPosts.includes(post.id) ? "currentColor" : "none"} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-gray-600">
                    <MessageCircle size={21} /> {post.comments}
                  </button>
                  <button className="text-gray-600">
                    <Share2 size={20} />
                  </button>
                </div>
                <button onClick={() => toggleSave(post.id)} className={savedPosts.includes(post.id) ? "text-indigo-600" : "text-gray-500"}>
                  <Bookmark size={21} fill={savedPosts.includes(post.id) ? "currentColor" : "none"} />
                </button>
              </div>

              {/* CONTACT SELLER */}
              <div className="grid grid-cols-2 gap-3 px-4 pb-4">
                <button className="rounded-xl border border-indigo-600 py-3 text-sm font-semibold text-indigo-600 hover:bg-indigo-50">
                  Call seller
                </button>
                <button className="rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                  <span className="flex items-center justify-center gap-2">
                    <MessageCircle size={17} /> Chat seller
                  </span>
                </button>
              </div>
            </article>
          ))}

          {filteredPosts.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
              <ShoppingBag className="mx-auto text-gray-300" size={35} />
              <h3 className="mt-3 font-bold">No products found</h3>
              <p className="mt-1 text-sm text-gray-500">Try another category or search term.</p>
            </div>
          )}

        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="hidden space-y-6 lg:block">

          {/* PROFILE CARD */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                SA
              </div>
              <div>
                <h3 className="text-sm font-bold">Steve Arinze</h3>
                <p className="text-xs text-gray-500">@stevearinze</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 border-t border-gray-100 pt-4 text-center">
              <div>
                <p className="font-bold">24</p>
                <p className="text-xs text-gray-500">Posts</p>
              </div>
              <div>
                <p className="font-bold">128</p>
                <p className="text-xs text-gray-500">Followers</p>
              </div>
              <div>
                <p className="font-bold">89</p>
                <p className="text-xs text-gray-500">Following</p>
              </div>
            </div>
          </section>

          {/* SUGGESTED STORES */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-sm font-bold">Suggested stores</h3>
              <button className="text-xs font-semibold text-indigo-600">See all</button>
            </div>

            <div className="space-y-5">
              {suggestions.map((store) => (
                <div key={store.name} className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">
                      {store.avatar}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{store.name}</p>
                      <p className="text-xs text-gray-500">{store.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFollow(store.name)}
                    className={`shrink-0 text-xs font-bold ${
                      following.includes(store.name) ? "text-gray-500" : "text-indigo-600"
                    }`}
                  >
                    {following.includes(store.name) ? "Following" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* TRENDING */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-indigo-600" />
              <h3 className="text-sm font-bold">Trending categories</h3>
            </div>

            {[
              ["#FashionDeals", "2.4k posts"],
              ["#Smartphones", "1.8k posts"],
              ["#SneakerCulture", "1.2k posts"],
              ["#HomeDecor", "980 posts"],
            ].map(([tag, count]) => (
              <button key={tag} className="mb-4 block w-full text-left last:mb-0">
                <p className="text-sm font-semibold text-indigo-600">{tag}</p>
                <p className="mt-1 text-xs text-gray-500">{count}</p>
              </button>
            ))}
          </section>

          <div className="px-3 text-xs leading-6 text-gray-400">
            About · Privacy · Terms · Help · Contact
            <p className="mt-2">© 2026 Sellora</p>
          </div>

        </aside>
      </div>
  );
}

function SettingsIcon() {
  return <Grid2X2 size={20} />;
}
