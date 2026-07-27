"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getSettings } from "@/app/lib/settings";

const navItems = [
  { title: "الرئيسية", href: "/" },
  { title: "المناهج", href: "/curriculum-select" },
  { title: "الامتحانات", href: "/quizzes" },
  { title: "عن الأستاذ", href: "/about" },
  { title: "تواصل معنا", href: "/contact" },
];

function isNavItemActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  if (href === "/curriculum-select") {
    return (
      pathname.startsWith("/curriculum-select") ||
      pathname.startsWith("/curriculum") ||
      pathname.startsWith("/lesson") ||
      pathname.startsWith("/lessons")
    );
  }

  if (href === "/quizzes") {
    return pathname.startsWith("/quizzes") || pathname.startsWith("/quiz");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();

  const [logo, setLogo] = useState("/images/teacher.png");
  const [academyName, setAcademyName] = useState("أكاديمية مستر محمد يوسف");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      const settings = await getSettings();

      if (!settings) return;

      if (settings.logo_url && settings.logo_url.trim() !== "") {
        setLogo(settings.logo_url);
      }

      if (settings.academy_name) {
        setAcademyName(settings.academy_name);
      }
    }

    loadSettings();
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-white/10 bg-[#081A38]/90 backdrop-blur-xl"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex min-h-[90px] items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Image
              src={logo}
              alt={academyName}
              width={72}
              height={72}
              className="h-[60px] w-[60px] shrink-0 rounded-full border-2 border-[#D4AF37] bg-white object-cover shadow-lg sm:h-[68px] sm:w-[68px]"
            />

            <div className="flex flex-col">
              <h1 className="whitespace-nowrap text-base font-black text-white sm:text-lg lg:text-xl">
                {academyName}
              </h1>

              <div className="mt-1 flex items-center gap-2 whitespace-nowrap text-[11px] leading-5 text-white/70 sm:text-xs">
                <span className="font-bold text-[#D4AF37]">
                  التاريخ والدراسات الاجتماعية
                </span>

                <span className="text-white/40">•</span>

                <span>مدرس بمدرسة لوكس سكول الخاصة</span>
              </div>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <nav className="hidden items-center gap-2 xl:flex">
              {navItems.map((item) => {
                const active = isNavItemActive(pathname, item.href);

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`whitespace-nowrap rounded-full border px-4 py-2 text-[14px] font-bold transition-all duration-300 ${
                      active
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#081A38] shadow-[0_0_15px_rgba(212,175,55,.35)]"
                        : "border-white/15 bg-white/5 text-white/85 hover:border-[#D4AF37]/60 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>

            <div className="relative hidden md:block">
              <input
                placeholder="ابحث عن درس..."
                className="h-11 w-44 rounded-full border border-white/10 bg-white/95 px-5 pr-10 text-sm outline-none transition-all duration-300 focus:w-56 focus:border-[#D4AF37]"
              />

              <svg
                className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </div>

            <Link
              href="/login"
              className="hidden rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-black text-[#081A38] transition-all duration-300 hover:bg-[#E9C96D] hover:shadow-[0_0_20px_rgba(212,175,55,.35)] sm:inline-flex"
            >
              دخول
            </Link>

            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/15 xl:hidden"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 xl:hidden ${
            mobileMenuOpen ? "max-h-[500px] pb-4" : "max-h-0"
          }`}
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg backdrop-blur-xl">
            <div className="relative mb-4">
              <input
                placeholder="ابحث عن درس..."
                className="h-11 w-full rounded-full border border-white/10 bg-white/95 px-5 pr-10 text-sm outline-none focus:border-[#D4AF37]"
              />

              <svg
                className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </div>

            <nav className="flex flex-col gap-2">
              {navItems.map((item) => {
                const active = isNavItemActive(pathname, item.href);

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className={`rounded-2xl px-4 py-3 text-sm font-bold transition ${
                      active
                        ? "bg-[#D4AF37] text-[#081A38]"
                        : "bg-white/5 text-white hover:bg-white/10"
                    }`}
                  >
                    {item.title}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4">
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-[#D4AF37] px-6 py-3 text-sm font-black text-[#081A38] transition hover:bg-[#E9C96D]"
              >
                دخول
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}