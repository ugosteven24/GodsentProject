
"use client";

import { useMemo, useState } from "react";
import {
  ShieldCheck,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Check,
  Lock,
  Users,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  Copy,
  Save,
  Eye,
  Settings,
} from "lucide-react";

type Permission = {
  key: string;
  label: string;
};

type PermissionGroup = {
  name: string;
  permissions: Permission[];
};

type Role = {
  id: string;
  name: string;
  description: string;
  color: string;
  users: number;
  system: boolean;
  permissions: string[];
  createdAt: string;
};

const permissionGroups: PermissionGroup[] = [
  {
    name: "Dashboard",
    permissions: [
      { key: "dashboard.view", label: "View dashboard" },
      { key: "dashboard.export", label: "Export dashboard data" },
    ],
  },
  {
    name: "Users",
    permissions: [
      { key: "users.view", label: "View users" },
      { key: "users.create", label: "Create users" },
      { key: "users.edit", label: "Edit users" },
      { key: "users.suspend", label: "Suspend users" },
      { key: "users.delete", label: "Delete users" },
    ],
  },
  {
    name: "Stores",
    permissions: [
      { key: "stores.view", label: "View stores" },
      { key: "stores.approve", label: "Approve stores" },
      { key: "stores.reject", label: "Reject stores" },
      { key: "stores.suspend", label: "Suspend stores" },
      { key: "stores.edit", label: "Edit store information" },
    ],
  },
  {
    name: "Products",
    permissions: [
      { key: "products.view", label: "View products" },
      { key: "products.approve", label: "Approve products" },
      { key: "products.reject", label: "Reject products" },
      { key: "products.suspend", label: "Suspend products" },
      { key: "products.delete", label: "Delete products" },
    ],
  },
  {
    name: "Categories",
    permissions: [
      { key: "categories.view", label: "View categories" },
      { key: "categories.create", label: "Create categories" },
      { key: "categories.edit", label: "Edit categories" },
      { key: "categories.delete", label: "Delete categories" },
    ],
  },
  {
    name: "Orders",
    permissions: [
      { key: "orders.view", label: "View orders" },
      { key: "orders.update", label: "Update order status" },
      { key: "orders.cancel", label: "Cancel orders" },
      { key: "orders.refund", label: "Process refunds" },
    ],
  },
  {
    name: "Messages",
    permissions: [
      { key: "messages.view", label: "View conversations" },
      { key: "messages.reply", label: "Reply to conversations" },
      { key: "messages.moderate", label: "Moderate conversations" },
    ],
  },
  {
    name: "Reviews & Ratings",
    permissions: [
      { key: "reviews.view", label: "View reviews" },
      { key: "reviews.hide", label: "Hide reviews" },
      { key: "reviews.restore", label: "Restore reviews" },
    ],
  },
  {
    name: "Reports & Complaints",
    permissions: [
      { key: "reports.view", label: "View reports" },
      { key: "reports.investigate", label: "Investigate reports" },
      { key: "reports.resolve", label: "Resolve reports" },
      { key: "reports.dismiss", label: "Dismiss reports" },
    ],
  },
  {
    name: "Payments & Transactions",
    permissions: [
      { key: "payments.view", label: "View transactions" },
      { key: "payments.refund", label: "Process refunds" },
      { key: "payments.payouts", label: "Manage seller payouts" },
      { key: "payments.export", label: "Export financial reports" },
    ],
  },
  {
    name: "Notifications",
    permissions: [
      { key: "notifications.view", label: "View notifications" },
      { key: "notifications.send", label: "Send notifications" },
    ],
  },
  {
    name: "Announcements",
    permissions: [
      { key: "announcements.view", label: "View announcements" },
      { key: "announcements.create", label: "Create announcements" },
      { key: "announcements.publish", label: "Publish announcements" },
      { key: "announcements.delete", label: "Delete announcements" },
    ],
  },
  {
    name: "Analytics & Reports",
    permissions: [
      { key: "analytics.view", label: "View analytics" },
      { key: "analytics.export", label: "Export analytics" },
    ],
  },
  {
    name: "Administrators",
    permissions: [
      { key: "administrators.view", label: "View administrators" },
      { key: "administrators.invite", label: "Invite administrators" },
      { key: "administrators.edit", label: "Edit administrators" },
      { key: "administrators.suspend", label: "Suspend administrators" },
    ],
  },
  {
    name: "Roles & Permissions",
    permissions: [
      { key: "roles.view", label: "View roles" },
      { key: "roles.create", label: "Create roles" },
      { key: "roles.edit", label: "Edit roles" },
      { key: "roles.delete", label: "Delete roles" },
      { key: "roles.assign", label: "Assign roles" },
    ],
  },
  {
    name: "Activity Logs",
    permissions: [
      { key: "activity_logs.view", label: "View activity logs" },
      { key: "activity_logs.export", label: "Export activity logs" },
    ],
  },
  {
    name: "Settings",
    permissions: [
      { key: "settings.view", label: "View settings" },
      { key: "settings.general", label: "Manage general settings" },
      { key: "settings.email", label: "Manage email settings" },
      { key: "settings.security", label: "Manage security settings" },
      { key: "settings.platform", label: "Manage platform settings" },
    ],
  },
];

