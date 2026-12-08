
"use client";

import { useState } from "react";
import {
  Mail,
  Server,
  ShieldCheck,
  Send,
  Save,
  RotateCcw,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Info,
  Settings,
  Lock,
  X,
} from "lucide-react";

type EmailSettings = {
  provider: string;
  smtpHost: string;
  smtpPort: string;
  encryption: "none" | "ssl" | "tls";
  smtpUsername: string;
  smtpPassword: string;
  fromName: string;
  fromEmail: string;
  replyTo: string;
  enableEmailVerification: boolean;
  enableWelcomeEmail: boolean;
  enablePasswordReset: boolean;
  enableOrderEmails: boolean;
  enableSellerEmails: boolean;
  enableMarketingEmails: boolean;
};

const initialSettings: EmailSettings = {
  provider: "smtp",
  smtpHost: "smtp.gmail.com",
  smtpPort: "587",
  encryption: "tls",
  smtpUsername: "",
  smtpPassword: "",
  fromName: "Sellora",
  fromEmail: "noreply@sellora.com",
  replyTo: "support@sellora.com",
  enableEmailVerification: true,
  enableWelcomeEmail: true,
  enablePasswordReset: true,
  enableOrderEmails: true,
  enableSellerEmails: true,
  enableMarketingEmails: false,
};

