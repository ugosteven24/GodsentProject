
"use client";

import { useState } from "react";
import {
  Settings,
  Store,
  Globe,
  Mail,
  Phone,
  MapPin,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
  Clock,
  ShieldCheck,
  X,
} from "lucide-react";

type GeneralSettings = {
  siteName: string;
  tagline: string;
  siteDescription: string;
  siteUrl: string;
  supportEmail: string;
  supportPhone: string;
  businessAddress: string;
  country: string;
  currency: string;
  timezone: string;
  language: string;
  dateFormat: string;
  maintenanceMode: boolean;
  allowRegistration: boolean;
  requireEmailVerification: boolean;
  requireStoreApproval: boolean;
  allowGuestBrowsing: boolean;
  allowProductReviews: boolean;
  maxProductImages: number;
  defaultCommission: number;
};

const initialSettings: GeneralSettings = {
  siteName: "Sellora",
  tagline: "Discover. Connect. Shop.",
  siteDescription:
    "Sellora connects buyers and sellers through a social shopping experience.",
  siteUrl: "https://sellora.com",
  supportEmail: "support@sellora.com",
  supportPhone: "+234 800 000 0000",
  businessAddress: "Nigeria",
  country: "NG",
  currency: "NGN",
  timezone: "Africa/Lagos",
  language: "en",
  dateFormat: "DD/MM/YYYY",
  maintenanceMode: false,
  allowRegistration: true,
  requireEmailVerification: true,
  requireStoreApproval: true,
  allowGuestBrowsing: true,
  allowProductReviews: true,
  maxProductImages: 8,
  defaultCommission: 7,
};

