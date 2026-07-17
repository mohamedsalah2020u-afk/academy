"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();

  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    const savedStudent = localStorage.getItem("student");

    if (savedStudent) {
      setStudent(JSON.parse(savedStudent));
    }
  }, []);

  function logout() {
    localStorage.removeItem("student");
    router.push("/login");
  }

  if (!student) {
    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h1 className="text-2xl font-bold mb-4">
            لا يوجد تسجيل دخول
          </h1>

          <p className="mb-4">
            من فضلك سجل دخولك كطالب أولاً
          </p>

          <Link
            href="/login"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            تسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-6"
    >
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            🎓 لوحة الطالب
          </h1>

          <button
            onClick={logout}
            className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
          >
            🚪 تسجيل الخروج
          </button>

        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-6">

          <h2 className="text-2xl font-bold mb-4">
            بيانات الطالب
          </h2>

          <p className="text-lg mb-2">
            👨‍🎓 الاسم: {student.name}
          </p>

          <p className="text-lg mb-2">
            📱 الهاتف: {student.phone}
          </p>

          <p className="text-lg">
            🎒 الصف: {student.grade}
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <Link href="/lessons">
            <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition cursor-pointer">
              <h3 className="text-xl font-bold mb-2">
                📚 الدروس
              </h3>

              <p>
                مشاهدة جميع الدروس
              </p>
            </div>
          </Link>

          <Link href="/quizzes">
            <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition cursor-pointer">
              <h3 className="text-xl font-bold mb-2">
                📝 الاختبارات
              </h3>

              <p>
                حل اختبارات الدروس
              </p>
            </div>
          </Link>

          <Link href="/student-results">
            <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition cursor-pointer">
              <h3 className="text-xl font-bold mb-2">
                📊 نتائجي
              </h3>

              <p>
                متابعة درجاتي واختباراتي
              </p>
            </div>
          </Link>

        </div>

      </div>
    </main>
  );
}