
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type Dispatch, type SetStateAction } from "react";

import {
  LayoutDashboard,
  Users,
  Store,
  Package,
  ShoppingBag,
  Tags,
  MessageCircle,
  Star,
  Flag,
  CreditCard,
  Bell,
  Megaphone,
  BarChart3,
  Settings,
  History,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  X,
  UserCog,
  LogOut,
  ShieldCheck,
  UserRound,
  StoreIcon,
  Clock,
  CheckCircle,
  Ban,
  Plus,
  Mail,
  Lock,
  Globe,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface AdminSidebarProps {
  collapsed: boolean;
  setCollapsed: Dispatch<SetStateAction<boolean>>;
  mobileOpen: boolean;
  setMobileOpen: Dispatch<SetStateAction<boolean>>;
}

interface SubMenuItem {
  name: string;
  href: string;
  icon?: LucideIcon;
}

interface MenuItem {
  name: string;
  href?: string;
  icon: LucideIcon;
  children?: SubMenuItem[];
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    title: "OVERVIEW",
    items: [
      {
        name: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "MARKETPLACE",
    items: [
      {
        name: "Users",
        icon: Users,
        children: [
          {
            name: "All Users",
            href: "/admin/users",
          },
          {
            name: "Buyers",
            href: "/admin/users/buyers",
          },
          {
            name: "Sellers",
            href: "/admin/users/sellers",
          },
        ],
      },
      {
        name: "Stores",
        icon: Store,
        children: [
          {
            name: "All Stores",
            href: "/admin/stores",
          },
          {
            name: "Pending Approval",
            href: "/admin/stores/pending",
          },
          {
            name: "Suspended Stores",
            href: "/admin/stores/suspended",
          },
        ],
      },
      {
        name: "Products",
        icon: Package,
        children: [
          {
            name: "All Products",
            href: "/admin/products",
          },
          {
            name: "Pending Approval",
            href: "/admin/products/pending",
          },
          {
            name: "Reported Products",
            href: "/admin/products/reported",
          },
        ],
      },
      {
        name: "Categories",
        icon: Tags,
        children: [
          {
            name: "All Categories",
            href: "/admin/categories",
          },
          {
            name: "Add Category",
            href: "/admin/categories/create",
            icon: Plus,
          },
        ],
      },
      {
        name: "Orders",
        icon: ShoppingBag,
        children: [
          {
            name: "All Orders",
            href: "/admin/orders",
          },
          {
            name: "Pending",
            href: "/admin/orders/pending",
          },
          {
            name: "Completed",
            href: "/admin/orders/completed",
          },
          {
            name: "Cancelled",
            href: "/admin/orders/cancelled",
          },
        ],
      },
      {
        name: "Messages",
        href: "/admin/messages",
        icon: MessageCircle,
      },
      {
        name: "Reviews & Ratings",
        href: "/admin/reviews",
        icon: Star,
      },
    ],
  },
  {
    title: "MONITORING",
    items: [
      {
        name: "Reports & Complaints",
        href: "/admin/reports",
        icon: Flag,
      },
      {
        name: "Payments & Transactions",
        href: "/admin/payments",
        icon: CreditCard,
      },
      {
        name: "Analytics & Reports",
        href: "/admin/analytics",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      {
        name: "Notifications",
        href: "/admin/notifications",
        icon: Bell,
      },
      {
        name: "Announcements",
        href: "/admin/announcements",
        icon: Megaphone,
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        name: "Admin Management",
        icon: UserCog,
        children: [
          {
            name: "Administrators",
            href: "/admin/administrators",
          },
          {
            name: "Roles & Permissions",
            href: "/admin/roles",
            icon: ShieldCheck,
          },
        ],
      },
      {
        name: "Activity Logs",
        href: "/admin/activity-logs",
        icon: History,
      },
      {
        name: "Settings",
        icon: Settings,
        children: [
          {
            name: "General Settings",
            href: "/admin/settings",
          },
          {
            name: "Email Settings",
            href: "/admin/settings/email",
            icon: Mail,
          },
          {
            name: "Security Settings",
            href: "/admin/settings/security",
            icon: Lock,
          },
          {
            name: "Platform Settings",
            href: "/admin/settings/platform",
            icon: Globe,
          },
        ],
      },
    ],
  },
];

export default function AdminSidebar({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const [openMenus, setOpenMenus] = useState<string[]>(() => {
    return menuGroups.flatMap((group) =>
      group.items
        .filter((item) =>
          item.children?.some(
            (child) =>
              pathname === child.href ||
              pathname.startsWith(`${child.href}/`)
          )
        )
        .map((item) => item.name)
    );
  });

  const toggleMenu = (name: string) => {
    setOpenMenus((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  };

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const isChildActive = (children: SubMenuItem[]) => {
    return children.some((child) => isActive(child.href));
  };

  return (
    <aside
      className={`
        fixed left-0 top-0 z-50 flex h-screen flex-col
        border-r border-gray-200 bg-white
        transition-all duration-300
        ${collapsed ? "w-[80px]" : "w-[260px]"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
    >
      {/* Logo */}
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-gray-100 px-4">

        <Link href="/admin" className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShoppingBag size={22} />
          </div>

          {!collapsed && (
            <span className="whitespace-nowrap text-xl font-bold tracking-tight text-gray-900">
              Sellora
              <span className="text-blue-600">.</span>
              <span className="ml-1 text-xs font-medium text-gray-400">
                ADMIN
              </span>
            </span>
          )}
        </Link>

        {/* Mobile close */}
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={20} />
        </button>

        {/* Desktop collapse */}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="hidden rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:block"
          aria-label="Toggle sidebar"
        >
          {collapsed ? (
            <ChevronRight size={18} />
          ) : (
            <ChevronLeft size={18} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">

        {menuGroups.map((group) => (
          <div key={group.title}>

            {!collapsed && (
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-gray-400">
                {group.title}
              </p>
            )}

            <div className="space-y-1">

              {group.items.map((item) => {
                const Icon = item.icon;

                const hasChildren = Boolean(item.children?.length);

                const active = item.href
                  ? isActive(item.href)
                  : isChildActive(item.children ?? []);

                const expanded = openMenus.includes(item.name);

                return (
                  <div key={item.name}>

                    {/* Parent menu */}
                    {hasChildren ? (
                      <button
                        type="button"
                        title={collapsed ? item.name : undefined}
                        onClick={() => {
                          if (collapsed) {
                            setCollapsed(false);
                            setOpenMenus((prev) =>
                              prev.includes(item.name)
                                ? prev
                                : [...prev, item.name]
                            );
                          } else {
                            toggleMenu(item.name);
                          }
                        }}
                        className={`
                          flex w-full items-center gap-3 rounded-xl px-3 py-3
                          text-sm font-medium transition
                          ${
                            active
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          }
                          ${collapsed ? "justify-center" : ""}
                        `}
                      >
                        <Icon size={19} />

                        {!collapsed && (
                          <>
                            <span className="flex-1 text-left">
                              {item.name}
                            </span>

                            <ChevronDown
                              size={16}
                              className={`transition-transform ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </>
                        )}
                      </button>
                    ) : (
                      <Link
                        href={item.href!}
                        title={collapsed ? item.name : undefined}
                        onClick={() => setMobileOpen(false)}
                        className={`
                          flex items-center gap-3 rounded-xl px-3 py-3
                          text-sm font-medium transition
                          ${
                            active
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                          }
                          ${collapsed ? "justify-center" : ""}
                        `}
                      >
                        <Icon size={19} />

                        {!collapsed && (
                          <span>{item.name}</span>
                        )}

                        {active && !collapsed && (
                          <span className="ml-auto h-2 w-2 rounded-full bg-blue-600" />
                        )}
                      </Link>
                    )}

                    {/* Submenu */}
                    {hasChildren &&
                      expanded &&
                      !collapsed && (
                        <div className="ml-[21px] mt-1 space-y-1 border-l border-gray-200 pl-4">

                          {item.children!.map((child) => {
                            const childActive = isActive(child.href);
                            const ChildIcon = child.icon;

                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                className={`
                                  flex items-center gap-2 rounded-lg px-3 py-2.5
                                  text-[13px] font-medium transition
                                  ${
                                    childActive
                                      ? "bg-blue-50 text-blue-600"
                                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                  }
                                `}
                              >
                                {ChildIcon && (
                                  <ChildIcon size={15} />
                                )}

                                <span>{child.name}</span>

                                {childActive && (
                                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-600" />
                                )}
                              </Link>
                            );
                          })}

                        </div>
                      )}
                  </div>
                );
              })}

            </div>
          </div>
        ))}

      </nav>

      {/* Logout */}
      <div className="shrink-0 border-t border-gray-100 p-3">
        <Link
          href="/admin/logout"
          title={collapsed ? "Logout" : undefined}
          onClick={() => setMobileOpen(false)}
          className={`
            flex items-center gap-3 rounded-xl px-3 py-3
            text-sm font-medium text-red-500 hover:bg-red-50
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={19} />
          {!collapsed && "Logout"}
        </Link>
      </div>
    </aside>
  );
}
