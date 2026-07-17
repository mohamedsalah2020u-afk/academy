"use client";

import { useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  async function loginStudent() {
    if (!phone.trim()) {
      alert("من فضلك اكتب رقم الهاتف");
      return;
    }

    setLoading(true);

    const { data: student, error } = await supabase
      .from("students")
      .select("*")
      .eq("phone", phone)
      .single();

    console.log("=================================");
    console.log("رقم الهاتف المدخل:", phone);
    console.log("بيانات المستخدم:", student);
    console.log("الخطأ:", error);
    console.log("=================================");

    setLoading(false);

    if (error || !student) {
      alert("المستخدم غير موجود");
      return;
    }

    localStorage.setItem("student", JSON.stringify(student));

    if (student.role === "teacher") {
      router.push("/teacher-dashboard");
    } else {
      router.push("/student/dashboard");
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-right">

        <h1 className="text-3xl font-bold text-center mb-2">
          🎓 أكاديمية مستر محمد يوسف
        </h1>

        <p className="text-center text-gray-500 mb-8">
          سجل الدخول برقم الهاتف
        </p>

        <label className="block mb-2 font-bold">
          رقم الهاتف
        </label>

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border p-3 rounded-xl mb-6"
          placeholder="اكتب رقم الهاتف"
        />

        <button
          onClick={loginStudent}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-xl"
        >
          {loading ? "جاري الدخول..." : "دخول"}
        </button>

      </div>
    </main>
  );
}