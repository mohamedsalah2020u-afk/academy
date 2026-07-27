"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loginStudent(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanPhone = phone.trim();

    if (!cleanPhone) {
      setError("من فضلك اكتب رقم الهاتف");
      return;
    }

    if (!password) {
      setError("من فضلك اكتب كلمة المرور");
      return;
    }

    setLoading(true);

    const { data: student, error: fetchError } = await supabase
      .from("students")
      .select("*")
      .eq("phone", cleanPhone)
      .single();

    setLoading(false);

    if (fetchError || !student) {
      setError("رقم الهاتف غير مسجل");
      return;
    }

    if (student.password !== password) {
      setError("كلمة المرور غير صحيحة");
      return;
    }

    localStorage.setItem("student", JSON.stringify(student));

    if (student.role === "teacher") {
      router.push("/admin");
    } else {
      router.push("/student/dashboard");
    }
  }

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07182F] px-6 py-16"
    >
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative w-full max-w-md">
        <div className="rounded-[32px] border border-[#D4AF37]/20 bg-white/5 p-8 backdrop-blur-xl sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#D4AF37]/10 text-4xl">
              🎓
            </div>

            <h1 className="whitespace-nowrap text-sm font-black text-white sm:text-base lg:text-lg">
              أكاديمية مستر محمد يوسف
            </h1>

            <p className="mt-2 text-sm text-white/60">
              سجل دخولك للمتابعة إلى المنصة
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-center text-sm font-bold text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={loginStudent} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-white/80">
                رقم الهاتف
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="01xxxxxxxxx"
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-white/80">
                كلمة المرور
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#D4AF37] py-3.5 text-lg font-black text-[#07182F] transition-all duration-300 hover:bg-[#E9C96D] hover:shadow-[0_0_25px_rgba(212,175,55,.35)] disabled:opacity-60"
            >
              {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-white/60">
            ليس لديك حساب؟{" "}
            <Link
              href="/register"
              className="font-bold text-[#E7C76A] hover:underline"
            >
              إنشاء حساب جديد
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}