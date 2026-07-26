"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  House,
  BookOpen,
  GraduationCap,
  FolderOpen,
  ClipboardList,
  MessageCircle,
  Settings,
  LogOut,
  FileText,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("student");

    if (!saved) {
      router.replace("/login");
      return;
    }

    try {
      const user = JSON.parse(saved);

      if (user.role !== "teacher") {
        router.replace("/login");
        return;
      }

      setChecking(false);
    } catch {
      localStorage.removeItem("student");
      router.replace("/login");
    }
  }, [router]);

  function logout() {
    localStorage.removeItem("student");
    router.replace("/login");
  }

  const links = [
    {
      title: "الرئيسية",
      href: "/admin",
      icon: House,
    },
    {
      title: "محتوى الموقع",
      href: "/admin/site-content",
      icon: FileText,
    },
    {
      title: "الوحدات",
      href: "/admin/units",
      icon: FolderOpen,
    },
    {
      title: "الدروس",
      href: "/admin/lessons",
      icon: BookOpen,
    },
    {
      title: "الطلاب",
      href: "/admin/students",
      icon: GraduationCap,
    },
    {
      title: "الاختبارات",
      href: "/admin/quizzes",
      icon: ClipboardList,
    },
    {
      title: "التعليقات",
      href: "/admin/comments",
      icon: MessageCircle,
    },
    {
      title: "الإعدادات",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  if (checking) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#07182F] text-white"
      >
        جارٍ التحقق...
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#07182F] text-white"
    >
      <div className="flex min-h-screen">
        <aside className="sticky top-0 flex h-screen w-72 flex-col border-l border-white/10 bg-[#0B1F3E]">
          <div className="border-b border-white/10 p-8">
            <h1 className="text-3xl font-black text-[#D4AF37]">
              Academy
            </h1>

            <p className="mt-2 text-sm text-white/60">
              لوحة إدارة الأكاديمية
            </p>
          </div>

          <nav className="flex-1 space-y-2 p-5">
            {links.map((link) => {
              const Icon = link.icon;

              const active =
                pathname === link.href ||
                pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                    active
                      ? "bg-[#D4AF37] text-[#07182F]"
                      : "hover:bg-[#D4AF37] hover:text-[#07182F]"
                  }`}
                >
                  <Icon size={20} />

                  <span className="font-bold">
                    {link.title}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-5">
            <button
              onClick={logout}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 py-3 font-bold transition hover:bg-red-500"
            >
              <LogOut size={20} />
              تسجيل الخروج
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}