export default function GeneralSettingsPage() {
  const [settings, setSettings] =
    useState<GeneralSettings>(initialSettings);
  const [savedSettings, setSavedSettings] =
    useState<GeneralSettings>(initialSettings);
  const [showMaintenanceConfirm, setShowMaintenanceConfirm] =
    useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  const [activeTab, setActiveTab] = useState("general");

  const hasChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  function updateSetting<K extends keyof GeneralSettings>(
    key: K,
    value: GeneralSettings[K]
  ) {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
    setSaveMessage("");
  }

  function saveSettings() {
    // Prototype only. Replace with a protected Server Action.
    setSavedSettings({ ...settings });
    setSaveMessage("Settings saved successfully.");
  }

  function resetSettings() {
    setSettings({ ...initialSettings });
    setSavedSettings({ ...initialSettings });
    setSaveMessage("Settings restored to default values.");
    setShowResetConfirm(false);
  }

  function toggleMaintenance() {
    if (!settings.maintenanceMode) {
      setShowMaintenanceConfirm(true);
      return;
    }

    updateSetting("maintenanceMode", false);
  }

  function confirmMaintenance() {
    updateSetting("maintenanceMode", true);
    setShowMaintenanceConfirm(false);
  }

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "regional", label: "Regional", icon: Globe },
    { id: "marketplace", label: "Marketplace", icon: Store },
    { id: "access", label: "Access & Security", icon: ShieldCheck },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            General Settings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your Sellora platform identity and general configuration.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowResetConfirm(true)}
            disabled={!hasChanges}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={saveSettings}
            disabled={!hasChanges}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Save size={16} />
            Save changes
          </button>
        </div>
      </div>

      {/* Save message */}
      {saveMessage && (
        <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
          <CheckCircle2 size={17} />
          {saveMessage}
        </div>
      )}

      {/* Maintenance warning */}
      {settings.maintenanceMode && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="mt-0.5 text-amber-600" size={20} />
          <div>
            <p className="text-sm font-semibold text-amber-900">
              Maintenance mode is enabled
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-800">
              Visitors may be unable to access normal marketplace features.
              Remember to save your settings after making changes.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        {/* Settings navigation */}
        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            Configuration
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main settings */}
        <div className="space-y-6">
          {activeTab === "general" && (
            <>
              <Section
                title="Platform identity"
                description="Basic information displayed across your marketplace."
                icon={Store}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Platform name">
                    <input
                      value={settings.siteName}
                      onChange={(e) =>
                        updateSetting("siteName", e.target.value)
                      }
                      className="settings-input"
                    />
                  </Field>

                  <Field label="Tagline">
                    <input
                      value={settings.tagline}
                      onChange={(e) =>
                        updateSetting("tagline", e.target.value)
                      }
                      className="settings-input"
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="Platform description">
                      <textarea
                        rows={3}
                        value={settings.siteDescription}
                        onChange={(e) =>
                          updateSetting("siteDescription", e.target.value)
                        }
                        className="settings-input resize-none"
                      />
                    </Field>
                  </div>

                  <Field label="Website URL">
                    <div className="relative">
                      <Globe
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="url"
                        value={settings.siteUrl}
                        onChange={(e) =>
                          updateSetting("siteUrl", e.target.value)
                        }
                        className="settings-input pl-9"
                      />
                    </div>
                  </Field>
                </div>

                <div className="mt-5 border-t border-gray-100 pt-5">
                  <p className="mb-3 text-sm font-semibold text-gray-800">
                    Platform logo
                  </p>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <ImageIcon size={30} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Sellora logo
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Logo upload will be connected to your media storage.
                      </p>
                      <p className="mt-2 text-xs text-gray-400">
                        Recommended: PNG or SVG with a transparent background.
                      </p>
                    </div>
                  </div>
                </div>
              </Section>

              <Section
                title="Contact information"
                description="Contact details customers can use to reach your team."
                icon={Phone}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Support email">
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        type="email"
                        value={settings.supportEmail}
                        onChange={(e) =>
                          updateSetting("supportEmail", e.target.value)
                        }
                        className="settings-input pl-9"
                      />
                    </div>
                  </Field>

                  <Field label="Support phone">
                    <div className="relative">
                      <Phone
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        value={settings.supportPhone}
                        onChange={(e) =>
                          updateSetting("supportPhone", e.target.value)
                        }
                        className="settings-input pl-9"
                      />
                    </div>
                  </Field>

                  <div className="sm:col-span-2">
                    <Field label="Business address">
                      <div className="relative">
                        <MapPin
                          size={16}
                          className="absolute left-3 top-3 text-gray-400"
                        />
                        <textarea
                          rows={2}
                          value={settings.businessAddress}
                          onChange={(e) =>
                            updateSetting("businessAddress", e.target.value)
                          }
                          className="settings-input resize-none pl-9"
                        />
                      </div>
                    </Field>
                  </div>
                </div>
              </Section>

              <Section
                title="Platform availability"
                description="Control whether the marketplace is available to visitors."
                icon={Globe}
              >
                <SettingToggle
                  title="Maintenance mode"
                  description="Restrict normal marketplace access while maintenance is in progress."
                  checked={settings.maintenanceMode}
                  onChange={toggleMaintenance}
                  warning
                />
              </Section>
            </>
          )}

          {activeTab === "regional" && (
            <Section
              title="Regional preferences"
              description="Set the default language, currency, date format and timezone."
              icon={Globe}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Default country">
                  <select
                    value={settings.country}
                    onChange={(e) =>
                      updateSetting("country", e.target.value)
                    }
                    className="settings-input"
                  >
                    <option value="NG">Nigeria</option>
                    <option value="GH">Ghana</option>
                    <option value="KE">Kenya</option>
                    <option value="ZA">South Africa</option>
                  </select>
                </Field>

                <Field label="Default currency">
                  <select
                    value={settings.currency}
                    onChange={(e) =>
                      updateSetting("currency", e.target.value)
                    }
                    className="settings-input"
                  >
                    <option value="NGN">Nigerian Naira (NGN)</option>
                    <option value="USD">US Dollar (USD)</option>
                    <option value="GHS">Ghanaian Cedi (GHS)</option>
                    <option value="KES">Kenyan Shilling (KES)</option>
                    <option value="ZAR">South African Rand (ZAR)</option>
                  </select>
                </Field>

                <Field label="Timezone">
                  <select
                    value={settings.timezone}
                    onChange={(e) =>
                      updateSetting("timezone", e.target.value)
                    }
                    className="settings-input"
                  >
                    <option value="Africa/Lagos">
                      Africa/Lagos (WAT)
                    </option>
                    <option value="Africa/Accra">
                      Africa/Accra (GMT)
                    </option>
                    <option value="Africa/Nairobi">
                      Africa/Nairobi (EAT)
                    </option>
                    <option value="UTC">UTC</option>
                  </select>
                </Field>

                <Field label="Default language">
                  <select
                    value={settings.language}
                    onChange={(e) =>
                      updateSetting("language", e.target.value)
                    }
                    className="settings-input"
                  >
                    <option value="en">English</option>
                  </select>
                </Field>

                <Field label="Date format">
                  <select
                    value={settings.dateFormat}
                    onChange={(e) =>
                      updateSetting("dateFormat", e.target.value)
                    }
                    className="settings-input"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </Field>
              </div>

              <div className="mt-5 rounded-lg bg-blue-50 p-4 text-xs leading-5 text-blue-800">
                Changing the platform currency does not automatically convert
                existing product prices, payments or historical transactions.
                Handle currency conversion and multi-currency records separately.
              </div>
            </Section>
          )}

          {activeTab === "marketplace" && (
            <>
              <Section
                title="Marketplace configuration"
                description="Control how buyers and sellers use the platform."
                icon={Store}
              >
                <div className="space-y-1">
                  <SettingToggle
                    title="Allow new registrations"
                    description="Allow new buyers and sellers to create accounts."
                    checked={settings.allowRegistration}
                    onChange={(value) =>
                      updateSetting("allowRegistration", value)
                    }
                  />

                  <SettingToggle
                    title="Require email verification"
                    description="Require users to verify their email address before accessing protected features."
                    checked={settings.requireEmailVerification}
                    onChange={(value) =>
                      updateSetting("requireEmailVerification", value)
                    }
                  />

                  <SettingToggle
                    title="Require store approval"
                    description="New stores must be reviewed before they can sell products."
                    checked={settings.requireStoreApproval}
                    onChange={(value) =>
                      updateSetting("requireStoreApproval", value)
                    }
                  />

                  <SettingToggle
                    title="Allow guest browsing"
                    description="Visitors can explore products without creating an account."
                    checked={settings.allowGuestBrowsing}
                    onChange={(value) =>
                      updateSetting("allowGuestBrowsing", value)
                    }
                  />

                  <SettingToggle
                    title="Allow product reviews"
                    description="Allow eligible buyers to review products."
                    checked={settings.allowProductReviews}
                    onChange={(value) =>
                      updateSetting("allowProductReviews", value)
                    }
                  />
                </div>
              </Section>

              <Section
                title="Product and commission defaults"
                description="Default limits and marketplace commission configuration."
                icon={Settings}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Maximum product images">
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={settings.maxProductImages}
                      onChange={(e) =>
                        updateSetting(
                          "maxProductImages",
                          Math.min(20, Math.max(1, Number(e.target.value)))
                        )
                      }
                      className="settings-input"
                    />
                    <p className="mt-1 text-xs text-gray-400">
                      Maximum number of images allowed per product.
                    </p>
                  </Field>

                  <Field label="Default commission (%)">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step="0.5"
                      value={settings.defaultCommission}
                      onChange={(e) =>
                        updateSetting(
                          "defaultCommission",
                          Math.min(100, Math.max(0, Number(e.target.value)))
                        )
                      }
                      className="settings-input"
                    />
                    <p className="mt-1 text-xs text-gray-400">
                      Default commission for newly configured stores.
                    </p>
                  </Field>
                </div>

                <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <div className="flex items-start gap-2">
                    <AlertTriangle
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-600"
                    />
                    <p className="text-xs leading-5 text-amber-800">
                      Changing the default commission should not silently
                      change existing store agreements or historical orders.
                      Store-specific commission agreements should be stored
                      separately.
                    </p>
                  </div>
                </div>
              </Section>
            </>
          )}

          {activeTab === "access" && (
            <Section
              title="Access and security"
              description="Basic account access policies for your marketplace."
              icon={ShieldCheck}
            >
              <div className="space-y-1">
                <SettingToggle
                  title="Allow new registrations"
                  description="Enable or disable new account creation."
                  checked={settings.allowRegistration}
                  onChange={(value) =>
                    updateSetting("allowRegistration", value)
                  }
                />

                <SettingToggle
                  title="Require email verification"
                  description="Require users to verify their email before accessing protected features."
                  checked={settings.requireEmailVerification}
                  onChange={(value) =>
                    updateSetting("requireEmailVerification", value)
                  }
                />
              </div>

              <div className="mt-5 rounded-xl border border-gray-200 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={19} className="text-blue-600" />
                  <h3 className="font-semibold text-gray-900">
                    Administrative security
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Admin permissions, password policies, session expiration,
                  two-factor authentication and login restrictions should be
                  configured in the dedicated Security Settings page.
                </p>
              </div>
            </Section>
          )}

          {/* Save footer */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-gray-800">
                {hasChanges ? "Unsaved changes" : "All changes saved"}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Save your changes before leaving this page.
              </p>
            </div>

            <button
              onClick={saveSettings}
              disabled={!hasChanges}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save size={16} />
              Save changes
            </button>
          </div>
        </div>
      </div>

      {/* Maintenance confirmation */}
      {showMaintenanceConfirm && (
        <Modal onClose={() => setShowMaintenanceConfirm(false)}>
          <div className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <AlertTriangle size={23} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Enable maintenance mode?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Normal marketplace access may be restricted. Make sure you have
              a maintenance page ready before enabling this setting.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowMaintenanceConfirm(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>

              <button
                onClick={confirmMaintenance}
                className="flex-1 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
              >
                Enable maintenance
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reset confirmation */}
      {showResetConfirm && (
        <Modal onClose={() => setShowResetConfirm(false)}>
          <div className="p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-600">
              <RotateCcw size={22} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-900">
              Reset settings?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              This will discard your unsaved changes and restore the default
              values shown in this prototype.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={resetSettings}
                className="flex-1 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Reset settings
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Section({
  title,
  description,
  icon: Icon,
  children,
}: {
  title: string;
  description: string;
  icon: typeof Settings;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-start gap-3 border-b border-gray-100 p-5">
        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={19} />
        </div>
        <div>
          <h2 className="font-bold text-gray-900">{title}</h2>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            {description}
          </p>
        </div>
      </div>
      <div className="p-5">{children}</div>
    </section>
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

function SettingToggle({
  title,
  description,
  checked,
  onChange,
  warning = false,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-800">{title}</p>
        <p className="mt-1 text-xs leading-5 text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked
            ? warning
              ? "bg-amber-500"
              : "bg-blue-600"
            : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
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
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
        <div className="flex justify-end px-4 pt-4">
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
