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

export default function AdminStudentsPage() {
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl text-white">
        جاري تحميل الطلاب...
      </div>
    );
  }

  return (
    <div dir="rtl" className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-black text-[#D4AF37]">
          👨‍🎓 إدارة الطلاب
        </h1>

        <Link
          href="/admin/students/new"
          className="bg-[#D4AF37] hover:bg-[#c9a432] text-black px-6 py-3 rounded-2xl font-bold transition"
        >
          ➕ إضافة طالب
        </Link>
      </div>

      <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6">
        <input
          type="text"
          placeholder="🔍 ابحث باسم الطالب..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-4 text-lg text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
        />
      </div>

      {filteredStudents.length === 0 ? (
        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-10 text-center text-xl font-bold text-white/50">
          لا يوجد طلاب
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6"
            >
              <h2 className="text-2xl font-black text-[#D4AF37]">
                👨 {student.name}
              </h2>

              <p className="mt-3 text-white/70">
                📧 {student.email}
              </p>

              <p className="mt-2 text-white/70">
                🎓 {student.grade}
              </p>

              <div className="flex gap-3 mt-6">
                <Link
                  href={`/edit-student/${student.id}`}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-xl font-bold transition"
                >
                  ✏️ تعديل
                </Link>

                <Link
                  href={`/student/${student.id}`}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-bold transition"
                >
                  👁️ عرض
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}