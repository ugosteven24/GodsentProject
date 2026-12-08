
"use client";

import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserRound,
  Store,
  ShieldCheck,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  X,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  Filter,
  Download,
} from "lucide-react";

type UserRole = "Buyer" | "Seller";
type UserStatus = "Active" | "Suspended" | "Pending";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  storeName?: string;
  location: string;
  joinedAt: string;
  products: number;
  orders: number;
  avatar: string;
};

const initialUsers: User[] = [
  {
    id: 1,
    name: "John Okafor",
    email: "john.okafor@gmail.com",
    phone: "+234 803 123 4567",
    role: "Buyer",
    status: "Active",
    location: "Owerri, Imo State",
    joinedAt: "Dec 02, 2026",
    products: 0,
    orders: 12,
    avatar: "JO",
  },
  {
    id: 2,
    name: "Grace Eze",
    email: "grace.eze@gmail.com",
    phone: "+234 806 234 5678",
    role: "Seller",
    status: "Active",
    storeName: "Grace Fashion House",
    location: "Enugu, Enugu State",
    joinedAt: "Nov 28, 2026",
    products: 45,
    orders: 83,
    avatar: "GE",
  },
  {
    id: 3,
    name: "David Nwachukwu",
    email: "david.n@gmail.com",
    phone: "+234 809 345 6789",
    role: "Buyer",
    status: "Suspended",
    location: "Port Harcourt, Rivers State",
    joinedAt: "Nov 25, 2026",
    products: 0,
    orders: 3,
    avatar: "DN",
  },
  {
    id: 4,
    name: "Mary Johnson",
    email: "mary.johnson@gmail.com",
    phone: "+234 802 456 7890",
    role: "Seller",
    status: "Pending",
    storeName: "Mary Collections",
    location: "Lagos, Lagos State",
    joinedAt: "Nov 22, 2026",
    products: 8,
    orders: 0,
    avatar: "MJ",
  },
  {
    id: 5,
    name: "Samuel Chukwu",
    email: "samuel.c@gmail.com",
    phone: "+234 807 567 8901",
    role: "Buyer",
    status: "Active",
    location: "Abuja, FCT",
    joinedAt: "Nov 20, 2026",
    products: 0,
    orders: 7,
    avatar: "SC",
  },
  {
    id: 6,
    name: "Blessing Obi",
    email: "blessing.obi@gmail.com",
    phone: "+234 805 678 9012",
    role: "Seller",
    status: "Active",
    storeName: "Blessing Beauty Store",
    location: "Asaba, Delta State",
    joinedAt: "Nov 18, 2026",
    products: 29,
    orders: 56,
    avatar: "BO",
  },
  {
    id: 7,
    name: "Peter Williams",
    email: "peter.w@gmail.com",
    phone: "+234 801 789 0123",
    role: "Buyer",
    status: "Pending",
    location: "Uyo, Akwa Ibom",
    joinedAt: "Nov 15, 2026",
    products: 0,
    orders: 0,
    avatar: "PW",
  },
  {
    id: 8,
    name: "Esther Okoro",
    email: "esther.okoro@gmail.com",
    phone: "+234 804 890 1234",
    role: "Seller",
    status: "Suspended",
    storeName: "Esther Home Essentials",
    location: "Owerri, Imo State",
    joinedAt: "Nov 12, 2026",
    products: 16,
    orders: 21,
    avatar: "EO",
  },
];

