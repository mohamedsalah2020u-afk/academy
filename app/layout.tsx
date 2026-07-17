import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import Header from "./components/Header";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "أكاديمية مستر محمد يوسف",
  description: "منصة التاريخ والدراسات الاجتماعية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}