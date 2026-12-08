
"use client";

import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Users,
  UserPlus,
  Search,
  Eye,
  Edit,
  Ban,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  X,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Shield,
  KeyRound,
  User,
  CalendarDays,
  Lock,
  Trash2,
  Send,
  AlertTriangle,
} from "lucide-react";

type AdminStatus = "Active" | "Suspended" | "Invited";

type AdminRole =
  | "Super Admin"
  | "Administrator"
  | "Support"
  | "Moderator"
  | "Finance";

type Administrator = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminRole;
  status: AdminStatus;
  joinedAt: string;
  lastLogin: string;
  avatar: string;
  permissions: string[];
};

const initialAdmins: Administrator[] = [
  {
    id: "ADM-1001",
    name: "Stephen Arinze",
    email: "stephen@sellora.com",
    phone: "+234 801 234 5678",
    role: "Super Admin",
    status: "Active",
    joinedAt: "Nov 01, 2026",
    lastLogin: "Today, 09:42 AM",
    avatar: "SA",
    permissions: ["Full platform access"],
  },
  {
    id: "ADM-1002",
    name: "Grace Okafor",
    email: "grace@sellora.com",
    phone: "+234 802 345 6789",
    role: "Administrator",
    status: "Active",
    joinedAt: "Nov 05, 2026",
    lastLogin: "Today, 08:15 AM",
    avatar: "GO",
    permissions: ["Users", "Stores", "Products", "Orders"],
  },
  {
    id: "ADM-1003",
    name: "David Eze",
    email: "david@sellora.com",
    phone: "+234 803 456 7890",
    role: "Support",
    status: "Active",
    joinedAt: "Nov 10, 2026",
    lastLogin: "Today, 07:50 AM",
    avatar: "DE",
    permissions: ["Messages", "Orders", "Users"],
  },
  {
    id: "ADM-1004",
    name: "Mary Johnson",
    email: "mary@sellora.com",
    phone: "+234 804 567 8901",
    role: "Moderator",
    status: "Active",
    joinedAt: "Nov 12, 2026",
    lastLogin: "Yesterday, 04:20 PM",
    avatar: "MJ",
    permissions: ["Products", "Reviews", "Reports"],
  },
  {
    id: "ADM-1005",
    name: "Peter Nwachukwu",
    email: "peter@sellora.com",
    phone: "+234 805 678 9012",
    role: "Finance",
    status: "Active",
    joinedAt: "Nov 15, 2026",
    lastLogin: "Yesterday, 11:30 AM",
    avatar: "PN",
    permissions: ["Payments", "Transactions", "Analytics"],
  },
  {
    id: "ADM-1006",
    name: "Chika Williams",
    email: "chika@sellora.com",
    phone: "+234 806 789 0123",
    role: "Support",
    status: "Suspended",
    joinedAt: "Nov 18, 2026",
    lastLogin: "Nov 25, 2026",
    avatar: "CW",
    permissions: ["Messages", "Orders", "Users"],
  },
  {
    id: "ADM-1007",
    name: "Esther Obi",
    email: "esther@sellora.com",
    phone: "+234 807 890 1234",
    role: "Moderator",
    status: "Invited",
    joinedAt: "Dec 06, 2026",
    lastLogin: "Never logged in",
    avatar: "EO",
    permissions: ["Products", "Reviews", "Reports"],
  },
];

const roleStyles: Record<AdminRole, string> = {
  "Super Admin": "bg-purple-50 text-purple-700",
  Administrator: "bg-blue-50 text-blue-700",
  Support: "bg-green-50 text-green-700",
  Moderator: "bg-orange-50 text-orange-700",
  Finance: "bg-indigo-50 text-indigo-700",
};

const statusStyles: Record<AdminStatus, string> = {
  Active: "bg-green-50 text-green-700",
  Suspended: "bg-red-50 text-red-700",
  Invited: "bg-amber-50 text-amber-700",
};

const availableRoles: AdminRole[] = [
  "Administrator",
  "Support",
  "Moderator",
  "Finance",
];

