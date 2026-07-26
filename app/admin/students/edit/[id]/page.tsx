"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import {
  getStudent,
  updateStudent,
} from "@/app/lib/students";

export default function EditStudentPage() {
  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudent();
  }, []);

  async function loadStudent() {
    const student = await getStudent(id);

    if (!student) {
      alert("الطالب غير موجود");
      return;
    }

    setName(student.name || "");
    setPhone(student.phone || "");
    setGrade(student.grade || "");
  }

  async function saveStudent() {
    setLoading(true);

    const success = await updateStudent(id, {
      name,
      phone,
      grade,
    });

    setLoading(false);

    if (!success) {
      alert("حدث خطأ أثناء الحفظ");
      return;
    }

    alert("✅ تم تعديل بيانات الطالب");

    router.push("/admin/students");
  }

  return (
    <div dir="rtl" className="space-y-8">
      <h1 className="text-4xl font-black text-[#D4AF37]">
        ✏️ تعديل بيانات الطالب
      </h1>

      <div className="max-w-2xl rounded-2xl border border-white/10 bg-[#1a1a2e] p-8">
        <div className="space-y-5">
          <input
            className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسم الطالب"
          />

          <input
            className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="رقم الهاتف"
          />

          <input
            className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            placeholder="الصف الدراسي"
          />

          <button
            onClick={saveStudent}
            disabled={loading}
            className="w-full rounded-xl bg-[#D4AF37] p-4 font-bold text-black transition hover:bg-[#c9a432] disabled:opacity-50"
          >
            {loading ? "جاري الحفظ..." : "حفظ التعديل"}
          </button>
        </div>
      </div>
    </div>
  );
}