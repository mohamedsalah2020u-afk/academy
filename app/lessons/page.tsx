"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { supabase } from "@/app/lib/supabase";

type Lesson = {
  id: number;
  title: string;
  description: string;
  grade: string;
  unit: string;
};

export default function LessonsPage() {
  const searchParams = useSearchParams();
  const grade = searchParams.get("grade") || "";

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getLessons() {
      let query = supabase
        .from("lessons")
        .select("*")
        .order("id", { ascending: true });

      // فلترة حسب الصف إذا كان موجودًا في الرابط
      if (grade) {
        query = query.eq("grade", grade);
      }

      const { data, error } = await query;

      if (error) {
        console.log(error);
        setLoading(false);
        return;
      }

      setLessons(data || []);
      setLoading(false);
    }

    getLessons();
  }, [grade]);

  // تجميع الدروس حسب الوحدة
  const groupedLessons = lessons.reduce(
    (groups: Record<string, Lesson[]>, lesson) => {
      const unit = lesson.unit || "دروس أخرى";

      if (!groups[unit]) {
        groups[unit] = [];
      }

      groups[unit].push(lesson);

      return groups;
    },
    {}
  );

  if (loading) {
    return (
      <main
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >
        <h1 className="text-2xl font-bold text-blue-700">
          جاري تحميل المنهج...
        </h1>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 py-12 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-black text-center text-blue-700 mb-12">
          📚 {grade || "جميع الدروس"}
        </h1>

        {lessons.length === 0 ? (
          <div className="text-center text-2xl font-bold text-red-600">
            لا توجد دروس لهذا الصف.
          </div>
        ) : (
          Object.keys(groupedLessons).map((unit) => (
            <section
              key={unit}
              className="mb-14"
            >
              <div
                className="
                bg-blue-700
                text-white
                rounded-3xl
                p-5
                mb-6
                shadow-xl
                "
              >
                <h2 className="text-3xl font-black">
                  📖 {unit}
                </h2>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                {groupedLessons[unit].map((lesson) => (
                  <div
                    key={lesson.id}
                    className="
                    bg-white
                    rounded-3xl
                    shadow-xl
                    p-6
                    hover:scale-105
                    transition
                    "
                  >
                    <div className="text-center text-5xl mb-5">
                      📚
                    </div>

                    <h3 className="text-xl font-black text-gray-800 mb-4">
                      {lesson.title}
                    </h3>

                    <p className="text-blue-700 font-bold mb-2">
                      🎓 {lesson.grade}
                    </p>

                    <p className="text-gray-600 mb-5 line-clamp-3">
                      {lesson.description}
                    </p>

                    <Link
                      href={`/lesson/${lesson.id}`}
                      className="
                      block
                      text-center
                      bg-blue-700
                      text-white
                      py-3
                      rounded-xl
                      font-bold
                      hover:bg-blue-800
                      "
                    >
                      🚀 دخول الدرس
                    </Link>
                  </div>
                ))}

              </div>
            </section>
          ))
        )}

        <div className="text-center mt-10">
          <Link
            href="/"
            className="
            bg-green-600
            text-white
            px-8
            py-3
            rounded-xl
            font-bold
            "
          >
            ⬅ العودة للرئيسية
          </Link>
        </div>

      </div>
    </main>
  );
}