const rolePermissions: Record<AdminRole, string[]> = {
  "Super Admin": ["Full platform access"],
  Administrator: ["Users", "Stores", "Products", "Orders", "Analytics"],
  Support: ["Messages", "Orders", "Users"],
  Moderator: ["Products", "Reviews", "Reports"],
  Finance: ["Payments", "Transactions", "Analytics"],
};

export default function AdministratorsPage() {
  const [admins, setAdmins] =
    useState<Administrator[]>(initialAdmins);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const [page, setPage] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [selectedAdmin, setSelectedAdmin] =
    useState<Administrator | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] =
    useState<Administrator | null>(null);
  const [confirmAction, setConfirmAction] =
    useState<"suspend" | "activate" | "delete" | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Support" as AdminRole,
  });

  const pageSize = 6;

  const filteredAdmins = useMemo(() => {
    const query = search.toLowerCase();

    return admins.filter((admin) => {
      const matchesSearch =
        admin.name.toLowerCase().includes(query) ||
        admin.email.toLowerCase().includes(query) ||
        admin.id.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || admin.status === statusFilter;

      const matchesRole =
        roleFilter === "All" || admin.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [admins, search, statusFilter, roleFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAdmins.length / pageSize)
  );

  const paginatedAdmins = filteredAdmins.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const activeCount = admins.filter(
    (admin) => admin.status === "Active"
  ).length;

  const suspendedCount = admins.filter(
    (admin) => admin.status === "Suspended"
  ).length;

  const invitedCount = admins.filter(
    (admin) => admin.status === "Invited"
  ).length;

  function updateForm(key: keyof typeof form, value: string) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function openCreate() {
    setEditingId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      role: "Support",
    });
    setShowForm(true);
  }

  function openEdit(admin: Administrator) {
    setEditingId(admin.id);
    setForm({
      name: admin.name,
      email: admin.email,
      phone: admin.phone,
      role: admin.role,
    });
    setShowForm(true);
    setSelectedAdmin(null);
  }

  function saveAdmin() {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      return;
    }

    const emailExists = admins.some(
      (admin) =>
        admin.email.toLowerCase() === form.email.trim().toLowerCase() &&
        admin.id !== editingId
    );

    if (emailExists) return;

    if (editingId) {
      setAdmins((current) =>
        current.map((admin) =>
          admin.id === editingId
            ? {
                ...admin,
                name: form.name.trim(),
                email: form.email.trim(),
                phone: form.phone.trim(),
                role: form.role,
                permissions: rolePermissions[form.role],
              }
            : admin
        )
      );
    } else {
      const newAdmin: Administrator = {
        id: `ADM-${Date.now().toString().slice(-6)}`,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        role: form.role,
        status: "Invited",
        joinedAt: new Date().toLocaleDateString("en-NG", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        lastLogin: "Never logged in",
        avatar: form.name
          .trim()
          .split(/\s+/)
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        permissions: rolePermissions[form.role],
      };

      setAdmins((current) => [newAdmin, ...current]);
    }

    setShowForm(false);
    setEditingId(null);
    setPage(1);
  }

  function openConfirmation(
    admin: Administrator,
    action: "suspend" | "activate" | "delete"
  ) {
    setConfirmTarget(admin);
    setConfirmAction(action);
  }

  function confirmChange() {
    if (!confirmTarget || !confirmAction) return;

    if (confirmAction === "delete") {
      setAdmins((current) =>
        current.filter((admin) => admin.id !== confirmTarget.id)
      );
    } else {
      setAdmins((current) =>
        current.map((admin) =>
          admin.id === confirmTarget.id
            ? {
                ...admin,
                status:
                  confirmAction === "suspend"
                    ? "Suspended"
                    : "Active",
              }
            : admin
        )
      );
    }

    setConfirmTarget(null);
    setConfirmAction(null);
    setSelectedAdmin(null);
  }

  function resetFilters() {
    setSearch("");
    setStatusFilter("All");
    setRoleFilter("All");
    setPage(1);
  }

  function exportCSV() {
    const headers = [
      "ID",
      "Name",
      "Email",
      "Phone",
      "Role",
      "Status",
      "Joined At",
      "Last Login",
    ];

    const rows = filteredAdmins.map((admin) => [
      admin.id,
      admin.name,
      admin.email,
      admin.phone,
      admin.role,
      admin.status,
      admin.joinedAt,
      admin.lastLogin,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sellora-administrators.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Administrators
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage admin accounts and control access to Sellora.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Export
          </button>

          <button
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <UserPlus size={17} />
            Add administrator
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Administrators"
          value={admins.length}
          description="Registered admin accounts"
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Active"
          value={activeCount}
          description="Administrators with active access"
          icon={CheckCircle2}
          color="bg-green-50 text-green-600"
        />

        <StatCard
          title="Suspended"
          value={suspendedCount}
          description="Administrators with restricted access"
          icon={Ban}
          color="bg-red-50 text-red-600"
        />

        <StatCard
          title="Invited"
          value={invitedCount}
          description="Pending administrator invitations"
          icon={Mail}
          color="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Administrator list */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-bold text-gray-900">
                All administrators
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View and manage people with administrative access.
              </p>
            </div>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search administrators..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-72"
              />
            </div>
          </div>

          <div className="mt-5 flex gap-5 overflow-x-auto border-b border-gray-100">
            {["All", "Active", "Suspended", "Invited"].map((status) => {
              const count =
                status === "All"
                  ? admins.length
                  : admins.filter((admin) => admin.status === status).length;

              return (
                <button
                  key={status}
                  onClick={() => {
                    setStatusFilter(status);
                    setPage(1);
                  }}
                  className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-1 pb-3 text-sm font-medium ${
                    statusFilter === status
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {status}
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs font-semibold text-gray-500">
              Filter by role
            </label>
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value);
                setPage(1);
              }}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-500 sm:w-64"
            >
              <option value="All">All roles</option>
              {[
                "Super Admin",
                "Administrator",
                "Support",
                "Moderator",
                "Finance",
              ].map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Administrator</th>
                <th className="px-5 py-4 font-semibold">Role</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Joined</th>
                <th className="px-5 py-4 font-semibold">Last login</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {paginatedAdmins.map((admin) => (
                <tr key={admin.id} className="transition hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                        {admin.avatar}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {admin.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {admin.email}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {admin.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyles[admin.role]}`}
                    >
                      {admin.role}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[admin.status]}`}
                    >
                      {admin.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {admin.joinedAt}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {admin.lastLogin}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedAdmin(admin)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} className="inline" />
                      <span className="ml-1">View</span>
                    </button>
                  </td>
                </tr>
              ))}

              {paginatedAdmins.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <Users size={30} className="mx-auto text-gray-300" />
                    <p className="mt-3 font-semibold text-gray-900">
                      No administrators found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filters.
                    </p>
                    <button
                      onClick={resetFilters}
                      className="mt-3 text-sm font-semibold text-blue-600 hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <strong className="text-gray-800">
              {filteredAdmins.length === 0
                ? 0
                : (page - 1) * pageSize + 1}
              {" - "}
              {Math.min(page * pageSize, filteredAdmins.length)}
            </strong>{" "}
            of{" "}
            <strong className="text-gray-800">
              {filteredAdmins.length}
            </strong>
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm text-gray-600">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() =>
                setPage((p) => Math.min(totalPages, p + 1))
              }
              className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Add / Edit modal */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-lg font-bold text-gray-900">
              {editingId ? "Edit administrator" : "Add administrator"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {editingId
                ? "Update the administrator account details."
                : "Invite a new person to manage Sellora."}
            </p>
          </div>

          <div className="space-y-4 p-5">
            <FormField label="Full name">
              <input
                value={form.name}
                onChange={(e) => updateForm("name", e.target.value)}
                placeholder="Enter full name"
                className="form-input"
              />
            </FormField>

            <FormField label="Email address">
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateForm("email", e.target.value)}
                placeholder="admin@example.com"
                className="form-input"
              />
            </FormField>

            <FormField label="Phone number">
              <input
                value={form.phone}
                onChange={(e) => updateForm("phone", e.target.value)}
                placeholder="+234..."
                className="form-input"
              />
            </FormField>

            <FormField label="Administrator role">
              <select
                value={form.role}
                onChange={(e) => updateForm("role", e.target.value)}
                className="form-input"
              >
                {availableRoles.map((role) => (
                  <option key={role}>{role}</option>
                ))}
              </select>
            </FormField>

            <div className="rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-800">
              <strong>Role permissions:</strong>
              <p className="mt-1">
                {rolePermissions[form.role].join(", ")}
              </p>
              You can configure individual permissions under Roles & Permissions.
            </div>

            <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
              {editingId
                ? "Changes are local to this prototype."
                : "A real invitation must be sent through a secure, expiring invitation link. Never create an administrator with a shared default password."}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={saveAdmin}
                disabled={
                  !form.name.trim() ||
                  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
                }
                className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {editingId ? "Save changes" : "Create invitation"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Administrator details */}
      {selectedAdmin && (
        <Modal onClose={() => setSelectedAdmin(null)}>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                Administrator details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {selectedAdmin.id}
              </p>
            </div>

            <button
              onClick={() => setSelectedAdmin(null)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
                {selectedAdmin.avatar}
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {selectedAdmin.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedAdmin.email}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleStyles[selectedAdmin.role]}`}
                  >
                    {selectedAdmin.role}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[selectedAdmin.status]}`}
                  >
                    {selectedAdmin.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
              <DetailItem label="Phone" value={selectedAdmin.phone || "Not provided"} />
              <DetailItem label="Joined" value={selectedAdmin.joinedAt} />
              <DetailItem label="Last login" value={selectedAdmin.lastLogin} />
              <DetailItem label="Admin ID" value={selectedAdmin.id} />
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-800">
                Assigned permissions
              </h4>

              <div className="flex flex-wrap gap-2">
                {selectedAdmin.permissions.map((permission) => (
                  <span
                    key={permission}
                    className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-600"
                  >
                    {permission}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-4">
              <button
                onClick={() => openEdit(selectedAdmin)}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Edit size={16} />
                Edit
              </button>

              {selectedAdmin.status === "Active" &&
                selectedAdmin.role !== "Super Admin" && (
                  <button
                    onClick={() =>
                      openConfirmation(selectedAdmin, "suspend")
                    }
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Ban size={16} />
                    Suspend
                  </button>
                )}

              {selectedAdmin.status === "Suspended" && (
                <button
                  onClick={() =>
                    openConfirmation(selectedAdmin, "activate")
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <CheckCircle2 size={16} />
                  Activate
                </button>
              )}

              {selectedAdmin.role !== "Super Admin" && (
                <button
                  onClick={() =>
                    openConfirmation(selectedAdmin, "delete")
                  }
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Confirmation */}
      {confirmTarget && confirmAction && (
        <Modal onClose={() => {
          setConfirmTarget(null);
          setConfirmAction(null);
        }}>
          <div className="p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertTriangle size={23} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              {confirmAction === "suspend"
                ? "Suspend administrator?"
                : confirmAction === "activate"
                  ? "Activate administrator?"
                  : "Delete administrator?"}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              {confirmAction === "suspend"
                ? `This will revoke ${confirmTarget.name}'s administrative access in this prototype.`
                : confirmAction === "activate"
                  ? `This will restore ${confirmTarget.name}'s administrative access in this prototype.`
                  : `This will remove ${confirmTarget.name} from this local administrator list.`}
            </p>

            <div className="mt-5 flex gap-3">
              <button
                onClick={() => {
                  setConfirmTarget(null);
                  setConfirmAction(null);
                }}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={confirmChange}
                className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
                  confirmAction === "delete"
                    ? "bg-red-600 hover:bg-red-700"
                    : confirmAction === "suspend"
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-green-600 hover:bg-green-700"
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof Users;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {value.toLocaleString("en-NG")}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-3 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value}
      </p>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}
