import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "عن الأستاذ | أكاديمية مستر محمد يوسف",
  description:
    "تعرف على أكاديمية مستر محمد يوسف، مدرس التاريخ والدراسات الاجتماعية، ورؤية الأكاديمية في تبسيط المنهج ومتابعة الطلاب طوال العام الدراسي.",
};

const features = [
  "شرح مبسط ومنظم لجميع الدروس",
  "مراجعات واختبارات إلكترونية مستمرة",
  "متابعة مستمرة لمستوى الطلاب",
];

const reasons = [
  {
    icon: "📖",
    title: "شرح مبسط ومنظم",
    description: "تقديم المنهج بأسلوب واضح يساعد على الفهم قبل الحفظ.",
  },
  {
    icon: "📝",
    title: "مراجعات واختبارات",
    description: "مراجعات مستمرة واختبارات تساعد على تثبيت المعلومات.",
  },
  {
    icon: "🎯",
    title: "متابعة مستمرة",
    description: "الاهتمام بتقدم الطالب خطوة بخطوة حتى نهاية العام.",
  },
];

export default function About() {
  return (
    <section dir="rtl" className="relative overflow-hidden bg-[#07182F] py-24">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative order-1">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-[#D4AF37]/20 to-blue-700/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#D4AF37]/20 bg-white/5 backdrop-blur-xl">
              <Image
                src="/images/teacher.png"
                alt="مستر محمد يوسف - مدرس التاريخ والدراسات الاجتماعية"
                width={700}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="order-2">
            <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
              مدرس التاريخ والدراسات الاجتماعية
            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
              مستر محمد يوسف
            </h2>

            <p className="mt-6 max-w-none text-lg leading-9 text-white/70">
              نؤمن بأن دراسة التاريخ لا تعتمد على الحفظ فقط، بل على فهم الأحداث وربطها بطريقة تجعل الطالب قادرًا على استيعاب المنهج بسهولة وثقة طوال العام الدراسي.
            </p>

            <div className="mt-10 space-y-5">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-4 rounded-2xl border border-[#D4AF37]/15 bg-white/5 p-4 backdrop-blur-xl"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#E7C76A]">
                    ✓
                  </div>
                  <span className="font-semibold text-white">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              href="/curriculum-select"
              className="mt-10 inline-block rounded-full bg-[#D4AF37] px-8 py-4 text-lg font-bold text-[#07182F] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(212,175,55,.35)]"
            >
              ابدأ رحلتك التعليمية
            </Link>
          </div>
        </div>

        <div className="mt-24">
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-black text-white sm:text-3xl">
              لماذا أكاديمية مستر محمد يوسف؟
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/60">
              لأننا نهتم بأن يفهم الطالب المنهج بشكل صحيح، ويتدرج في التعلم بخطوات ثابتة ومنظمة حتى يصل إلى أفضل مستوى ممكن.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="rounded-3xl border border-[#D4AF37]/20 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(212,175,55,.15)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-xl text-[#E7C76A]">
                  {reason.icon}
                </div>
                <h4 className="text-xl font-black text-white">{reason.title}</h4>
                <p className="mt-3 text-base leading-7 text-white/60">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <div className="mx-auto max-w-[1000px] rounded-[32px] border border-[#D4AF37]/20 bg-[#0B2347]/60 px-6 py-12 text-center backdrop-blur-xl sm:px-10">
            <p className="text-2xl font-black leading-relaxed text-white/90 sm:text-3xl">
              التاريخ ليس حفظ أحداث... بل فهم كيف تشكّل الحاضر
            </p>
            <div className="mt-8">
              <Link
                href="/curriculum-select"
                className="inline-block rounded-full bg-[#D4AF37] px-8 py-4 text-lg font-bold text-[#07182F] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(212,175,55,.35)]"
              >
                ابدأ رحلتك التعليمية
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}