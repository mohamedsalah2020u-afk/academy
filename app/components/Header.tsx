"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getSettings } from "@/app/lib/settings";

const navItems = [
  { title: "الرئيسية", href: "/", active: true },
  { title: "المناهج", href: "/curriculum", active: false },
  { title: "الامتحانات", href: "/quizzes", active: false },
  { title: "عن الأستاذ", href: "/about", active: false },
  { title: "تواصل معنا", href: "/contact", active: false },
];

export default function Header() {
  const [logo, setLogo] = useState("/images/teacher.png");
  const [academyName, setAcademyName] = useState(
    "أكاديمية مستر محمد يوسف"
  );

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

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-white/10 bg-[#081A38]/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[90px] max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-4">

          <Image
            src={logo}
            alt={academyName}
            width={72}
            height={72}
            className="rounded-full border-2 border-[#D4AF37] bg-white object-cover shadow-lg"
          />

          <div>

            <h1 className="text-xl font-black text-white">
              {academyName}
            </h1>

            <div className="mt-1 flex items-center gap-2 text-xs text-white/70">

              <span className="text-[#D4AF37]">
                التاريخ والدراسات الاجتماعية
              </span>

              <span>•</span>

              <span>مدرسة لوكس سكول الخاصة</span>

            </div>

          </div>

        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative py-2 text-[15px] font-bold text-white/90 transition hover:text-white"
            >
              {item.title}

              <span
                className={`absolute -bottom-[20px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#D4AF37] transition-all duration-300 ${
                  item.active
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">

          <div className="relative hidden md:block">

            <input
              placeholder="ابحث عن درس..."
              className="
                h-11
                w-56
                rounded-full
                border
                border-white/10
                bg-white/95
                px-5
                pr-10
                text-sm
                outline-none
                transition-all
                duration-300
                focus:w-72
                focus:border-[#D4AF37]
              "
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
            className="
              rounded-full
              bg-[#D4AF37]
              px-7
              py-3
              text-sm
              font-black
              text-[#081A38]
              transition-all
              duration-300
              hover:bg-[#E9C96D]
              hover:shadow-[0_0_20px_rgba(212,175,55,.35)]
            "
          >
            دخول
          </Link>

        </div>

      </div>
    </header>
  );
}