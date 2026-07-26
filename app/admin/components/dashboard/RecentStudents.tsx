"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

type Student = {
  id: string;
  name: string;
};

export default function RecentStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    setLoading(true);

    const { data, error } = await supabase
      .from("students")
      .select("id, name")
      .order("created_at", { ascending: false })
      .limit(5);

    if (!error && data) {
      setStudents(data);
    }

    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10284D] p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-black text-[#D4AF37]">
          👨‍🎓 آخر الطلاب
        </h2>

        <Link
          href="/admin/students"
          className="text-sm font-bold text-blue-400 hover:text-blue-300"
        >
          عرض الكل
        </Link>
      </div>

      {loading ? (
        <p className="text-white/60">جارٍ تحميل الطلاب...</p>
      ) : students.length === 0 ? (
        <p className="text-white/60">لا يوجد طلاب.</p>
      ) : (
        <div className="space-y-3">
          {students.map((student) => (
            <div
              key={student.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#07182F] p-4"
            >
              <span className="font-bold text-white">
                {student.name}
              </span>

              <Link
                href={`/student/${student.id}`}
                className="rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-bold text-[#07182F] hover:bg-yellow-300"
              >
                عرض
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}