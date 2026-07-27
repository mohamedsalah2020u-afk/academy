"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

const grades = [
  "الصف الأول الإعدادي",
  "الصف الثاني الإعدادي",
  "الصف الثالث الإعدادي",
  "الصف الأول الثانوي",
  "الصف الثاني الثانوي - عام",
  "الصف الثاني الثانوي - بكالوريا",
  "الصف الثالث الثانوي",
];

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [grade, setGrade] = useState(grades[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function registerStudent(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName) {
      setError("من فضلك اكتب الاسم بالكامل");
      return;
    }

    if (!cleanPhone) {
      setError("من فضلك اكتب رقم الهاتف");
      return;
    }

    if (cleanPhone.length < 10) {
      setError("رقم الهاتف غير صحيح");
      return;
    }

    if (password.length < 6) {
      setError("كلمة المرور يجب ألا تقل عن 6 أحرف");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    setLoading(true);

    const { data: existing } = await supabase
      .from("students")
      .select("id")
      .eq("phone", cleanPhone)
      .maybeSingle();

    if (existing) {
      setLoading(false);
      setError("رقم الهاتف مسجل بالفعل، جرب تسجيل الدخول");
      return;
    }

    const { data: inserted, error: insertError } = await supabase
      .from("students")
      .insert([
        {
          name: cleanName,
          phone: cleanPhone,
          password: password,
          grade: grade,
          role: "student",
          lessons: "",
        },
      ])
      .select()
      .single();

    setLoading(false);

    if (insertError || !inserted) {
      setError("حدث خطأ أثناء إنشاء الحساب، حاول مرة أخرى");
      return;
    }

    localStorage.setItem("student", JSON.stringify(inserted));
    router.push("/student/dashboard");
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

            <h1 className="mt-5 text-2xl font-black text-white sm:text-3xl">
              إنشاء حساب جديد
            </h1>

            <p className="mt-2 text-sm text-white/60">
              انضم إلى أكاديمية مستر محمد يوسف
            </p>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-center text-sm font-bold text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={registerStudent} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-white/80">
                الاسم بالكامل
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="اكتب اسمك"
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              />
            </div>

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
                placeholder="6 أحرف على الأقل"
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-white/80">
                تأكيد كلمة المرور
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="********"
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-white/80">
                الصف الدراسي
              </label>

              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/95 px-5 py-3.5 text-slate-900 outline-none transition focus:border-[#D4AF37]"
              >
                {grades.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#D4AF37] py-3.5 text-lg font-black text-[#07182F] transition-all duration-300 hover:bg-[#E9C96D] hover:shadow-[0_0_25px_rgba(212,175,55,.35)] disabled:opacity-60"
            >
              {loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-white/60">
            لديك حساب بالفعل؟{" "}
            <Link
              href="/login"
              className="font-bold text-[#E7C76A] hover:underline"
            >
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}