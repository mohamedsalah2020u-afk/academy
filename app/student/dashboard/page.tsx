"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

type Reply = {
  id: number;
  lesson_id: number;
  comment: string;
  teacher_reply: string;
};

export default function StudentDashboard() {
  const [student, setStudent] = useState<any>(null);
  const [lessonsCount, setLessonsCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [resultsCount, setResultsCount] = useState(0);
  const [unitsCount, setUnitsCount] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      const savedStudent = localStorage.getItem("student");

      if (!savedStudent) {
        setLoading(false);
        return;
      }

      const studentData = JSON.parse(savedStudent);
      setStudent(studentData);

      // الدروس
      const { data: lessons } = await supabase
        .from("lessons")
        .select("*");

      const lessonsTotal = lessons?.length || 0;
      setLessonsCount(lessonsTotal);

      // الدروس المكتملة فقط
      const { data: progress } = await supabase
        .from("student_progress")
        .select("*")
        .eq("student_id", studentData.id)
        .eq("completed", true);

      const completed = progress?.length || 0;
      setCompletedCount(completed);

      const percent = lessonsTotal
        ? Math.round((completed / lessonsTotal) * 100)
        : 0;
      setProgressPercent(percent);

      // النتائج
      const { data: results } = await supabase
        .from("results")
        .select("*")
        .eq("student_id", studentData.id);

      setResultsCount(results?.length || 0);

      // الوحدات
      const { data: units } = await supabase.from("units").select("*");
      setUnitsCount(units?.length || 0);

      // ردود المستر على أسئلة الطالب
      const { data: repliesData } = await supabase
        .from("lesson_comments")
        .select("*")
        .eq("student_id", studentData.id)
        .not("teacher_reply", "is", null)
        .order("id", { ascending: false });

      setReplies(repliesData || []);

      setLoading(false);
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">جاري تحميل لوحة الطالب...</h1>
      </main>
    );
  }

  if (!student) {
    return (
      <main
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >
        <div className="bg-white p-8 rounded-2xl shadow text-center">
          <h1 className="text-2xl font-bold mb-5">لا يوجد تسجيل دخول</h1>
          <Link
            href="/login"
            className="bg-blue-700 text-white px-6 py-3 rounded-xl"
          >
            تسجيل الدخول
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-blue-700 text-white rounded-3xl p-8 mb-8 text-center">
          <h1 className="text-4xl font-black">👨‍🎓 أهلاً {student.name}</h1>
          <p className="mt-3 text-lg">أكاديمية مستر محمد يوسف</p>
        </div>

        {/* إشعارات ردود المستر */}
        {replies.length > 0 && (
          <div className="bg-green-50 border-2 border-green-300 rounded-3xl p-6 mb-8">
            <h2 className="text-2xl font-black text-green-700 mb-4 flex items-center gap-2">
              🔔 لديك {replies.length} رد جديد من مستر محمد
            </h2>

            <div className="space-y-3">
              {replies.slice(0, 3).map((reply) => (
                <Link
                  key={reply.id}
                  href={`/lesson/${reply.lesson_id}`}
                  className="block bg-white rounded-2xl p-4 border border-green-200 hover:border-green-500 transition"
                >
                  <p className="text-sm text-gray-500 mb-1">سؤالك:</p>
                  <p className="text-gray-700 mb-2 line-clamp-1">
                    {reply.comment}
                  </p>
                  <p className="text-sm text-gray-500 mb-1">رد المستر:</p>
                  <p className="text-green-700 font-bold line-clamp-1">
                    {reply.teacher_reply}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl shadow p-6 text-center">
            <h2 className="text-4xl font-black text-blue-700">
              {lessonsCount}
            </h2>
            <p>📚 عدد الدروس</p>
          </div>

          <div className="bg-white rounded-3xl shadow p-6 text-center">
            <h2 className="text-4xl font-black text-green-700">
              {completedCount}
            </h2>
            <p>✅ الدروس المكتملة</p>
          </div>

          <div className="bg-white rounded-3xl shadow p-6 text-center">
            <h2 className="text-4xl font-black text-purple-700">
              {resultsCount}
            </h2>
            <p>📝 الاختبارات</p>
          </div>

          <div className="bg-white rounded-3xl shadow p-6 text-center">
            <h2 className="text-4xl font-black text-orange-600">
              {unitsCount}
            </h2>
            <p>🌍 الوحدات</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow p-6 mt-8">
          <div className="flex justify-between mb-3">
            <h2 className="text-xl font-bold">🚀 نسبة إنجازك</h2>
            <span className="font-black text-blue-700">
              {progressPercent}%
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-5">
            <div
              className="bg-blue-700 h-5 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-10">
          <Link
            href="/lessons"
            className="bg-blue-700 text-white p-6 rounded-3xl text-center text-xl font-bold"
          >
            📚 الدروس
          </Link>

          <Link
            href="/student/results"
            className="bg-green-700 text-white p-6 rounded-3xl text-center text-xl font-bold"
          >
            📝 النتائج
          </Link>

          <Link
            href="/student-profile"
            className="bg-purple-700 text-white p-6 rounded-3xl text-center text-xl font-bold"
          >
            👤 الملف الشخصي
          </Link>
        </div>
      </div>
    </main>
  );
}