const allPermissionKeys = permissionGroups.flatMap((group) =>
  group.permissions.map((permission) => permission.key)
);

const initialRoles: Role[] = [
  {
    id: "ROLE-001",
    name: "Super Admin",
    description: "Full access to all Sellora platform features.",
    color: "purple",
    users: 1,
    system: true,
    permissions: allPermissionKeys,
    createdAt: "Nov 01, 2026",
  },
  {
    id: "ROLE-002",
    name: "Administrator",
    description: "General platform management and administration.",
    color: "blue",
    users: 1,
    system: true,
    permissions: [
      "dashboard.view",
      "users.view",
      "users.edit",
      "stores.view",
      "stores.approve",
      "stores.reject",
      "products.view",
      "products.approve",
      "products.reject",
      "categories.view",
      "categories.create",
      "categories.edit",
      "orders.view",
      "orders.update",
      "messages.view",
      "reviews.view",
      "reports.view",
      "reports.investigate",
      "notifications.view",
      "announcements.view",
      "analytics.view",
    ],
    createdAt: "Nov 01, 2026",
  },
  {
    id: "ROLE-003",
    name: "Support",
    description: "Customer support and order assistance.",
    color: "green",
    users: 2,
    system: true,
    permissions: [
      "dashboard.view",
      "users.view",
      "orders.view",
      "orders.update",
      "messages.view",
      "messages.reply",
      "reports.view",
      "notifications.view",
    ],
    createdAt: "Nov 01, 2026",
  },
  {
    id: "ROLE-004",
    name: "Moderator",
    description: "Product, review and complaint moderation.",
    color: "orange",
    users: 2,
    system: true,
    permissions: [
      "dashboard.view",
      "stores.view",
      "products.view",
      "products.approve",
      "products.reject",
      "products.suspend",
      "reviews.view",
      "reviews.hide",
      "reviews.restore",
      "reports.view",
      "reports.investigate",
      "reports.resolve",
      "reports.dismiss",
      "messages.view",
      "messages.moderate",
    ],
    createdAt: "Nov 01, 2026",
  },
  {
    id: "ROLE-005",
    name: "Finance",
    description: "Financial transactions and seller payouts.",
    color: "indigo",
    users: 1,
    system: true,
    permissions: [
      "dashboard.view",
      "orders.view",
      "payments.view",
      "payments.refund",
      "payments.payouts",
      "payments.export",
      "analytics.view",
      "analytics.export",
    ],
    createdAt: "Nov 01, 2026",
  },
];

