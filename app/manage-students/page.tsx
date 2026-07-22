"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

type Student = {
  id: number;
  name: string;
  email: string;
  grade: string;
};

export default function ManageStudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);

    const { data } = await supabase
      .from("students")
      .select("*")
      .order("id", { ascending: false });

    setStudents(data || []);
    setLoading(false);
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main dir="rtl" className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-black text-blue-700">
            👨‍🎓 إدارة الطلاب
          </h1>

          <Link
            href="/add-student"
            className="bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-800"
          >
            ➕ إضافة طالب
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <input
            type="text"
            placeholder="🔍 ابحث باسم الطالب..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-2xl p-4 text-lg"
          />
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center text-xl font-bold">
            جاري تحميل الطلاب...
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center text-xl font-bold">
            لا يوجد طلاب
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="bg-white rounded-3xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-black text-blue-700">
                  👨 {student.name}
                </h2>

                <p className="mt-3 text-gray-600">
                  📧 {student.email}
                </p>

                <p className="mt-2 text-gray-600">
                  🎓 {student.grade}
                </p>

                <div className="flex gap-3 mt-6">

                  <Link
                    href={`/edit-student?id=${student.id}`}
                    className="bg-yellow-500 text-white px-5 py-2 rounded-xl font-bold"
                  >
                    ✏️ تعديل
                  </Link>

                  <Link
                    href={`/student-profile?id=${student.id}`}
                    className="bg-green-600 text-white px-5 py-2 rounded-xl font-bold"
                  >
                    👁️ عرض
                  </Link>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}