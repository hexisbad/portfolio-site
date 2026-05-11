"use client";

import GSAPProvider from "./providers/GSAPProvider";
import Navbar from "./layout/Navbar";
import Footer from "./layout/Footer";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GSAPProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="relative z-0 flex-1">{children}</main>
        <Footer />
      </div>
    </GSAPProvider>
  );
}