export default function EmailSettingsPage() {
  const [settings, setSettings] = useState<EmailSettings>(initialSettings);
  const [savedSettings, setSavedSettings] = useState<EmailSettings>(initialSettings);
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [testEmail, setTestEmail] = useState("");
  const [testing, setTesting] = useState(false);
  const [notice, setNotice] = useState("");

  const update = <K extends keyof EmailSettings>(
    key: K,
    value: EmailSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings);

  async function handleSave() {
    setSaving(true);
    setNotice("");

    // TODO: Replace with a protected Server Action.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setSavedSettings(settings);
    setSaving(false);
    setNotice("Settings saved locally. Connect the Server Action to persist them.");
  }

  function handleReset() {
    setSettings(savedSettings);
    setNotice("");
  }

  async function handleTestEmail() {
    if (!testEmail.trim()) return;

    setTesting(true);
    setNotice("");

    // TODO: Call a Server Action that sends a real test email.
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setTesting(false);
    setShowTestModal(false);
    setNotice("Demo only: no email was actually sent.");
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <Settings size={15} />
            <span>Settings</span>
            <span>/</span>
            <span className="text-gray-900">Email Settings</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Email Settings
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Configure outgoing email delivery and notification preferences.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            disabled={!isDirty || saving}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={handleSave}
            disabled={!isDirty || saving}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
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

      {/* Delivery Status */}
      <div className="flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 text-amber-600" size={20} />
          <div>
            <h3 className="font-semibold text-amber-900">
              Email delivery is not connected
            </h3>
            <p className="mt-1 text-sm text-amber-800">
              Configure SMTP credentials and connect a backend mail service before
              Sellora can send emails.
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowTestModal(true)}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-amber-300 bg-white px-4 py-2.5 text-sm font-semibold text-amber-900 hover:bg-amber-100"
        >
          <Send size={16} />
          Test Email
        </button>
      </div>

      {/* SMTP Configuration */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <Server size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                SMTP Configuration
              </h2>
              <p className="text-sm text-gray-500">
                Configure the server Sellora uses to send emails.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-2">
          <Field label="Email Provider">
            <select
              value={settings.provider}
              onChange={(e) => update("provider", e.target.value)}
              className="settings-input"
            >
              <option value="smtp">Custom SMTP</option>
              <option value="gmail">Gmail SMTP</option>
              <option value="outlook">Microsoft Outlook</option>
              <option value="sendgrid">SendGrid</option>
              <option value="other">Other Provider</option>
            </select>
          </Field>

          <Field label="SMTP Host">
            <input
              value={settings.smtpHost}
              onChange={(e) => update("smtpHost", e.target.value)}
              placeholder="smtp.example.com"
              className="settings-input"
            />
          </Field>

          <Field label="SMTP Port">
            <input
              value={settings.smtpPort}
              onChange={(e) => update("smtpPort", e.target.value)}
              placeholder="587"
              className="settings-input"
            />
          </Field>

          <Field label="Encryption">
            <select
              value={settings.encryption}
              onChange={(e) =>
                update("encryption", e.target.value as EmailSettings["encryption"])
              }
              className="settings-input"
            >
              <option value="tls">STARTTLS</option>
              <option value="ssl">SSL / TLS</option>
              <option value="none">None</option>
            </select>
          </Field>

          <Field label="SMTP Username">
            <input
              value={settings.smtpUsername}
              onChange={(e) => update("smtpUsername", e.target.value)}
              placeholder="your-email@example.com"
              className="settings-input"
            />
          </Field>

          <Field label="SMTP Password">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={settings.smtpPassword}
                onChange={(e) => update("smtpPassword", e.target.value)}
                placeholder="Enter SMTP password or app password"
                className="settings-input pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </Field>
        </div>

        <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <Lock size={16} className="mt-0.5 shrink-0 text-gray-500" />
            SMTP credentials must be stored securely on the server, never exposed
            to the browser.
          </div>
        </div>
      </section>

      {/* Sender Identity */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-purple-50 p-2.5 text-purple-600">
              <Mail size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">Sender Identity</h2>
              <p className="text-sm text-gray-500">
                Control how Sellora appears in recipients' inboxes.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-2">
          <Field label="Sender Name">
            <input
              value={settings.fromName}
              onChange={(e) => update("fromName", e.target.value)}
              className="settings-input"
              placeholder="Sellora"
            />
          </Field>

          <Field label="Sender Email">
            <input
              type="email"
              value={settings.fromEmail}
              onChange={(e) => update("fromEmail", e.target.value)}
              className="settings-input"
              placeholder="noreply@sellora.com"
            />
          </Field>

          <Field label="Reply-To Email">
            <input
              type="email"
              value={settings.replyTo}
              onChange={(e) => update("replyTo", e.target.value)}
              className="settings-input"
              placeholder="support@sellora.com"
            />
          </Field>
        </div>
      </section>

      {/* Email Notifications */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-green-50 p-2.5 text-green-600">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-gray-900">
                Email Notifications
              </h2>
              <p className="text-sm text-gray-500">
                Choose which platform events can trigger emails.
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100 px-5">
          <Toggle
            title="Email Verification"
            description="Send verification links when users register."
            checked={settings.enableEmailVerification}
            onChange={(v) => update("enableEmailVerification", v)}
          />

          <Toggle
            title="Welcome Emails"
            description="Send a welcome email after successful registration."
            checked={settings.enableWelcomeEmail}
            onChange={(v) => update("enableWelcomeEmail", v)}
          />

          <Toggle
            title="Password Reset Emails"
            description="Allow users to receive password reset links."
            checked={settings.enablePasswordReset}
            onChange={(v) => update("enablePasswordReset", v)}
          />

          <Toggle
            title="Order Emails"
            description="Send order confirmation, payment and order status emails."
            checked={settings.enableOrderEmails}
            onChange={(v) => update("enableOrderEmails", v)}
          />

          <Toggle
            title="Seller Emails"
            description="Notify sellers about new orders, sales and store activities."
            checked={settings.enableSellerEmails}
            onChange={(v) => update("enableSellerEmails", v)}
          />

          <Toggle
            title="Marketing Emails"
            description="Send promotional campaigns and platform announcements."
            checked={settings.enableMarketingEmails}
            onChange={(v) => update("enableMarketingEmails", v)}
          />
        </div>
      </section>

      {/* Test Email Modal */}
      {showTestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h3 className="font-semibold text-gray-900">Send Test Email</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Enter an email address to test delivery.
                </p>
              </div>
              <button
                onClick={() => setShowTestModal(false)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <Field label="Recipient Email">
                <input
                  type="email"
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="settings-input"
                />
              </Field>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowTestModal(false)}
                  className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTestEmail}
                  disabled={!testEmail.trim() || testing}
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  <Send size={15} />
                  {testing ? "Sending..." : "Send Test"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .settings-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 14px;
          color: #111827;
          background: white;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .settings-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }
      `}</style>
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
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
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
    <div className="flex items-center justify-between gap-4 py-4">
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
