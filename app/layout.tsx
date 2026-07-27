import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "أكاديمية مستر محمد يوسف",
  description:
    "المنصة الرسمية لأكاديمية مستر محمد يوسف لشرح منهج التاريخ للمرحلة الإعدادية والثانوية (عام وبكالوريا). فيديوهات مبسطة، ملازم PDF، واختبارات تفاعلية لضمان التفوق.",
  keywords: [
    "تاريخ",
    "دراسات اجتماعية",
    "ثالثة ثانوي",
    "بكالوريا",
    "مستر محمد يوسف",
    "أكاديمية",
    "منصة تعليمية",
    "شرح تاريخ",
  ],
  authors: [{ name: "مستر محمد يوسف" }],
  metadataBase: new URL("https://academy-flame-nu-34.vercel.app"),
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: "https://academy-flame-nu-34.vercel.app",
    siteName: "أكاديمية مستر محمد يوسف",
    title: "أكاديمية مستر محمد يوسف | منصة شرح التاريخ",
    description:
      "فيديوهات شرح + ملازم PDF + اختبارات تفاعلية للمرحلة الإعدادية والثانوية (عام وبكالوريا)",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "أكاديمية مستر محمد يوسف",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أكاديمية مستر محمد يوسف | منصة شرح التاريخ",
    description:
      "فيديوهات شرح + ملازم PDF + اختبارات تفاعلية للمرحلة الإعدادية والثانوية",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>{children}</body>
    </html>
  );
}