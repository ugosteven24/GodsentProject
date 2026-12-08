
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Heart,
  MessageCircle,
  UserPlus,
  ShoppingBag,
  Tag,
  CheckCheck,
  MoreHorizontal,
  Settings,
  Trash2,
  Check,
  Package,
  Store,
  AtSign,
  Filter,
} from "lucide-react";

type NotificationType =
  | "like"
  | "comment"
  | "follow"
  | "message"
  | "product"
  | "mention"
  | "system";

type NotificationItem = {
  id: number;
  type: NotificationType;
  name: string;
  username?: string;
  avatar?: string;
  message: string;
  target?: string;
  targetImage?: string;
  time: string;
  unread: boolean;
  group: "Today" | "Yesterday" | "Earlier";
};

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    type: "like",
    name: "Jennifer Okafor",
    username: "@jennifer_fashion",
    avatar: "https://i.pravatar.cc/150?img=47",
    message: "liked your product post.",
    target: "Luxury Women's Sneakers",
    targetImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
    time: "2 minutes ago",
    unread: true,
    group: "Today",
  },
  {
    id: 2,
    type: "comment",
    name: "David Michael",
    username: "@david_michael",
    avatar: "https://i.pravatar.cc/150?img=12",
    message: "commented on your post:",
    target: "This looks amazing! Is it available in black?",
    time: "15 minutes ago",
    unread: true,
    group: "Today",
  },
  {
    id: 3,
    type: "follow",
    name: "Grace Collections",
    username: "@grace_collections",
    avatar: "https://i.pravatar.cc/150?img=44",
    message: "started following your store.",
    time: "35 minutes ago",
    unread: true,
    group: "Today",
  },
  {
    id: 4,
    type: "message",
    name: "Michael Stores",
    username: "@michael_stores",
    avatar: "https://i.pravatar.cc/150?img=11",
    message: "sent you a new message.",
    target: "Hello, I want to make an enquiry.",
    time: "1 hour ago",
    unread: true,
    group: "Today",
  },
  {
    id: 5,
    type: "product",
    name: "Sellora",
    message: "Your product listing has been approved.",
    target: "Samsung Galaxy S24",
    targetImage:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200",
    time: "3 hours ago",
    unread: false,
    group: "Today",
  },
  {
    id: 6,
    type: "mention",
    name: "Chinedu Emmanuel",
    username: "@chinedu_emmanuel",
    avatar: "https://i.pravatar.cc/150?img=13",
    message: "mentioned you in a comment.",
    target: "@yourstore This seller is reliable.",
    time: "5 hours ago",
    unread: false,
    group: "Today",
  },
  {
    id: 7,
    type: "like",
    name: "Amaka Fashion",
    username: "@amaka_fashion",
    avatar: "https://i.pravatar.cc/150?img=45",
    message: "liked your product post.",
    target: "Men's Casual Shoes",
    targetImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
    time: "Yesterday",
    unread: false,
    group: "Yesterday",
  },
  {
    id: 8,
    type: "follow",
    name: "Peter Electronics",
    username: "@peter_electronics",
    avatar: "https://i.pravatar.cc/150?img=60",
    message: "started following your store.",
    time: "Yesterday",
    unread: false,
    group: "Yesterday",
  },
  {
    id: 9,
    type: "product",
    name: "Sellora",
    message: "Your product listing needs attention.",
    target: "Please update your product description.",
    time: "2 days ago",
    unread: false,
    group: "Earlier",
  },
];

const filters = ["All", "Unread", "Likes", "Comments", "Follows", "Messages"];

function getIcon(type: NotificationType) {
  switch (type) {
    case "like":
      return <Heart size={17} fill="currentColor" />;
    case "comment":
      return <MessageCircle size={17} />;
    case "follow":
      return <UserPlus size={17} />;
    case "message":
      return <MessageCircle size={17} />;
    case "product":
      return <Package size={17} />;
    case "mention":
      return <AtSign size={17} />;
    default:
      return <Bell size={17} />;
  }
}

