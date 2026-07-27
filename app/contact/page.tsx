import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "تواصل معنا | أكاديمية مستر محمد يوسف",
  description:
    "تواصل مع أكاديمية مستر محمد يوسف عبر واتساب أو الاتصال المباشر.",
};

export default function ContactPage() {
  return (
    <main
      dir="rtl"
      className="relative min-h-screen overflow-hidden bg-[#07182F] py-20"
    >
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            تواصل معنا
          </span>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            يسعدنا تواصلك معنا
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/60">
            إذا كان لديك أي استفسار بخصوص الدروس أو المنهج أو الاختبارات،
            يمكنك التواصل معنا مباشرة.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Link
            href="https://wa.me/201121440043"
            target="_blank"
            className="group rounded-[32px] border border-green-500/30 bg-green-500/10 p-10 transition-all duration-300 hover:-translate-y-2 hover:bg-green-500/20"
          >
            <div className="text-6xl">💬</div>

            <h2 className="mt-6 text-3xl font-black text-white">
              واتساب
            </h2>

            <p className="mt-4 text-lg text-white/70">
              راسلنا مباشرة عبر واتساب
            </p>

            <p className="mt-6 text-2xl font-black text-green-300">
              01121440043
            </p>
          </Link>

          <Link
            href="tel:01121440043"
            className="group rounded-[32px] border border-blue-500/30 bg-blue-500/10 p-10 transition-all duration-300 hover:-translate-y-2 hover:bg-blue-500/20"
          >
            <div className="text-6xl">📞</div>

            <h2 className="mt-6 text-3xl font-black text-white">
              اتصال مباشر
            </h2>

            <p className="mt-4 text-lg text-white/70">
              اتصل بنا في أي وقت
            </p>

            <p className="mt-6 text-2xl font-black text-blue-300">
              01121440043
            </p>
          </Link>
        </div>

        <div className="mt-20 rounded-[32px] border border-[#D4AF37]/20 bg-white/5 p-10 text-center backdrop-blur-xl">
          <h3 className="text-3xl font-black text-white">
            أكاديمية مستر محمد يوسف
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-white/70">
            نسعد دائمًا بالرد على جميع استفسارات الطلاب وأولياء الأمور،
            ونتمنى لكم عامًا دراسيًا موفقًا مليئًا بالنجاح .
          </p>
        </div>
      </div>
    </main>
  );
}