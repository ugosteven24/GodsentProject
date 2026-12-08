
"use client";

import { useState } from "react";
import Header from "@/components/client/Header";
import LeftSidebar from "@/components/client/LeftSidebar";
import Footer from "@/components/client/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <div className="min-h-screen bg-[#f8f9fc] text-gray-900">

      {/* GLOBAL HEADER */}
      <Header onMenuClick={() => setMobileMenu(!mobileMenu)} />

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-6 px-2 py-2 md:px-6 lg:grid-cols-[230px_minmax(0,1fr)]">

        {/* GLOBAL LEFT SIDEBAR */}
        <LeftSidebar
          mobileMenu={mobileMenu}
          onClose={() => setMobileMenu(false)}
        />

        {/* PAGE CONTENT */}
        <div className="min-w-0">
          <main className="min-h-[calc(100vh-180px)]">
            {children}
          </main>

          {/* GLOBAL FOOTER */}
          <Footer />
        </div>

      </div>
    </div>
  );
}