const colorStyles: Record<string, string> = {
  purple: "bg-purple-50 text-purple-700",
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  orange: "bg-orange-50 text-orange-700",
  indigo: "bg-indigo-50 text-indigo-700",
  gray: "bg-gray-100 text-gray-700",
};

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(
    permissionGroups.map((group) => group.name)
  );
  const [confirmDelete, setConfirmDelete] = useState<Role | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    color: "blue",
    permissions: [] as string[],
  });

  const filteredRoles = useMemo(() => {
    const query = search.toLowerCase();

    return roles.filter(
      (role) =>
        role.name.toLowerCase().includes(query) ||
        role.description.toLowerCase().includes(query)
    );
  }, [roles, search]);

  const totalAssigned = roles.reduce((sum, role) => sum + role.users, 0);

  function resetForm() {
    setForm({
      name: "",
      description: "",
      color: "blue",
      permissions: [],
    });
    setEditingId(null);
  }

  function openCreate() {
    resetForm();
    setShowForm(true);
  }

  function openEdit(role: Role) {
    setEditingId(role.id);
    setForm({
      name: role.name,
      description: role.description,
      color: role.color,
      permissions: [...role.permissions],
    });
    setSelectedRole(null);
    setShowForm(true);
  }

  function togglePermission(key: string) {
    setForm((current) => ({
      ...current,
      permissions: current.permissions.includes(key)
        ? current.permissions.filter((item) => item !== key)
        : [...current.permissions, key],
    }));
  }

  function toggleGroup(group: PermissionGroup) {
    const keys = group.permissions.map((permission) => permission.key);
    const allSelected = keys.every((key) =>
      form.permissions.includes(key)
    );

    setForm((current) => ({
      ...current,
      permissions: allSelected
        ? current.permissions.filter((key) => !keys.includes(key))
        : Array.from(new Set([...current.permissions, ...keys])),
    }));
  }

  function toggleExpanded(name: string) {
    setExpandedGroups((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  function saveRole() {
    if (!form.name.trim()) return;

    const duplicate = roles.some(
      (role) =>
        role.name.toLowerCase() === form.name.trim().toLowerCase() &&
        role.id !== editingId
    );

    if (duplicate) return;

    if (editingId) {
      setRoles((current) =>
        current.map((role) =>
          role.id === editingId
            ? {
                ...role,
                name: form.name.trim(),
                description: form.description.trim(),
                color: form.color,
                permissions: form.permissions,
              }
            : role
        )
      );
    } else {
      const newRole: Role = {
        id: `ROLE-${Date.now().toString().slice(-6)}`,
        name: form.name.trim(),
        description: form.description.trim(),
        color: form.color,
        users: 0,
        system: false,
        permissions: form.permissions,
        createdAt: new Date().toLocaleDateString("en-NG", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      setRoles((current) => [newRole, ...current]);
    }

    setShowForm(false);
    resetForm();
  }

  function deleteRole() {
    if (!confirmDelete) return;

    setRoles((current) =>
      current.filter((role) => role.id !== confirmDelete.id)
    );
    setConfirmDelete(null);
  }

  function duplicateRole(role: Role) {
    const copy: Role = {
      ...role,
      id: `ROLE-${Date.now().toString().slice(-6)}`,
      name: `${role.name} Copy`,
      description: `Copy of ${role.description}`,
      users: 0,
      system: false,
      createdAt: new Date().toLocaleDateString("en-NG", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
    };

    setRoles((current) => [copy, ...current]);
    setSelectedRole(null);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Roles & Permissions
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Define administrator roles and control access to Sellora features.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={17} />
          Create role
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total roles"
          value={roles.length}
          icon={ShieldCheck}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Assigned administrators"
          value={totalAssigned}
          icon={Users}
          color="bg-green-50 text-green-600"
        />
        <StatCard
          title="System roles"
          value={roles.filter((role) => role.system).length}
          icon={Lock}
          color="bg-purple-50 text-purple-600"
        />
      </div>

      {/* Roles table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-900">All roles</h2>
            <p className="mt-1 text-sm text-gray-500">
              Manage access profiles for your administrators.
            </p>
          </div>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search roles..."
              className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Role</th>
                <th className="px-5 py-4 font-semibold">Permissions</th>
                <th className="px-5 py-4 font-semibold">Administrators</th>
                <th className="px-5 py-4 font-semibold">Type</th>
                <th className="px-5 py-4 font-semibold">Created</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredRoles.map((role) => (
                <tr key={role.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${colorStyles[role.color]}`}
                      >
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {role.name}
                        </p>
                        <p className="mt-1 max-w-xs text-xs text-gray-500">
                          {role.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-gray-800">
                      {role.permissions.length}
                    </span>
                    <span className="ml-1 text-xs text-gray-400">
                      permissions
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users size={15} className="text-gray-400" />
                      {role.users}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        role.system
                          ? "bg-purple-50 text-purple-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {role.system ? "System" : "Custom"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {role.createdAt}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedRole(role)}
                      className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={15} className="inline" />
                      <span className="ml-1">View</span>
                    </button>
                  </td>
                </tr>
              ))}

              {filteredRoles.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <ShieldCheck className="mx-auto text-gray-300" size={30} />
                    <p className="mt-3 font-semibold text-gray-900">
                      No roles found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try another search term.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredRoles.length} of {roles.length} roles
        </div>
      </div>

      {/* Create / Edit role modal */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)} wide>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                {editingId ? "Edit role" : "Create new role"}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Set a role name and choose its permissions.
              </p>
            </div>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="grid gap-6 p-5 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Role information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Role information</h3>

              <Field label="Role name">
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      name: e.target.value,
                    }))
                  }
                  placeholder="e.g. Customer Care Manager"
                  className="form-input"
                />
              </Field>

              <Field label="Description">
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Describe what this role can do..."
                  className="form-input resize-none"
                />
              </Field>

              <Field label="Role color">
                <select
                  value={form.color}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      color: e.target.value,
                    }))
                  }
                  className="form-input"
                >
                  <option value="blue">Blue</option>
                  <option value="green">Green</option>
                  <option value="purple">Purple</option>
                  <option value="orange">Orange</option>
                  <option value="indigo">Indigo</option>
                  <option value="gray">Gray</option>
                </select>
              </Field>

              <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
                <div className="flex items-center gap-2 font-semibold">
                  <Lock size={16} />
                  Permission security
                </div>
                <p className="mt-2 text-xs leading-5">
                  Only grant permissions required for the administrator's
                  responsibilities. Financial and account-management access
                  should be restricted.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-4">
                <p className="text-sm font-semibold text-gray-900">
                  Selected permissions
                </p>
                <p className="mt-1 text-2xl font-bold text-blue-600">
                  {form.permissions.length}
                </p>
                <p className="text-xs text-gray-500">
                  of {allPermissionKeys.length} available permissions
                </p>
              </div>
            </div>

            {/* Permissions */}
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Assign permissions
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Select what this role can access.
                  </p>
                </div>

                <button
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      permissions:
                        current.permissions.length === allPermissionKeys.length
                          ? []
                          : [...allPermissionKeys],
                    }))
                  }
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  {form.permissions.length === allPermissionKeys.length
                    ? "Clear all"
                    : "Select all"}
                </button>
              </div>

              <div className="max-h-[540px] space-y-3 overflow-y-auto pr-1">
                {permissionGroups.map((group) => {
                  const keys = group.permissions.map(
                    (permission) => permission.key
                  );
                  const selectedCount = keys.filter((key) =>
                    form.permissions.includes(key)
                  ).length;
                  const expanded = expandedGroups.includes(group.name);

                  return (
                    <div
                      key={group.name}
                      className="overflow-hidden rounded-xl border border-gray-200"
                    >
                      <div className="flex items-center justify-between bg-gray-50 px-4 py-3">
                        <button
                          onClick={() => toggleExpanded(group.name)}
                          className="flex items-center gap-2 text-sm font-semibold text-gray-800"
                        >
                          {expanded ? (
                            <ChevronDown size={16} />
                          ) : (
                            <ChevronRight size={16} />
                          )}
                          {group.name}
                          <span className="text-xs font-normal text-gray-400">
                            ({selectedCount}/{keys.length})
                          </span>
                        </button>

                        <button
                          onClick={() => toggleGroup(group)}
                          className="text-xs font-semibold text-blue-600 hover:underline"
                        >
                          {selectedCount === keys.length
                            ? "Deselect all"
                            : "Select all"}
                        </button>
                      </div>

                      {expanded && (
                        <div className="divide-y divide-gray-100 px-4">
                          {group.permissions.map((permission) => (
                            <label
                              key={permission.key}
                              className="flex cursor-pointer items-center justify-between gap-3 py-3"
                            >
                              <span className="text-sm text-gray-600">
                                {permission.label}
                              </span>
                              <input
                                type="checkbox"
                                checked={form.permissions.includes(
                                  permission.key
                                )}
                                onChange={() =>
                                  togglePermission(permission.key)
                                }
                                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row">
            <button
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={saveRole}
              disabled={!form.name.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={16} />
              {editingId ? "Save changes" : "Create role"}
            </button>
          </div>
        </Modal>
      )}

      {/* Role details */}
      {selectedRole && (
        <Modal onClose={() => setSelectedRole(null)} wide>
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Role details
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                {selectedRole.id}
              </p>
            </div>
            <button
              onClick={() => setSelectedRole(null)}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
            >
              <X size={19} />
            </button>
          </div>

          <div className="space-y-5 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${colorStyles[selectedRole.color]}`}
                  >
                    {selectedRole.name}
                  </span>
                  {selectedRole.system && (
                    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                      System role
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  {selectedRole.description}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => duplicateRole(selectedRole)}
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700"
                >
                  <Copy size={15} />
                  Duplicate
                </button>

                <button
                  onClick={() => openEdit(selectedRole)}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  <Edit size={15} />
                  Edit role
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-3">
              <Detail label="Assigned admins" value={selectedRole.users.toString()} />
              <Detail
                label="Permissions"
                value={selectedRole.permissions.length.toString()}
              />
              <Detail label="Created" value={selectedRole.createdAt} />
            </div>

            <div>
              <h3 className="mb-3 font-semibold text-gray-900">
                Permission breakdown
              </h3>

              <div className="max-h-[450px] space-y-3 overflow-y-auto">
                {permissionGroups.map((group) => {
                  const selected = group.permissions.filter((permission) =>
                    selectedRole.permissions.includes(permission.key)
                  );

                  if (selected.length === 0) return null;

                  return (
                    <div
                      key={group.name}
                      className="rounded-xl border border-gray-200 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <h4 className="text-sm font-semibold text-gray-800">
                          {group.name}
                        </h4>
                        <span className="text-xs text-gray-400">
                          {selected.length} granted
                        </span>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        {selected.map((permission) => (
                          <div
                            key={permission.key}
                            className="flex items-center gap-2 text-xs text-gray-600"
                          >
                            <Check size={14} className="text-green-600" />
                            {permission.label}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {selectedRole.system ? (
              <p className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                This is a system role. Do not delete it or remove its critical
                permissions without a deliberate migration and security review.
              </p>
            ) : (
              <button
                onClick={() => {
                  setConfirmDelete(selectedRole);
                  setSelectedRole(null);
                }}
                disabled={selectedRole.users > 0}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={16} />
                Delete role
              </button>
            )}
          </div>
        </Modal>
      )}

      {/* Delete confirmation */}
      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <div className="p-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle size={23} />
            </div>
            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Delete this role?
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              You are about to delete <strong>{confirmDelete.name}</strong>.
              This cannot be undone in this prototype.
            </p>
            <div className="mt-5 flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={deleteRole}
                className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete role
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
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: typeof ShieldCheck;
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
    </div>
  );
}

function Field({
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

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-sm font-bold text-gray-900">{value}</p>
    </div>
  );
}

function Modal({
  children,
  onClose,
  wide = false,
}: {
  children: React.ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`max-h-[92vh] w-full overflow-y-auto rounded-2xl bg-white shadow-2xl ${
          wide ? "max-w-6xl" : "max-w-xl"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
