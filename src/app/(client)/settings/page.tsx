
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserRound,
  Lock,
  Bell,
  ShieldCheck,
  Eye,
  EyeOff,
  Globe,
  Moon,
  Sun,
  Smartphone,
  Mail,
  MessageCircle,
  Heart,
  Users,
  ShoppingBag,
  Camera,
  Trash2,
  LogOut,
  ChevronRight,
  Check,
  Save,
  Settings as SettingsIcon,
  Monitor,
  AlertTriangle,
} from "lucide-react";

type Section =
  | "account"
  | "privacy"
  | "notifications"
  | "security"
  | "appearance"
  | "danger";

export default function SettingsPage() {
  const [activeSection, setActiveSection] =
    useState<Section>("account");

  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    messageNotifications: true,
    likeNotifications: true,
    commentNotifications: true,
    followNotifications: true,
    productNotifications: true,
    profileVisibility: "public",
    showOnlineStatus: true,
    allowMessages: "everyone",
    showActivity: true,
    theme: "light",
    language: "English",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [message, setMessage] = useState("");

  const updateSetting = (
    key: keyof typeof settings,
    value: string | boolean
  ) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    // Connect to your saveSettings Server Action here.
    setMessage("Settings saved successfully.");

    setTimeout(() => setMessage(""), 3000);
  };

  const navigation: {
    id: Section;
    label: string;
    description: string;
    icon: typeof UserRound;
  }[] = [
    {
      id: "account",
      label: "Account",
      description: "Personal account preferences",
      icon: UserRound,
    },
    {
      id: "privacy",
      label: "Privacy",
      description: "Control your visibility",
      icon: Eye,
    },
    {
      id: "notifications",
      label: "Notifications",
      description: "Manage your alerts",
      icon: Bell,
    },
    {
      id: "security",
      label: "Security",
      description: "Password and account security",
      icon: ShieldCheck,
    },
    {
      id: "appearance",
      label: "Appearance",
      description: "Theme and language",
      icon: Sun,
    },
    {
      id: "danger",
      label: "Account management",
      description: "Logout or delete account",
      icon: AlertTriangle,
    },
  ];

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? "bg-orange-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
          checked ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );

  const SettingRow = ({
    title,
    description,
    checked,
    onChange,
  }: {
    title: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
  }) => (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div>
        <h4 className="text-sm font-semibold text-gray-800">
          {title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-gray-500">
          {description}
        </p>
      </div>

      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  const SelectRow = ({
    title,
    description,
    value,
    options,
    onChange,
  }: {
    title: string;
    description: string;
    value: string;
    options: { label: string; value: string }[];
    onChange: (value: string) => void;
  }) => (
    <div className="flex flex-col justify-between gap-3 border-b border-gray-100 py-4 last:border-0 sm:flex-row sm:items-center">
      <div>
        <h4 className="text-sm font-semibold text-gray-800">
          {title}
        </h4>
        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-orange-400"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case "account":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Account settings
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Manage your Sellora account information.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  alt="Profile"
                  className="h-14 w-14 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-900">
                    David Michael
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    @david_michael
                  </p>
                </div>

                <Link
                  href="/profile/edit"
                  className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Edit profile
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Email address
                </label>
                <input
                  type="email"
                  defaultValue="david@example.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                />
                <p className="mt-2 text-xs text-gray-400">
                  Your email is used for account communication.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Phone number
                </label>
                <input
                  type="tel"
                  defaultValue="+234 800 000 0000"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-800">
                  Language
                </label>
                <select
                  value={settings.language}
                  onChange={(e) =>
                    updateSetting("language", e.target.value)
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
                >
                  <option>English</option>
                  <option>French</option>
                </select>
              </div>
            </div>
          </div>
        );

      case "privacy":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Privacy settings
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Decide what other Sellora users can see and do.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-gray-800">
                Profile visibility
              </h3>

              <SelectRow
                title="Who can view your profile?"
                description="Choose who can access your public profile."
                value={settings.profileVisibility}
                options={[
                  { label: "Everyone", value: "public" },
                  { label: "Logged-in users", value: "members" },
                ]}
                onChange={(value) =>
                  updateSetting("profileVisibility", value)
                }
              />

              <SelectRow
                title="Who can send you messages?"
                description="Control who can start a conversation with you."
                value={settings.allowMessages}
                options={[
                  { label: "Everyone", value: "everyone" },
                  { label: "People I follow", value: "following" },
                ]}
                onChange={(value) =>
                  updateSetting("allowMessages", value)
                }
              />
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-gray-800">
                Activity and presence
              </h3>

              <SettingRow
                title="Show online status"
                description="Let others know when you are active."
                checked={settings.showOnlineStatus}
                onChange={(value) =>
                  updateSetting("showOnlineStatus", value)
                }
              />

              <SettingRow
                title="Show activity"
                description="Allow others to see your public activity."
                checked={settings.showActivity}
                onChange={(value) =>
                  updateSetting("showActivity", value)
                }
              />
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Notification settings
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Choose which activities you want to be notified about.
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-gray-800">
                Notification channels
              </h3>

              <SettingRow
                title="Email notifications"
                description="Receive selected notifications by email."
                checked={settings.emailNotifications}
                onChange={(value) =>
                  updateSetting("emailNotifications", value)
                }
              />

              <SettingRow
                title="Push notifications"
                description="Receive browser or device notifications."
                checked={settings.pushNotifications}
                onChange={(value) =>
                  updateSetting("pushNotifications", value)
                }
              />

              <SettingRow
                title="Message notifications"
                description="Get notified when someone sends you a message."
                checked={settings.messageNotifications}
                onChange={(value) =>
                  updateSetting("messageNotifications", value)
                }
              />
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-gray-800">
                Activity notifications
              </h3>

              <SettingRow
                title="Likes"
                description="When someone likes your post."
                checked={settings.likeNotifications}
                onChange={(value) =>
                  updateSetting("likeNotifications", value)
                }
              />

              <SettingRow
                title="Comments"
                description="When someone comments on your post."
                checked={settings.commentNotifications}
                onChange={(value) =>
                  updateSetting("commentNotifications", value)
                }
              />

              <SettingRow
                title="New followers"
                description="When someone follows your profile."
                checked={settings.followNotifications}
                onChange={(value) =>
                  updateSetting("followNotifications", value)
                }
              />

              <SettingRow
                title="Product activity"
                description="Updates and interactions related to your products."
                checked={settings.productNotifications}
                onChange={(value) =>
                  updateSetting("productNotifications", value)
                }
              />
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Security settings
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Protect your Sellora account.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                  <Lock size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Change password
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Use a strong password you don't use elsewhere.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  { label: "Current password", name: "currentPassword" },
                  { label: "New password", name: "newPassword" },
                  { label: "Confirm new password", name: "confirmPassword" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm font-semibold text-gray-800">
                      {field.label}
                    </label>

                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                        className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-orange-400"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-3.5 text-gray-400"
                        title="Toggle password visibility"
                      >
                        {showPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setMessage("Connect your change-password action here.")
                  }
                  className="rounded-xl bg-orange-500 px-5 py-3 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  Update password
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <Monitor size={20} className="text-gray-500" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Active sessions
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Manage devices currently signed into your account.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-3">
                <div className="flex items-center gap-3">
                  <Monitor size={19} className="text-gray-500" />
                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      Windows · Chrome
                    </p>
                    <p className="mt-1 text-[10px] text-green-600">
                      Current session
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-green-100 px-2 py-1 text-[9px] font-bold text-green-700">
                  Active
                </span>
              </div>
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Appearance
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Customize how Sellora looks on your device.
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-bold text-gray-800">
                Theme
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "light", label: "Light", icon: Sun },
                  { value: "dark", label: "Dark", icon: Moon },
                ].map((item) => {
                  const Icon = item.icon;
                  const selected = settings.theme === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        updateSetting("theme", item.value)
                      }
                      className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-semibold transition ${
                        selected
                          ? "border-orange-400 bg-orange-50 text-orange-700"
                          : "border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Icon size={20} />
                      {item.label}
                      {selected && (
                        <Check size={16} className="ml-auto" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <Globe size={19} className="text-gray-500" />
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Language
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Choose your preferred language.
                  </p>
                </div>
              </div>

              <select
                value={settings.language}
                onChange={(e) =>
                  updateSetting("language", e.target.value)
                }
                className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
              >
                <option>English</option>
                <option>French</option>
              </select>
            </div>
          </div>
        );

      case "danger":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Account management
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Manage your Sellora account and sessions.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-gray-100 p-3 text-gray-600">
                  <LogOut size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-900">
                    Log out
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    Sign out of your Sellora account on this device.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowLogoutConfirm(true)}
                    className="mt-4 rounded-lg border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Log out
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-red-200 bg-red-50/50 p-5">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-red-100 p-3 text-red-600">
                  <Trash2 size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-red-700">
                    Delete account
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    Permanently delete your account. This may affect your
                    profile, store, products, messages and other platform data.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(true)}
                    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Delete my account
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="mx-auto max-w-6xl pb-10">

      {/* HEADER */}
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/"
          className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-gray-900">
            Settings
          </h1>
          <p className="mt-1 text-xs text-gray-500">
            Manage your account preferences and security.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

        {/* SIDEBAR */}
        <aside className="overflow-hidden rounded-2xl border border-gray-200 bg-white lg:col-span-4">
          <div className="border-b border-gray-100 p-5">
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="David Michael"
                className="h-12 w-12 rounded-xl object-cover"
              />
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  David Michael
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  @david_michael
                </p>
              </div>
            </div>
          </div>

          <nav className="space-y-1 p-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                    active
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={19} />

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">
                      {item.label}
                    </p>
                    <p className={`mt-0.5 text-[10px] ${
                      active ? "text-orange-500/80" : "text-gray-400"
                    }`}>
                      {item.description}
                    </p>
                  </div>

                  <ChevronRight size={16} />
                </button>
              );
            })}
          </nav>
        </aside>

        {/* CONTENT */}
        <main className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7 lg:col-span-8">

          {renderSection()}

          {activeSection !== "security" &&
            activeSection !== "danger" && (
              <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
                {message && (
                  <p className="mr-auto self-center text-xs font-medium text-green-600">
                    {message}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSave}
                  className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  <Save size={16} />
                  Save changes
                </button>
              </div>
            )}

          {activeSection === "security" && message && (
            <p className="mt-4 text-xs text-orange-600">
              {message}
            </p>
          )}
        </main>
      </div>

      {/* LOGOUT CONFIRMATION */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-600">
              <LogOut size={22} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-gray-900">
              Log out of Sellora?
            </h3>
            <p className="mt-2 text-center text-sm text-gray-500">
              You will need to sign in again to access your account.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  // Connect your logout Server Action here.
                  setShowLogoutConfirm(false);
                  setMessage("Connect your logout action here.");
                }}
                className="flex-1 rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white"
              >
                Log out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={22} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-gray-900">
              Delete your account?
            </h3>
            <p className="mt-2 text-center text-sm leading-relaxed text-gray-500">
              This action may permanently remove your account and associated
              data. Make sure you understand the consequences before continuing.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  // Connect a secure account deletion workflow here.
                  setShowDeleteConfirm(false);
                  setMessage("Connect your account deletion action here.");
                }}
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-semibold text-white"
              >
                Delete account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