function getIconStyle(type: NotificationType) {
  switch (type) {
    case "like":
      return "bg-red-50 text-red-500";
    case "comment":
      return "bg-blue-50 text-blue-500";
    case "follow":
      return "bg-purple-50 text-purple-500";
    case "message":
      return "bg-orange-50 text-orange-500";
    case "product":
      return "bg-green-50 text-green-600";
    case "mention":
      return "bg-pink-50 text-pink-500";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(
    initialNotifications
  );

  const [activeFilter, setActiveFilter] = useState("All");
  const [showMenu, setShowMenu] = useState<number | null>(null);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      switch (activeFilter) {
        case "Unread":
          return notification.unread;
        case "Likes":
          return notification.type === "like";
        case "Comments":
          return notification.type === "comment";
        case "Follows":
          return notification.type === "follow";
        case "Messages":
          return notification.type === "message";
        default:
          return true;
      }
    });
  }, [notifications, activeFilter]);

  const groupedNotifications = ["Today", "Yesterday", "Earlier"].map(
    (group) => ({
      name: group,
      items: filteredNotifications.filter(
        (notification) => notification.group === group
      ),
    })
  );

  function markAsRead(id: number) {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id
          ? { ...notification, unread: false }
          : notification
      )
    );

    setShowMenu(null);
  }

  function markAllAsRead() {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  }

  function deleteNotification(id: number) {
    setNotifications((previous) =>
      previous.filter((notification) => notification.id !== id)
    );

    setShowMenu(null);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Notifications
            </h1>

            {unreadCount > 0 && (
              <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-600">
                {unreadCount} new
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Stay updated with activity from your Sellora account.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-gray-600 transition hover:border-orange-300 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>

          <Link
            href="/settings"
            className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-500 transition hover:bg-gray-50"
            title="Notification settings"
          >
            <Settings size={18} />
          </Link>
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Total activity
            </span>
            <Bell size={17} className="text-gray-400" />
          </div>
          <p className="mt-3 text-2xl font-bold text-gray-900">
            {notifications.length}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            All notifications
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Unread
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
          </div>
          <p className="mt-3 text-2xl font-bold text-orange-600">
            {unreadCount}
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Need your attention
          </p>
        </div>

        <div className="col-span-2 rounded-2xl border border-gray-200 bg-white p-4 sm:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-gray-500">
              Account status
            </span>
            <Store size={17} className="text-green-500" />
          </div>
          <p className="mt-3 text-lg font-bold text-gray-900">
            Active
          </p>
          <p className="mt-1 text-[11px] text-gray-400">
            Your account is in good standing
          </p>
        </div>
      </div>

      {/* NOTIFICATION CONTENT */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

        {/* FILTER HEADER */}
        <div className="border-b border-gray-100 px-4 py-4 sm:px-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">
              Recent activity
            </h2>

            <button
              className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-orange-600"
              title="Filter notifications"
            >
              <Filter size={15} />
              Filter
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {filter}
                {filter === "Unread" && unreadCount > 0 && (
                  <span className="ml-1.5">
                    ({unreadCount})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* NOTIFICATION LIST */}
        <div>
          {groupedNotifications.map((group) => {
            if (group.items.length === 0) return null;

            return (
              <div key={group.name}>
                <div className="bg-gray-50 px-5 py-3 sm:px-6">
                  <h3 className="text-xs font-bold text-gray-500">
                    {group.name}
                  </h3>
                </div>

                {group.items.map((notification) => (
                  <div
                    key={notification.id}
                    className={`group relative flex gap-3 border-b border-gray-100 px-4 py-5 transition hover:bg-gray-50 sm:gap-4 sm:px-6 ${
                      notification.unread ? "bg-orange-50/30" : ""
                    }`}
                  >
                    {/* AVATAR */}
                    <div className="relative shrink-0">
                      {notification.avatar ? (
                        <img
                          src={notification.avatar}
                          alt={notification.name}
                          className="h-11 w-11 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                          <Store size={20} />
                        </div>
                      )}

                      <div
                        className={`absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white ${getIconStyle(
                          notification.type
                        )}`}
                      >
                        {getIcon(notification.type)}
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-1">
                        <span className="text-sm font-bold text-gray-900">
                          {notification.name}
                        </span>

                        {notification.username && (
                          <span className="text-xs text-gray-400">
                            {notification.username}
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        {notification.message}
                      </p>

                      {notification.target && (
                        <div className="mt-2 flex max-w-md items-center gap-2 rounded-xl border border-gray-100 bg-white p-2.5">
                          {notification.targetImage && (
                            <img
                              src={notification.targetImage}
                              alt=""
                              className="h-10 w-10 shrink-0 rounded-lg object-cover"
                            />
                          )}

                          <p className="line-clamp-2 text-xs font-medium text-gray-700">
                            {notification.target}
                          </p>
                        </div>
                      )}

                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-[11px] text-gray-400">
                          {notification.time}
                        </span>

                        {notification.unread && (
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                        )}
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="relative flex shrink-0 items-start gap-2">
                      {notification.unread && (
                        <span className="mt-2 hidden h-2 w-2 rounded-full bg-orange-500 sm:block" />
                      )}

                      <button
                        onClick={() =>
                          setShowMenu(
                            showMenu === notification.id
                              ? null
                              : notification.id
                          )
                        }
                        className="rounded-lg p-1.5 text-gray-400 opacity-100 transition hover:bg-gray-200 hover:text-gray-700 sm:opacity-0 sm:group-hover:opacity-100"
                        title="More options"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {showMenu === notification.id && (
                        <div className="absolute right-0 top-9 z-20 w-44 rounded-xl border border-gray-200 bg-white p-1.5 shadow-xl">
                          {notification.unread && (
                            <button
                              onClick={() =>
                                markAsRead(notification.id)
                              }
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs text-gray-600 hover:bg-gray-100"
                            >
                              <Check size={15} />
                              Mark as read
                            </button>
                          )}

                          <button
                            onClick={() =>
                              deleteNotification(notification.id)
                            }
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs text-red-500 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
                            Delete notification
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}

          {filteredNotifications.length === 0 && (
            <div className="px-5 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <Bell size={28} />
              </div>

              <h3 className="mt-4 font-bold text-gray-800">
                No notifications found
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                There is nothing to show in this category right now.
              </p>

              <button
                onClick={() => setActiveFilter("All")}
                className="mt-4 text-sm font-semibold text-orange-600 hover:text-orange-700"
              >
                View all notifications
              </button>
            </div>
          )}
        </div>

        {/* FOOTER */}
        {filteredNotifications.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-5 text-center">
            <p className="text-xs text-gray-400">
              You are viewing your recent notifications.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
