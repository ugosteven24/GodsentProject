
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Camera,
  Edit,
  MapPin,
  CalendarDays,
  Link as LinkIcon,
  Users,
  UserPlus,
  MessageCircle,
  Grid3X3,
  Image as ImageIcon,
  Package,
  MoreHorizontal,
  Heart,
  MessageSquare,
  Share2,
  Settings,
  Store,
  CheckCircle2,
  Plus,
} from "lucide-react";

type Post = {
  id: number;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  type: "product" | "photo";
};

const posts: Post[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    caption: "Quality wireless headphones available at affordable prices.",
    likes: 86,
    comments: 12,
    type: "product",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    caption: "Upgrade your everyday style with this beautiful wristwatch.",
    likes: 54,
    comments: 8,
    type: "product",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    caption: "New collection just arrived. Send us a message for enquiries.",
    likes: 42,
    comments: 6,
    type: "product",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    caption: "Beautiful products, excellent quality.",
    likes: 31,
    comments: 4,
    type: "photo",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
    caption: "A little inspiration for your home.",
    likes: 27,
    comments: 3,
    type: "photo",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    caption: "Latest gadgets available now.",
    likes: 65,
    comments: 10,
    type: "product",
  },
];

const tabs = [
  { name: "Posts", icon: Grid3X3 },
  { name: "Products", icon: Package },
  { name: "About", icon: ImageIcon },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Posts");
  const [showMenu, setShowMenu] = useState(false);

  const [user] = useState({
    fullName: "David Michael",
    username: "david_michael",
    avatar: "https://i.pravatar.cc/300?img=12",
    cover:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400",
    bio: "Tech enthusiast | Entrepreneur | Sharing quality products and great deals. Welcome to my Sellora profile!",
    location: "Owerri, Imo State, Nigeria",
    website: "www.example.com",
    joined: "December 2026",
    followers: 1240,
    following: 385,
    posts: 24,
    verified: true,
    hasStore: true,
    storeName: "David Electronics",
  });

  const displayedPosts =
    activeTab === "Products"
      ? posts.filter((post) => post.type === "product")
      : posts;

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* PROFILE COVER */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

        <div className="relative h-40 bg-gradient-to-r from-orange-400 to-amber-300 sm:h-60">
          <img
            src={user.cover}
            alt="Profile cover"
            className="h-full w-full object-cover opacity-60"
          />

          <button
            className="absolute right-4 top-4 flex items-center gap-2 rounded-lg bg-black/30 px-3 py-2 text-xs font-semibold text-white backdrop-blur-sm hover:bg-black/50"
            title="Change cover photo"
          >
            <Camera size={15} />
            Edit cover
          </button>
        </div>

        {/* PROFILE INFORMATION */}
        <div className="px-4 pb-5 sm:px-7">

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

            <div className="-mt-12 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="relative w-fit">
                <img
                  src={user.avatar}
                  alt={user.fullName}
                  className="h-28 w-28 rounded-2xl border-4 border-white bg-white object-cover shadow-sm"
                />

                <button
                  className="absolute bottom-1 right-1 rounded-full bg-orange-500 p-2 text-white shadow"
                  title="Change profile photo"
                >
                  <Camera size={14} />
                </button>
              </div>

              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    {user.fullName}
                  </h1>

                  {user.verified && (
                    <CheckCircle2
                      size={18}
                      className="text-blue-500"
                    />
                  )}
                </div>

                <p className="mt-1 text-sm text-gray-500">
                  @{user.username}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  Joined {user.joined}
                </p>
              </div>
            </div>

            {/* PROFILE ACTIONS */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/profile/edit"
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600"
              >
                <Edit size={15} />
                Edit profile
              </Link>

              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="rounded-xl border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
                  title="Profile options"
                >
                  <MoreHorizontal size={19} />
                </button>

                {showMenu && (
                  <div className="absolute right-0 top-12 z-20 w-48 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                    <Link
                      href="/settings"
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs text-gray-600 hover:bg-gray-50"
                    >
                      <Settings size={15} />
                      Account settings
                    </Link>

                    <button
                      onClick={() => setShowMenu(false)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs text-gray-600 hover:bg-gray-50"
                    >
                      <Share2 size={15} />
                      Share profile
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* BIO */}
          <div className="mt-5 max-w-2xl">
            <p className="text-sm leading-relaxed text-gray-700">
              {user.bio}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} />
                {user.location}
              </span>

              <a
                href="https://example.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-orange-600"
              >
                <LinkIcon size={14} />
                {user.website}
              </a>

              <span className="flex items-center gap-1.5">
                <CalendarDays size={14} />
                Joined {user.joined}
              </span>
            </div>
          </div>

          {/* PROFILE STATISTICS */}
          <div className="mt-6 flex flex-wrap items-center gap-7 border-t border-gray-100 pt-5">
            <div>
              <p className="text-lg font-bold text-gray-900">
                {user.posts}
              </p>
              <p className="text-xs text-gray-500">Posts</p>
            </div>

            <div>
              <p className="text-lg font-bold text-gray-900">
                {user.followers.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Followers</p>
            </div>

            <div>
              <p className="text-lg font-bold text-gray-900">
                {user.following.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Following</p>
            </div>
          </div>
        </div>
      </div>

      {/* STORE LINK */}
      {user.hasStore && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-orange-100 bg-orange-50/60 p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-orange-600">
              <Store size={22} />
            </div>

            <div>
              <p className="text-xs font-medium text-gray-500">
                Your business
              </p>
              <h3 className="mt-0.5 font-bold text-gray-900">
                {user.storeName}
              </h3>
            </div>
          </div>

          <Link
            href="/store"
            className="flex items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-xs font-semibold text-orange-600 transition hover:bg-orange-100"
          >
            Manage my store
            <Store size={15} />
          </Link>
        </div>
      )}

      {/* PROFILE CONTENT */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

        {/* TABS */}
        <div className="flex items-center justify-center gap-8 border-b border-gray-100 sm:gap-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.name}
                onClick={() => setActiveTab(tab.name)}
                className={`relative flex items-center gap-2 py-4 text-xs font-semibold transition ${
                  activeTab === tab.name
                    ? "text-orange-600"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon size={16} />
                {tab.name}

                {activeTab === tab.name && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-orange-500" />
                )}
              </button>
            );
          })}
        </div>

        {/* POSTS TAB */}
        {activeTab === "Posts" && (
          <div className="p-4 sm:p-6">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">
                  My posts
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Posts you've shared on Sellora.
                </p>
              </div>

              <Link
                href="/create"
                className="flex items-center gap-2 rounded-xl bg-orange-500 px-3 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
              >
                <Plus size={15} />
                Create post
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white"
                >
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <img
                      src={post.image}
                      alt={post.caption}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    {post.type === "product" && (
                      <span className="absolute left-2 top-2 rounded-md bg-orange-500 px-2 py-1 text-[9px] font-bold text-white">
                        PRODUCT
                      </span>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/50 opacity-0 transition group-hover:opacity-100">
                      <span className="flex items-center gap-1 text-sm font-bold text-white">
                        <Heart size={17} fill="white" />
                        {post.likes}
                      </span>

                      <span className="flex items-center gap-1 text-sm font-bold text-white">
                        <MessageSquare size={17} />
                        {post.comments}
                      </span>
                    </div>
                  </div>

                  <div className="p-3">
                    <p className="line-clamp-2 text-xs leading-relaxed text-gray-600">
                      {post.caption}
                    </p>

                    <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Heart size={12} />
                        {post.likes}
                      </span>

                      <span className="flex items-center gap-1">
                        <MessageSquare size={12} />
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "Products" && (
          <div className="p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900">
                  My products
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Products connected to your store.
                </p>
              </div>

              <Link
                href="/store"
                className="text-xs font-semibold text-orange-600 hover:text-orange-700"
              >
                Manage products
              </Link>
            </div>

            <div className="rounded-xl border border-dashed border-gray-200 py-12 text-center">
              <Package
                size={30}
                className="mx-auto text-gray-300"
              />
              <h3 className="mt-3 text-sm font-bold text-gray-800">
                View your store products
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Your product listings are managed from My Store.
              </p>
              <Link
                href="/store"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-600"
              >
                <Store size={15} />
                Go to My Store
              </Link>
            </div>
          </div>
        )}

        {/* ABOUT TAB */}
        {activeTab === "About" && (
          <div className="p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">
                About me
              </h2>

              <Link
                href="/profile/edit"
                className="flex items-center gap-2 text-xs font-semibold text-orange-600"
              >
                <Edit size={14} />
                Edit profile
              </Link>
            </div>

            <div className="mt-6 max-w-2xl space-y-5">
              <div>
                <p className="text-xs text-gray-400">Full name</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {user.fullName}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Username</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  @{user.username}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Biography</p>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">
                  {user.bio}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Location</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {user.location}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Website</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {user.website}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">Member since</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {user.joined}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
