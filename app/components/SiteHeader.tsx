"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";

export default function SiteHeader() {
  const pathname = usePathname();

  const hideHeader =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login");

  if (hideHeader) {
    return null;
  }

  return <Header />;
}