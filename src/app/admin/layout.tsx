
import type { Metadata } from "next";
import AdminShell from "@/components/dashboard/AdminShell";

export const metadata: Metadata = {
  title: "Sellora Admin",
  description: "Sellora Marketplace Administration",
};

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps) {
  return <AdminShell>{children}</AdminShell>;
}
