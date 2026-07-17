"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function StudentProfile() {
  const [student, setStudent] = useState<any>(null);

  useEffect(() => {
    const savedStudent = localStorage.getItem("student");

    if (savedStudent) {
      setStudent(JSON.parse(savedStudent));
    }
  }, []);

  if (!student) {
    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">

          <h1 className="text-2xl font-bold mb-4">
            لا يوجد تسجيل دخول
          </h1>

          <p className="text-gray-600 mb-6">
            قم بتسجيل الدخول أولاً.
          </p>

          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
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
      className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-100 p-6"
    >
      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          <div className="bg-blue-700 text-white p-8 text-center">

            <div className="w-28 h-28 rounded-full bg-white text-blue-700 flex items-center justify-center text-5xl mx-auto mb-4">
              👨‍🎓
            </div>

            <h1 className="text-3xl font-bold">
              {student.name}
            </h1>

            <p className="mt-2 opacity-90">
              مرحبًا بك في أكاديمية مستر محمد يوسف
            </p>

          </div>

          <div className="p-8">

            <h2 className="text-2xl font-bold mb-6">
              البيانات الشخصية
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold mb-2">
                  👨‍🎓 الاسم
                </h3>

                <p className="text-lg">
                  {student.name}
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold mb-2">
                  📱 رقم الهاتف
                </h3>

                <p className="text-lg">
                  {student.phone}
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold mb-2">
                  🎒 الصف الدراسي
                </h3>

                <p className="text-lg">
                  {student.grade}
                </p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold mb-2">
                  🔑 كلمة المرور
                </h3>

                <p className="text-lg">
                  ********
                </p>
              </div>

            </div>

            <hr className="my-8" />

            <h2 className="text-2xl font-bold mb-6">
              إحصائيات الطالب
            </h2>

            <div className="grid md:grid-cols-4 gap-5">

              <div className="bg-blue-600 text-white rounded-2xl p-6 text-center">
                <div className="text-4xl mb-2">📚</div>
                <div className="text-3xl font-bold">0</div>
                <div>عدد الدروس</div>
              </div>

              <div className="bg-green-600 text-white rounded-2xl p-6 text-center">
                <div className="text-4xl mb-2">📝</div>
                <div className="text-3xl font-bold">0</div>
                <div>الاختبارات</div>
              </div>

              <div className="bg-yellow-500 text-white rounded-2xl p-6 text-center">
                <div className="text-4xl mb-2">🏆</div>
                <div className="text-3xl font-bold">0</div>
                <div>أعلى درجة</div>
              </div>

              <div className="bg-purple-600 text-white rounded-2xl p-6 text-center">
                <div className="text-4xl mb-2">📈</div>
                <div className="text-3xl font-bold">0%</div>
                <div>متوسط الدرجات</div>
              </div>

            </div>

            <div className="flex gap-4 mt-10">

              <Link
                href="/student-dashboard"
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-xl"
              >
                ⬅ العودة للوحة الطالب
              </Link>

              <Link
                href="/lessons"
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl"
              >
                📚 الذهاب للدروس
              </Link>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}