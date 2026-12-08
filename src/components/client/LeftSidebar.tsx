
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  MessageCircle,
  Bell,
  Bookmark,
  Store,
  UserRound,
  Settings,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileMenu: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "Home Feed", href: "/", icon: Home },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Messages", href: "/messages", icon: MessageCircle },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Saved Products", href: "/saved", icon: Bookmark },
  { label: "My Store", href: "/store", icon: Store },
  { label: "My Profile", href: "/profile", icon: UserRound },
];

export default function LeftSidebar({
  mobileMenu,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* MOBILE OVERLAY */}
      {mobileMenu && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-[280px] overflow-y-auto
          border-r border-gray-200 bg-white p-5 pt-6
          transition-transform duration-300
          lg:sticky lg:top-[96px] lg:z-0 lg:block lg:h-[calc(100vh-120px)]
          lg:w-auto lg:translate-x-0 lg:border-0 lg:bg-transparent lg:p-0
          ${
            mobileMenu
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >

        <div className="mb-6 flex items-center justify-between lg:hidden">
          <span className="text-xl font-black text-indigo-600">sellora.</span>

          <button onClick={onClose} className="rounded-lg p-2 hover:bg-gray-100">
            <X size={21} />
          </button>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-4 rounded-xl px-4 py-3
                  text-sm font-medium transition
                  ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                `}
              >
                <Icon size={21} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Your account
          </p>

          <Link
            href="/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 hover:bg-gray-100"
          >
            <Settings size={20} />
            Settings
          </Link>
        </div>

        <div className="mt-8 rounded-2xl bg-indigo-50 p-4">
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Store size={20} />
          </div>

          <h3 className="font-bold">Start selling on Sellora</h3>

          <p className="mt-1 text-xs leading-5 text-gray-600">
            Create your store and reach potential customers.
          </p>

          <Link
            href="/store/create"
            onClick={onClose}
            className="mt-4 block w-full rounded-lg bg-indigo-600 py-2.5 text-center text-xs font-bold text-white hover:bg-indigo-700"
          >
            Create your store
          </Link>
        </div>
      </aside>
    </>
  );
}
