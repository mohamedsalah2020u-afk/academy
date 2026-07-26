"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

type Lesson = {
  id: number;
  title: string;
  description: string;
  grade: string;
  unit: string;
};

export default function AdminLessonsPage() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  async function getLessons() {
    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .order("id", { ascending: true });

    if (error) {
      console.log(error);
      alert(error.message);
      setLoading(false);
      return;
    }

    setLessons(data || []);
    setLoading(false);
  }

  useEffect(() => {
    getLessons();
  }, []);

  async function deleteLesson(id: number) {
    const ok = confirm("هل تريد حذف هذا الدرس؟");
    if (!ok) return;

    const { error } = await supabase
      .from("lessons")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("✅ تم حذف الدرس");
    getLessons();
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-white">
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
          className="bg-[#D4AF37] hover:bg-[#c9a432] text-black px-6 py-3 rounded-xl font-bold transition"
        >
          ➕ إضافة درس
        </Link>
      </div>

      <div className="grid gap-6">
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6"
          >
            <h2 className="text-2xl font-black text-[#D4AF37] mb-3">
              {lesson.title}
            </h2>

            <p className="text-white/70">
              📖 {lesson.unit || "بدون وحدة"}
            </p>

            <p className="text-white/70">
              🎓 {lesson.grade}
            </p>

            <p className="text-white/50 my-4">
              {lesson.description}
            </p>

            <div className="flex gap-4">
              <Link
                href={`/lesson/${lesson.id}`}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold transition"
              >
                👁 مشاهدة
              </Link>

              <Link
                href={`/admin/lessons/edit/${lesson.id}`}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-xl font-bold transition"
              >
                ✏️ تعديل
              </Link>

              <button
                onClick={() => deleteLesson(lesson.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-bold transition"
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