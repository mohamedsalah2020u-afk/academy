"use client";

import Link from "next/link";

export default function QuickActions() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-black text-[#D4AF37]">
        ⚡ الإجراءات السريعة
      </h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <Link
          href="/admin/units/new"
          className="rounded-2xl bg-[#D4AF37] p-6 text-center font-black text-[#07182F] transition hover:scale-105"
        >
          ➕ إضافة وحدة
        </Link>

        <Link
          href="/add-lesson"
          className="rounded-2xl bg-blue-600 p-6 text-center font-black text-white transition hover:scale-105"
        >
          📚 إضافة درس
        </Link>

        <Link
          href="/add-quiz"
          className="rounded-2xl bg-green-600 p-6 text-center font-black text-white transition hover:scale-105"
        >
          📝 إضافة اختبار
        </Link>

        <Link
          href="/add-student"
          className="rounded-2xl bg-purple-600 p-6 text-center font-black text-white transition hover:scale-105"
        >
          👨‍🎓 إضافة طالب
        </Link>
      </div>
    </div>
  );
}