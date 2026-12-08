
"use client";

import Link from "next/link";
import {
  Search,
  Bell,
  MessageCircle,
  Plus,
  Menu,
} from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between gap-5 px-4 md:px-6">

        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
          >
            <Menu size={22} />
          </button>

          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-indigo-600"
          >
            sellora<span className="text-gray-900">.</span>
          </Link>
        </div>

        <div className="hidden max-w-xl flex-1 md:block">
          <div className="flex items-center rounded-xl bg-gray-100 px-4">
            <Search size={19} className="text-gray-400" />

            <input
              placeholder="Search products, stores and people..."
              className="w-full bg-transparent px-3 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">

          <Link
            href="/explore"
            className="rounded-xl p-2.5 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            <Search size={21} />
          </Link>

          <Link
            href="/notifications"
            className="relative rounded-xl p-2.5 text-gray-600 hover:bg-gray-100"
          >
            <Bell size={21} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </Link>

          <Link
            href="/messages"
            className="relative rounded-xl p-2.5 text-gray-600 hover:bg-gray-100"
          >
            <MessageCircle size={21} />
            <span className="absolute right-1 top-1 rounded-full bg-red-500 px-1 text-[9px] text-white">
              3
            </span>
          </Link>

          <Link
            href="/create"
            className="hidden items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 sm:flex"
          >
            <Plus size={18} />
            Create
          </Link>

          <Link
            href="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700"
          >
            SA
          </Link>

        </div>
      </div>
    </header>
  );
}
