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

    setLoading(false);

    if (error || !student) {
      alert("المستخدم غير موجود");
      return;
    }

    console.log("بيانات المستخدم:", student);
    console.log("Role:", student.role);

    localStorage.setItem("student", JSON.stringify(student));

    if (student.role === "teacher") {
      router.push("/admin");
    } else {
      router.push("/student/dashboard");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-center text-3xl font-black">
          🎓 أكاديمية مستر محمد يوسف
        </h1>

        <p className="mb-8 text-center text-gray-500">
          سجل الدخول برقم الهاتف
        </p>

        <label className="mb-2 block font-bold">
          رقم الهاتف
        </label>

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="اكتب رقم الهاتف"
          className="mb-6 w-full rounded-xl border p-3"
        />

        <button
          onClick={loginStudent}
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 p-3 font-bold text-white hover:bg-blue-700"
        >
          {loading ? "جارٍ الدخول..." : "دخول"}
        </button>
      </div>
    </main>
  );
}