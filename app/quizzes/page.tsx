"use client";

import Link from "next/link";

export default function QuizzesPage() {
  return (
    <main className="min-h-screen bg-gray-100 py-10">

      <div className="container mx-auto px-6">

        <div className="bg-blue-900 text-white rounded-3xl p-8 mb-10">

          <h1 className="text-4xl font-bold text-right">
            📝 إدارة الاختبارات
          </h1>

          <p className="text-right mt-3 text-lg">
            إنشاء ومتابعة اختبارات الدروس
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-6">


          <Link href="/add-quiz">

            <div className="bg-white rounded-3xl shadow p-6 text-center cursor-pointer hover:scale-105 transition">

              <div className="text-4xl mb-3">
                ➕
              </div>

              <h2 className="text-xl font-bold">
                إضافة اختبار
              </h2>

              <p className="text-gray-500 mt-2">
                إنشاء أسئلة جديدة للطلاب
              </p>

            </div>

          </Link>



          <Link href="/lessons">

            <div className="bg-white rounded-3xl shadow p-6 text-center cursor-pointer hover:scale-105 transition">

              <div className="text-4xl mb-3">
                📚
              </div>

              <h2 className="text-xl font-bold">
                اختبارات الدروس
              </h2>

              <p className="text-gray-500 mt-2">
                ربط الاختبارات بالدروس
              </p>

            </div>

          </Link>



          <div className="bg-white rounded-3xl shadow p-6 text-center">

            <div className="text-4xl mb-3">
              📊
            </div>

            <h2 className="text-xl font-bold">
              النتائج
            </h2>

            <p className="text-gray-500 mt-2">
              متابعة درجات الطلاب
            </p>

          </div>


        </div>


      </div>


    </main>
  );
}