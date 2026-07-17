"use client";

import Link from "next/link";

export default function TeacherDashboard() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        <div className="bg-blue-700 text-white rounded-3xl p-8 mb-8 text-right">

          <h1 className="text-4xl font-bold">
            👨‍🏫 لوحة تحكم مستر محمد يوسف
          </h1>

          <p className="mt-3 text-lg">
            مرحبًا بك في لوحة إدارة الأكاديمية
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <Link
            href="/teacher/lessons"
            className="bg-white rounded-3xl shadow p-6 text-center hover:shadow-xl transition"
          >
            <div className="text-5xl mb-4">📚</div>

            <h2 className="text-xl font-bold">
              إدارة الدروس
            </h2>

            <p className="text-gray-500 mt-2">
              إضافة وتعديل وحذف الدروس
            </p>
          </Link>

          <Link
            href="/teacher/quizzes"
            className="bg-white rounded-3xl shadow p-6 text-center hover:shadow-xl transition"
          >
            <div className="text-5xl mb-4">📝</div>

            <h2 className="text-xl font-bold">
              إدارة الاختبارات
            </h2>

            <p className="text-gray-500 mt-2">
              إضافة وتعديل الأسئلة
            </p>
          </Link>

          <Link
            href="/students"
            className="bg-white rounded-3xl shadow p-6 text-center hover:shadow-xl transition"
          >
            <div className="text-5xl mb-4">👨‍🎓</div>

            <h2 className="text-xl font-bold">
              إدارة الطلاب
            </h2>

            <p className="text-gray-500 mt-2">
              عرض جميع الطلاب
            </p>
          </Link>

          <Link
            href="/teacher/results"
            className="bg-white rounded-3xl shadow p-6 text-center hover:shadow-xl transition"
          >
            <div className="text-5xl mb-4">📊</div>

            <h2 className="text-xl font-bold">
              نتائج الطلاب
            </h2>

            <p className="text-gray-500 mt-2">
              متابعة نتائج الاختبارات
            </p>
          </Link>

        </div>

      </div>

    </main>
  );
}