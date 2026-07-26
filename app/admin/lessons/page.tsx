"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Lesson,
  getLessons,
  deleteLesson,
} from "@/app/lib/lessons";

export default function AdminLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLessons();
  }, []);

  async function loadLessons() {
    setLoading(true);

    const data = await getLessons();

    setLessons(data);

    setLoading(false);
  }

  async function handleDelete(id: number) {
    const ok = confirm("هل تريد حذف هذا الدرس؟");

    if (!ok) return;

    const success = await deleteLesson(id);

    if (!success) {
      alert("حدث خطأ أثناء حذف الدرس");
      return;
    }

    alert("✅ تم حذف الدرس");

    loadLessons();
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-2xl text-white">
        جاري تحميل الدروس...
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-black text-[#D4AF37]">
          📚 إدارة الدروس
        </h1>

        <Link
          href="/admin/lessons/new"
          className="rounded-xl bg-[#D4AF37] px-6 py-3 font-bold text-black transition hover:bg-[#c9a432]"
        >
          ➕ إضافة درس
        </Link>
      </div>

      <div className="grid gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="rounded-2xl border border-white/10 bg-[#1a1a2e] p-6"
          >
            <h2 className="mb-3 text-2xl font-black text-[#D4AF37]">
              {lesson.title}
            </h2>

            <p className="text-white/70">
              📖 {lesson.unit || "بدون وحدة"}
            </p>

            <p className="text-white/70">
              🎓 {lesson.grade}
            </p>

            <p className="my-4 text-white/50">
              {lesson.description}
            </p>

            <div className="flex gap-4">
              <Link
                href={`/lesson/${lesson.id}`}
                className="rounded-xl bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                👁 مشاهدة
              </Link>

              <Link
                href={`/edit-lesson/${lesson.id}`}
                className="rounded-xl bg-yellow-500 px-5 py-3 font-bold text-white transition hover:bg-yellow-600"
              >
                ✏️ تعديل
              </Link>

              <button
                onClick={() => handleDelete(lesson.id)}
                className="rounded-xl bg-red-600 px-5 py-3 font-bold text-white transition hover:bg-red-700"
              >
                🗑 حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}