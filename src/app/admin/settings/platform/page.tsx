
"use client";

import { useState } from "react";
import {
  Settings,
  Store,
  ShoppingBag,
  CreditCard,
  Star,
  Users,
  ShieldCheck,
  Save,
  RotateCcw,
  Info,
  AlertTriangle,
  Wrench,
  X,
  Percent,
  Truck,
} from "lucide-react";

type PlatformSettings = {
  allowBuyerRegistration: boolean;
  allowSellerRegistration: boolean;
  requireStoreApproval: boolean;
  requireProductApproval: boolean;
  allowGuestBrowsing: boolean;
  allowGuestCheckout: boolean;
  allowProductReviews: boolean;
  verifiedPurchaseReviewsOnly: boolean;
  allowStoreReviews: boolean;
  allowProductQuestions: boolean;
  allowBuyerSellerChat: boolean;
  allowSellerCalls: boolean;
  enableOrders: boolean;
  enableDelivery: boolean;
  enableSellerPayouts: boolean;
  payoutApprovalRequired: boolean;
  defaultCommission: number;
  minimumPayout: number;
  payoutSchedule: string;
  maxProductsPerStore: number;
  maxProductImages: number;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  showFeaturedStores: boolean;
  showFeaturedProducts: boolean;
};

const initialSettings: PlatformSettings = {
  allowBuyerRegistration: true,
  allowSellerRegistration: true,
  requireStoreApproval: true,
  requireProductApproval: false,
  allowGuestBrowsing: true,
  allowGuestCheckout: false,
  allowProductReviews: true,
  verifiedPurchaseReviewsOnly: true,
  allowStoreReviews: true,
  allowProductQuestions: true,
  allowBuyerSellerChat: true,
  allowSellerCalls: true,
  enableOrders: true,
  enableDelivery: true,
  enableSellerPayouts: true,
  payoutApprovalRequired: true,
  defaultCommission: 7,
  minimumPayout: 5000,
  payoutSchedule: "weekly",
  maxProductsPerStore: 500,
  maxProductImages: 8,
  maintenanceMode: false,
  maintenanceMessage:
    "Sellora is currently undergoing scheduled maintenance. Please check back shortly.",
  showFeaturedStores: true,
  showFeaturedProducts: true,
};

