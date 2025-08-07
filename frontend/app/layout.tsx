"use client";

import "./globals.css";
import HeaderDashboard from "@/components/navigation/header-dashboard";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  return (
    <html lang="en">
      <body className="bg-gray-200 px-8">
        {pathname.startsWith("/dashboard") && <HeaderDashboard />}

        {children}
      </body>
    </html>
  );
}