type RoleFilter = "All" | UserRole;
type StatusFilter = "All" | UserStatus;

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [menuUserId, setMenuUserId] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 6;

  const stats = useMemo(() => {
    return {
      total: users.length,
      buyers: users.filter((user) => user.role === "Buyer").length,
      sellers: users.filter((user) => user.role === "Seller").length,
      suspended: users.filter((user) => user.status === "Suspended").length,
    };
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue) ||
        user.phone.toLowerCase().includes(searchValue) ||
        user.storeName?.toLowerCase().includes(searchValue);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / usersPerPage)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  function changeRole(role: RoleFilter) {
    setRoleFilter(role);
    setCurrentPage(1);
  }

  function changeStatus(status: StatusFilter) {
    setStatusFilter(status);
    setCurrentPage(1);
  }

  function toggleUserStatus(userId: number) {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              status:
                user.status === "Suspended" ? "Active" : "Suspended",
            }
          : user
      )
    );

    setMenuUserId(null);

    setSelectedUser((previous) => {
      if (!previous || previous.id !== userId) return previous;

      return {
        ...previous,
        status:
          previous.status === "Suspended" ? "Active" : "Suspended",
      };
    });
  }

  function getStatusStyle(status: UserStatus) {
    switch (status) {
      case "Active":
        return "bg-green-50 text-green-700";
      case "Suspended":
        return "bg-red-50 text-red-700";
      case "Pending":
        return "bg-amber-50 text-amber-700";
    }
  }

  function exportUsers() {
    const headers = [
      "Name",
      "Email",
      "Phone",
      "Role",
      "Status",
      "Location",
      "Joined",
    ];

    const rows = filteredUsers.map((user) => [
      user.name,
      user.email,
      user.phone,
      user.role,
      user.status,
      user.location,
      user.joinedAt,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sellora-users.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Users</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage buyers, sellers and their platform accounts.
          </p>
        </div>

        <button
          onClick={exportUsers}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
        >
          <Download size={17} />
          Export Users
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats.total}
          icon={<Users size={21} />}
          color="blue"
        />

        <StatCard
          title="Buyers"
          value={stats.buyers}
          icon={<UserRound size={21} />}
          color="purple"
        />

        <StatCard
          title="Sellers"
          value={stats.sellers}
          icon={<Store size={21} />}
          color="orange"
        />

        <StatCard
          title="Suspended Users"
          value={stats.suspended}
          icon={<ShieldCheck size={21} />}
          color="red"
        />
      </div>

      {/* Users table container */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Filters */}
        <div className="space-y-4 border-b border-gray-100 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-gray-900">
                All Platform Users
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredUsers.length} users found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search users..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    changeStatus(event.target.value as StatusFilter)
                  }
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-40"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
            </div>
          </div>

          {/* Role tabs */}
          <div className="flex gap-5 overflow-x-auto">
            {(["All", "Buyer", "Seller"] as RoleFilter[]).map((role) => {
              const active = roleFilter === role;

              return (
                <button
                  key={role}
                  onClick={() => changeRole(role)}
                  className={`relative whitespace-nowrap pb-2 text-sm font-medium transition ${
                    active
                      ? "text-blue-600"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {role === "All" ? "All Users" : `${role}s`}

                  {active && (
                    <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-blue-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Joined</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedUsers.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-gray-50/70"
                >
                  {/* User */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                        {user.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {user.name}
                        </p>

                        <p className="mt-0.5 text-xs text-gray-500">
                          {user.email}
                        </p>

                        {user.storeName && (
                          <p className="mt-0.5 text-xs text-gray-400">
                            {user.storeName}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                        user.role === "Seller"
                          ? "bg-purple-50 text-purple-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* Location */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.location}
                  </td>

                  {/* Joined */}
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {user.joinedAt}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="relative flex justify-end">
                      <button
                        onClick={() =>
                          setMenuUserId(
                            menuUserId === user.id ? null : user.id
                          )
                        }
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        aria-label={`Actions for ${user.name}`}
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {menuUserId === user.id && (
                        <>
                          <button
                            aria-label="Close actions menu"
                            className="fixed inset-0 z-10 cursor-default"
                            onClick={() => setMenuUserId(null)}
                          />

                          <div className="absolute right-0 top-10 z-20 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedUser(user);
                                setMenuUserId(null);
                              }}
                              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
                            >
                              <Eye size={16} />
                              View Details
                            </button>

                            <button
                              onClick={() => toggleUserStatus(user.id)}
                              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-gray-50 ${
                                user.status === "Suspended"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {user.status === "Suspended" ? (
                                <CheckCircle size={16} />
                              ) : (
                                <Ban size={16} />
                              )}

                              {user.status === "Suspended"
                                ? "Activate User"
                                : "Suspend User"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <Users size={22} />
                    </div>

                    <p className="mt-3 text-sm font-semibold text-gray-800">
                      No users found
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredUsers.length === 0
                ? 0
                : (currentPage - 1) * usersPerPage + 1}
              -
              {Math.min(currentPage * usersPerPage, filteredUsers.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredUsers.length}
            </span>{" "}
            users
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentPage((page) => Math.max(1, page - 1))
              }
              disabled={currentPage === 1}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {page}
                </button>
              )
            )}

            <button
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
              disabled={currentPage === totalPages}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* User details modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
              <div>
                <h3 className="font-semibold text-gray-900">
                  User Details
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Account information and activity
                </p>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-lg font-bold text-blue-600">
                  {selectedUser.avatar}
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {selectedUser.name}
                  </h4>

                  <p className="mt-1 text-sm text-gray-500">
                    {selectedUser.role}
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(
                      selectedUser.status
                    )}`}
                  >
                    {selectedUser.status}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <DetailRow
                  icon={<Mail size={17} />}
                  label="Email Address"
                  value={selectedUser.email}
                />

                <DetailRow
                  icon={<Phone size={17} />}
                  label="Phone Number"
                  value={selectedUser.phone}
                />

                <DetailRow
                  icon={<MapPin size={17} />}
                  label="Location"
                  value={selectedUser.location}
                />

                <DetailRow
                  icon={<CalendarDays size={17} />}
                  label="Date Joined"
                  value={selectedUser.joinedAt}
                />
              </div>

              {selectedUser.role === "Seller" && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">Products</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      {selectedUser.products}
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-xs text-gray-500">Orders</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">
                      {selectedUser.orders}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setSelectedUser(null)}
                  className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>

                <button
                  onClick={() => toggleUserStatus(selectedUser.id)}
                  className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium text-white ${
                    selectedUser.status === "Suspended"
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                >
                  {selectedUser.status === "Suspended"
                    ? "Activate User"
                    : "Suspend User"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "purple" | "orange" | "red";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className={`rounded-lg p-2.5 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="rounded-lg bg-gray-100 p-2 text-gray-500">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="truncate text-sm font-medium text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
}
