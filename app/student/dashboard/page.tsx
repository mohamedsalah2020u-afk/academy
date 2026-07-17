"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();

  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("student");

    if (data) {
      setStudent(JSON.parse(data));
    } else {
      router.replace("/login");
    }
  }, [router]);

  function logout() {
    localStorage.removeItem("student");
    router.push("/login");
  }

  if (!student) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-xl font-bold">
          جاري تحميل بيانات الطالب...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-6">

          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
          >
            🚪 تسجيل الخروج
          </button>

          <h1 className="text-3xl font-bold">
            🎓 أهلاً {student.name}
          </h1>

        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-right">

          <p className="text-lg mb-2">
            الصف الدراسي: {student.grade || "غير محدد"}
          </p>

          <p>
            رقم الهاتف: {student.phone || "غير مسجل"}
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl shadow p-6 text-center">

            <h2 className="text-xl font-bold mb-4">
              📚 الدروس
            </h2>

            <Link
              href="/lessons"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg inline-block"
            >
              دخول الدروس
            </Link>

          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">

            <h2 className="text-xl font-bold mb-4">
              📝 الاختبارات
            </h2>

            <button className="bg-green-600 text-white px-5 py-2 rounded-lg">
              قريباً
            </button>

          </div>

          <div className="bg-white rounded-2xl shadow p-6 text-center">

            <h2 className="text-xl font-bold mb-4">
              ⭐ النتائج
            </h2>

            <button className="bg-yellow-500 text-white px-5 py-2 rounded-lg">
              قريباً
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}