"use client";

import { Suspense, useEffect, useState } from "react";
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

function LessonsContent() {
  const searchParams = useSearchParams();
  const grade = searchParams.get("grade") || "";

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  const [completedCount, setCompletedCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);

  useEffect(() => {
    async function getLessons() {
      setLoading(true);

      let query = supabase
        .from("lessons")
        .select("*")
        .order("id", { ascending: true });

      if (grade) {
        query = query.eq("grade", grade);
      }

      const { data, error } = await query;

      if (error) {
        console.log(error);
        setLoading(false);
        return;
      }

      const lessonsData = data || [];
      setLessons(lessonsData);

      // بيانات الطالب
      const student = localStorage.getItem("student");

      if (student) {
        const studentData = JSON.parse(student);

        const { data: progressData } = await supabase
          .from("student_progress")
          .select("lesson_id")
          .eq("student_id", studentData.id);

        const completed = progressData?.length || 0;

        setCompletedCount(completed);

        setCompletedLessons(
          progressData?.map((item: any) => item.lesson_id) || []
        );

        if (lessonsData.length > 0) {
          setProgress(
            Math.round((completed / lessonsData.length) * 100)
          );
        }
      }

      setLoading(false);
    }

    getLessons();
  }, [grade]);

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

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 py-10 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-black mb-8 text-blue-700">
          📚 الدروس
        </h1>

        {/* كارت التقدم */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-10">

          <h2 className="text-2xl font-black text-green-700 mb-4">
            🎯 تقدمك في المنهج
          </h2>

          <p className="text-lg font-bold mb-4">
            أكملت {completedCount} من {lessons.length} درس
          </p>

          <div className="w-full h-5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 transition-all duration-700"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          <p className="mt-3 text-xl font-black text-green-700">
            {progress}%
          </p>

        </div>

        {loading ? (
          <p className="text-xl font-bold">
            جاري تحميل الدروس...
          </p>
        ) : lessons.length === 0 ? (
          <p className="text-xl font-bold">
            لا توجد دروس حاليًا
          </p>
        ) : (
          Object.entries(groupedLessons).map(([unit, unitLessons]) => (
            <div
              key={unit}
              className="mb-10"
            >
              <h2 className="text-2xl font-black mb-5">
                📖 {unit}
              </h2>

              <div className="grid md:grid-cols-3 gap-6">

                {unitLessons.map((lesson) => (
                  <Link
                    key={lesson.id}
                    href={`/lesson/${lesson.id}`}
                    className="bg-white rounded-3xl shadow-lg p-6 hover:scale-105 transition border-2 border-transparent hover:border-blue-500"
                  >

                    <h3 className="text-xl font-bold text-blue-700 mb-3">
                      {lesson.title}
                    </h3>

                    <p className="text-gray-600 mb-4">
                      {lesson.description}
                    </p>

                    {completedLessons.includes(lesson.id) ? (
                      <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold">
                        ✅ تم إنهاء الدرس
                      </div>
                    ) : (
                      <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold">
                        🔵 لم يبدأ
                      </div>
                    )}

                  </Link>
                ))}

              </div>

            </div>
          ))
        )}

      </div>
    </main>
  );
}

export default function LessonsPage() {
  return (
    <Suspense fallback={<div>تحميل...</div>}>
      <LessonsContent />
    </Suspense>
  );
}