export default function PlatformSettingsPage() {
  const [settings, setSettings] =
    useState<PlatformSettings>(initialSettings);

  const [savedSettings, setSavedSettings] =
    useState<PlatformSettings>(initialSettings);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [confirmMaintenance, setConfirmMaintenance] = useState(false);
  const [pendingMaintenance, setPendingMaintenance] = useState(false);

  const isDirty =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  function update<K extends keyof PlatformSettings>(
    key: K,
    value: PlatformSettings[K]
  ) {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  async function handleSave() {
    setSaving(true);
    setNotice("");

    // TODO: Replace with a protected Server Action.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setSavedSettings(settings);
    setSaving(false);
    setNotice(
      "Demo settings saved locally. Connect a Server Action to persist these settings."
    );
  }

  function handleReset() {
    setSettings(savedSettings);
    setNotice("");
  }

  function openMaintenanceConfirmation() {
    setPendingMaintenance(!settings.maintenanceMode);
    setConfirmMaintenance(true);
  }

  function confirmMaintenanceChange() {
    update("maintenanceMode", pendingMaintenance);
    setConfirmMaintenance(false);
    setNotice(
      pendingMaintenance
        ? "Maintenance mode enabled in this demo. Backend enforcement is still required."
        : "Maintenance mode disabled in this demo."
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <Settings size={15} />
            <span>Settings</span>
            <span>/</span>
            <span className="text-gray-900">Platform Settings</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Platform Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Configure marketplace features, commerce rules and platform operations.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            disabled={!isDirty || saving}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-40"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={handleSave}
            disabled={!isDirty || saving}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          <Info size={18} className="mt-0.5 shrink-0" />
          {notice}
        </div>
      )}

      {/* Maintenance Mode */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-amber-50 p-2.5 text-amber-600">
              <Wrench size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Maintenance Mode</h2>
              <p className="mt-1 text-sm text-gray-500">
                Temporarily restrict access to the marketplace while performing maintenance.
              </p>
              <div className="mt-2">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    settings.maintenanceMode
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {settings.maintenanceMode ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={openMaintenanceConfirmation}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold ${
              settings.maintenanceMode
                ? "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                : "bg-amber-600 text-white hover:bg-amber-700"
            }`}
          >
            {settings.maintenanceMode ? "Disable Maintenance" : "Enable Maintenance"}
          </button>
        </div>

        <div className="border-t border-gray-100 p-5">
          <Field label="Maintenance Message">
            <textarea
              value={settings.maintenanceMessage}
              onChange={(e) => update("maintenanceMessage", e.target.value)}
              rows={3}
              className="platform-input resize-none"
              placeholder="Explain why the platform is unavailable..."
            />
          </Field>
        </div>
      </section>

      {/* Registration and Access */}
      <Section
        icon={<Users size={20} />}
        iconBg="bg-indigo-50"
        iconColor="text-indigo-600"
        title="Registration & Access"
        description="Control who can join and access the marketplace."
      >
        <Toggle
          title="Allow Buyer Registration"
          description="Allow new customers to create buyer accounts."
          checked={settings.allowBuyerRegistration}
          onChange={(v) => update("allowBuyerRegistration", v)}
        />

        <Toggle
          title="Allow Seller Registration"
          description="Allow users to register as marketplace sellers."
          checked={settings.allowSellerRegistration}
          onChange={(v) => update("allowSellerRegistration", v)}
        />

        <Toggle
          title="Require Store Approval"
          description="Require administrator approval before a new store becomes public."
          checked={settings.requireStoreApproval}
          onChange={(v) => update("requireStoreApproval", v)}
        />

        <Toggle
          title="Allow Guest Browsing"
          description="Allow visitors to explore products and stores without signing in."
          checked={settings.allowGuestBrowsing}
          onChange={(v) => update("allowGuestBrowsing", v)}
        />

        <Toggle
          title="Allow Guest Checkout"
          description="Allow customers to place orders without creating an account."
          checked={settings.allowGuestCheckout}
          onChange={(v) => update("allowGuestCheckout", v)}
        />
      </Section>

      {/* Products and Stores */}
      <Section
        icon={<Store size={20} />}
        iconBg="bg-purple-50"
        iconColor="text-purple-600"
        title="Products & Stores"
        description="Configure seller listings and product moderation."
      >
        <Toggle
          title="Require Product Approval"
          description="Review new products before they appear publicly."
          checked={settings.requireProductApproval}
          onChange={(v) => update("requireProductApproval", v)}
        />

        <Toggle
          title="Show Featured Stores"
          description="Display administrator-selected stores in featured sections."
          checked={settings.showFeaturedStores}
          onChange={(v) => update("showFeaturedStores", v)}
        />

        <Toggle
          title="Show Featured Products"
          description="Display selected products in featured marketplace sections."
          checked={settings.showFeaturedProducts}
          onChange={(v) => update("showFeaturedProducts", v)}
        />

        <div className="grid gap-5 border-t border-gray-100 pt-5 sm:grid-cols-2">
          <Field label="Maximum Products Per Store">
            <input
              type="number"
              min={1}
              max={10000}
              value={settings.maxProductsPerStore}
              onChange={(e) =>
                update("maxProductsPerStore", Number(e.target.value))
              }
              className="platform-input"
            />
          </Field>

          <Field label="Maximum Product Images">
            <select
              value={settings.maxProductImages}
              onChange={(e) =>
                update("maxProductImages", Number(e.target.value))
              }
              className="platform-input"
            >
              {[3, 5, 8, 10, 15, 20].map((v) => (
                <option key={v} value={v}>
                  {v} images
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Section>

      {/* Social Commerce */}
      <Section
        icon={<ShoppingBag size={20} />}
        iconBg="bg-pink-50"
        iconColor="text-pink-600"
        title="Social Commerce"
        description="Configure how buyers and sellers interact on Sellora."
      >
        <Toggle
          title="Buyer-Seller Messaging"
          description="Allow buyers to chat directly with sellers."
          checked={settings.allowBuyerSellerChat}
          onChange={(v) => update("allowBuyerSellerChat", v)}
        />

        <Toggle
          title="Seller Phone Calls"
          description="Allow buyers to contact sellers through phone calls."
          checked={settings.allowSellerCalls}
          onChange={(v) => update("allowSellerCalls", v)}
        />

        <Toggle
          title="Product Questions"
          description="Allow buyers to ask questions about products."
          checked={settings.allowProductQuestions}
          onChange={(v) => update("allowProductQuestions", v)}
        />
      </Section>

      {/* Reviews */}
      <Section
        icon={<Star size={20} />}
        iconBg="bg-yellow-50"
        iconColor="text-yellow-600"
        title="Reviews & Ratings"
        description="Control customer feedback and marketplace trust."
      >
        <Toggle
          title="Enable Product Reviews"
          description="Allow customers to review products."
          checked={settings.allowProductReviews}
          onChange={(v) => update("allowProductReviews", v)}
        />

        <Toggle
          title="Verified Purchase Reviews Only"
          description="Only customers with a completed purchase can submit product reviews."
          checked={settings.verifiedPurchaseReviewsOnly}
          onChange={(v) => update("verifiedPurchaseReviewsOnly", v)}
        />

        <Toggle
          title="Enable Store Reviews"
          description="Allow customers to rate their overall store experience."
          checked={settings.allowStoreReviews}
          onChange={(v) => update("allowStoreReviews", v)}
        />
      </Section>

      {/* Orders and Delivery */}
      <Section
        icon={<Truck size={20} />}
        iconBg="bg-blue-50"
        iconColor="text-blue-600"
        title="Orders & Delivery"
        description="Control marketplace order and delivery functionality."
      >
        <Toggle
          title="Enable Orders"
          description="Allow buyers to place orders through Sellora."
          checked={settings.enableOrders}
          onChange={(v) => update("enableOrders", v)}
        />

        <Toggle
          title="Enable Delivery"
          description="Allow delivery options to be selected during checkout."
          checked={settings.enableDelivery}
          onChange={(v) => update("enableDelivery", v)}
        />
      </Section>

      {/* Commission and Payout */}
      <Section
        icon={<CreditCard size={20} />}
        iconBg="bg-green-50"
        iconColor="text-green-600"
        title="Commission & Seller Payouts"
        description="Configure platform commission and seller withdrawal policies."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Default Platform Commission (%)">
            <div className="relative">
              <input
                type="number"
                min={0}
                max={100}
                step={0.1}
                value={settings.defaultCommission}
                onChange={(e) =>
                  update("defaultCommission", Number(e.target.value))
                }
                className="platform-input pr-10"
              />
              <Percent
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </Field>

          <Field label="Minimum Seller Payout (₦)">
            <input
              type="number"
              min={0}
              value={settings.minimumPayout}
              onChange={(e) =>
                update("minimumPayout", Number(e.target.value))
              }
              className="platform-input"
            />
          </Field>

          <Field label="Payout Schedule">
            <select
              value={settings.payoutSchedule}
              onChange={(e) => update("payoutSchedule", e.target.value)}
              className="platform-input"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Every Two Weeks</option>
              <option value="monthly">Monthly</option>
              <option value="manual">Manual</option>
            </select>
          </Field>
        </div>

        <Toggle
          title="Enable Seller Payouts"
          description="Allow eligible sellers to request withdrawal of their available balance."
          checked={settings.enableSellerPayouts}
          onChange={(v) => update("enableSellerPayouts", v)}
        />

        <Toggle
          title="Require Payout Approval"
          description="Require an authorized finance administrator to approve payouts."
          checked={settings.payoutApprovalRequired}
          onChange={(v) => update("payoutApprovalRequired", v)}
        />

        <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          Changing the default commission must not overwrite existing seller
          agreements or recalculate historical transactions.
        </div>
      </Section>

      {/* Confirmation Modal */}
      {confirmMaintenance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h3 className="font-semibold text-gray-900">
                {pendingMaintenance
                  ? "Enable Maintenance Mode?"
                  : "Disable Maintenance Mode?"}
              </h3>

              <button
                onClick={() => setConfirmMaintenance(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <p className="text-sm text-gray-600">
                {pendingMaintenance
                  ? "This should temporarily restrict marketplace access for ordinary visitors and users. Authorized administrators should retain access."
                  : "The marketplace will become available again, subject to your other access settings."}
              </p>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setConfirmMaintenance(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmMaintenanceChange}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold text-white ${
                    pendingMaintenance
                      ? "bg-amber-600 hover:bg-amber-700"
                      : "bg-indigo-600 hover:bg-indigo-700"
                  }`}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .platform-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 14px;
          color: #111827;
          background: white;
          outline: none;
        }

        .platform-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      `}</style>
    </div>
  );
}

function Section({
  icon,
  iconBg,
  iconColor,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center gap-3 border-b border-gray-100 p-5">
        <div className={`rounded-lg p-2.5 ${iconBg} ${iconColor}`}>
          {icon}
        </div>
        <div>
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>

      <div className="space-y-5 p-5">{children}</div>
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
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-indigo-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}
