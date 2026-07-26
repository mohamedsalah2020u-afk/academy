"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Student = {
  id: number;
  name: string;
  grade: string;
  phone: string;
};

export default function RecentStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    const { data } = await supabase
      .from("students")
      .select("id, name, grade, phone")
      .order("id", { ascending: false })
      .limit(5);

    if (data) {
      setStudents(data as Student[]);
    }

    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10284D] p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-black text-[#D4AF37]">
          👨‍🎓 آخر الطلاب المسجلين
        </h2>

        <span className="rounded-lg bg-[#D4AF37]/20 px-3 py-1 text-sm font-bold text-[#D4AF37]">
          {students.length}
        </span>
      </div>

      {loading ? (
        <div className="py-6 text-center text-white/50">
          جاري التحميل...
        </div>
      ) : students.length === 0 ? (
        <div className="py-6 text-center text-white/50">
          لا يوجد طلاب حتى الآن.
        </div>
      ) : (
        <div className="space-y-3">
          {students.map((student) => (
            <div
              key={student.id}
              className="rounded-xl border border-white/5 bg-[#0B1F3E] p-4 transition hover:border-[#D4AF37]/30"
            >
              <h3 className="font-black text-white">
                👤 {student.name}
              </h3>

              <div className="mt-2 flex flex-wrap gap-2 text-sm">
                <span className="rounded-md bg-green-500/20 px-2 py-1 text-green-300">
                  🎓 {student.grade || "بدون صف"}
                </span>

                {student.phone && (
                  <span className="rounded-md bg-blue-500/20 px-2 py-1 text-blue-300">
                    📱 {student.phone}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}