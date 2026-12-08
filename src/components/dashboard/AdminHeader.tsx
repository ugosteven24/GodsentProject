
"use client";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export default function AdminHeader({
  onMenuClick,
}: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="relative hidden sm:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            placeholder="Search anything..."
            className="w-64 rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 md:gap-5">

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={21} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="h-8 w-px bg-gray-200" />

        <button
          type="button"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            SA
          </div>

          <div className="hidden text-left md:block">
            <p className="text-sm font-semibold text-gray-800">
              Super Admin
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 md:block"
          />
        </button>

      </div>
    </header>
  );
}
