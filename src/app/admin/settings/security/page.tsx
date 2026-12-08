
"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Smartphone,
  Monitor,
  Clock,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Info,
  Settings,
  X,
  ShieldAlert,
} from "lucide-react";

type SecuritySettings = {
  requireEmailVerification: boolean;
  requireTwoFactor: boolean;
  allowAdminTwoFactorBypass: boolean;
  enforceStrongPasswords: boolean;
  minPasswordLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSymbols: boolean;
  maxLoginAttempts: number;
  lockoutDuration: number;
  sessionTimeout: number;
  rememberMe: boolean;
  notifyNewLogin: boolean;
  notifyPasswordChange: boolean;
  notifySuspiciousLogin: boolean;
  allowMultipleSessions: boolean;
};

const initialSettings: SecuritySettings = {
  requireEmailVerification: true,
  requireTwoFactor: false,
  allowAdminTwoFactorBypass: false,
  enforceStrongPasswords: true,
  minPasswordLength: 10,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSymbols: true,
  maxLoginAttempts: 5,
  lockoutDuration: 15,
  sessionTimeout: 60,
  rememberMe: true,
  notifyNewLogin: true,
  notifyPasswordChange: true,
  notifySuspiciousLogin: true,
  allowMultipleSessions: true,
};

export default function SecuritySettingsPage() {
  const [settings, setSettings] =
    useState<SecuritySettings>(initialSettings);

  const [savedSettings, setSavedSettings] =
    useState<SecuritySettings>(initialSettings);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [showResetModal, setShowResetModal] = useState(false);

  const isDirty =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  function update<K extends keyof SecuritySettings>(
    key: K,
    value: SecuritySettings[K]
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
      "Demo settings saved locally. Connect a Server Action to persist and enforce these policies."
    );
  }

  function handleReset() {
    setSettings(savedSettings);
    setNotice("");
  }

  function confirmReset() {
    setSettings(initialSettings);
    setSavedSettings(initialSettings);
    setShowResetModal(false);
    setNotice("Settings restored to their default demo values.");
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
            <span className="text-gray-900">Security Settings</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Security Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage authentication, password policies, sessions and security alerts.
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

      {/* Security Notice */}
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600" />
        <div>
          <h3 className="font-semibold text-amber-900">
            Security policies are not enforced yet
          </h3>
          <p className="mt-1 text-sm text-amber-800">
            These controls currently update frontend state only. Backend
            authentication and authorization must enforce every security policy.
          </p>
        </div>
      </div>

      {/* Authentication */}
      <Section
        icon={<ShieldCheck size={20} />}
        iconColor="text-indigo-600"
        iconBg="bg-indigo-50"
        title="Authentication"
        description="Control how users authenticate with Sellora."
      >
        <Toggle
          title="Require Email Verification"
          description="Require users to verify their email address before accessing protected features."
          checked={settings.requireEmailVerification}
          onChange={(v) => update("requireEmailVerification", v)}
        />

        <Toggle
          title="Require Two-Factor Authentication"
          description="Require an additional authentication factor during login."
          checked={settings.requireTwoFactor}
          onChange={(v) => update("requireTwoFactor", v)}
        />

        <Toggle
          title="Allow Admin 2FA Bypass"
          description="Allow administrators to bypass two-factor authentication."
          checked={settings.allowAdminTwoFactorBypass}
          onChange={(v) => update("allowAdminTwoFactorBypass", v)}
          warning
        />
      </Section>

      {/* Password Policy */}
      <Section
        icon={<KeyRound size={20} />}
        iconColor="text-purple-600"
        iconBg="bg-purple-50"
        title="Password Policy"
        description="Set minimum password requirements for user accounts."
      >
        <Toggle
          title="Enforce Strong Passwords"
          description="Require passwords to meet the configured complexity rules."
          checked={settings.enforceStrongPasswords}
          onChange={(v) => update("enforceStrongPasswords", v)}
        />

        <div className="grid gap-5 border-t border-gray-100 pt-5 sm:grid-cols-2">
          <Field label="Minimum Password Length">
            <select
              value={settings.minPasswordLength}
              onChange={(e) =>
                update("minPasswordLength", Number(e.target.value))
              }
              className="security-input"
              disabled={!settings.enforceStrongPasswords}
            >
              {[8, 10, 12, 14, 16].map((length) => (
                <option key={length} value={length}>
                  {length} characters
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <CheckRule
            title="Uppercase Letters"
            checked={settings.requireUppercase}
            disabled={!settings.enforceStrongPasswords}
            onChange={(v) => update("requireUppercase", v)}
          />

          <CheckRule
            title="Lowercase Letters"
            checked={settings.requireLowercase}
            disabled={!settings.enforceStrongPasswords}
            onChange={(v) => update("requireLowercase", v)}
          />

          <CheckRule
            title="Numbers"
            checked={settings.requireNumbers}
            disabled={!settings.enforceStrongPasswords}
            onChange={(v) => update("requireNumbers", v)}
          />

          <CheckRule
            title="Special Characters"
            checked={settings.requireSymbols}
            disabled={!settings.enforceStrongPasswords}
            onChange={(v) => update("requireSymbols", v)}
          />
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
          <Info size={15} className="mt-0.5 shrink-0" />
          Avoid arbitrary frequent password changes. Support long passwords,
          breached-password checks and secure password reset flows.
        </div>
      </Section>

      {/* Login Protection */}
      <Section
        icon={<Lock size={20} />}
        iconColor="text-red-600"
        iconBg="bg-red-50"
        title="Login Protection"
        description="Protect accounts against repeated failed login attempts."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Maximum Failed Login Attempts">
            <select
              value={settings.maxLoginAttempts}
              onChange={(e) =>
                update("maxLoginAttempts", Number(e.target.value))
              }
              className="security-input"
            >
              {[3, 5, 7, 10].map((value) => (
                <option key={value} value={value}>
                  {value} attempts
                </option>
              ))}
            </select>
          </Field>

          <Field label="Account Lockout Duration">
            <select
              value={settings.lockoutDuration}
              onChange={(e) =>
                update("lockoutDuration", Number(e.target.value))
              }
              className="security-input"
            >
              {[5, 10, 15, 30, 60].map((value) => (
                <option key={value} value={value}>
                  {value} minutes
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700">
          <ShieldAlert size={15} className="mt-0.5 shrink-0" />
          Rate-limit login attempts by account and IP. Avoid permanent account
          lockouts that attackers could abuse to deny service to legitimate users.
        </div>
      </Section>

      {/* Session Management */}
      <Section
        icon={<Monitor size={20} />}
        iconColor="text-blue-600"
        iconBg="bg-blue-50"
        title="Session Management"
        description="Configure login sessions and device access."
      >
        <Field label="Session Timeout">
          <select
            value={settings.sessionTimeout}
            onChange={(e) =>
              update("sessionTimeout", Number(e.target.value))
            }
            className="security-input max-w-sm"
          >
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={120}>2 hours</option>
            <option value={240}>4 hours</option>
            <option value={480}>8 hours</option>
          </select>
        </Field>

        <Toggle
          title="Remember Me"
          description="Allow users to remain signed in on trusted devices."
          checked={settings.rememberMe}
          onChange={(v) => update("rememberMe", v)}
        />

        <Toggle
          title="Allow Multiple Sessions"
          description="Allow users to remain logged in on multiple devices."
          checked={settings.allowMultipleSessions}
          onChange={(v) => update("allowMultipleSessions", v)}
        />

        <div className="mt-3 flex items-start gap-2 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
          <Clock size={15} className="mt-0.5 shrink-0" />
          Session expiry must be enforced server-side. A client-side timer alone
          does not secure a session.
        </div>
      </Section>

      {/* Security Notifications */}
      <Section
        icon={<Smartphone size={20} />}
        iconColor="text-green-600"
        iconBg="bg-green-50"
        title="Security Notifications"
        description="Notify users when important security events occur."
      >
        <Toggle
          title="New Login Alerts"
          description="Notify users when their account is accessed from a new device."
          checked={settings.notifyNewLogin}
          onChange={(v) => update("notifyNewLogin", v)}
        />

        <Toggle
          title="Password Change Alerts"
          description="Notify users after their password has been changed."
          checked={settings.notifyPasswordChange}
          onChange={(v) => update("notifyPasswordChange", v)}
        />

        <Toggle
          title="Suspicious Login Alerts"
          description="Notify users about suspicious or unusual login activity."
          checked={settings.notifySuspiciousLogin}
          onChange={(v) => update("notifySuspiciousLogin", v)}
        />
      </Section>

      {/* Reset Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <h3 className="font-semibold text-gray-900">
                Restore Default Settings
              </h3>
              <button
                onClick={() => setShowResetModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <p className="text-sm text-gray-600">
                Restore all security settings to their initial demo values?
              </p>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowResetModal(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmReset}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Restore Defaults
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .security-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 14px;
          color: #111827;
          background: white;
          outline: none;
        }

        .security-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .security-input:disabled {
          cursor: not-allowed;
          background: #f9fafb;
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
}

function Section({
  icon,
  iconColor,
  iconBg,
  title,
  description,
  children,
}: {
  icon: React.ReactNode;
  iconColor: string;
  iconBg: string;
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
  warning = false,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
          {warning && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
              Not recommended
            </span>
          )}
        </div>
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

function CheckRule({
  title,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  checked: boolean;
  disabled: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className={`flex items-center gap-3 rounded-lg border border-gray-200 p-3 ${
      disabled ? "opacity-50" : "cursor-pointer hover:bg-gray-50"
    }`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded accent-indigo-600"
      />
      <span className="text-sm font-medium text-gray-700">{title}</span>
    </label>
  );
}
