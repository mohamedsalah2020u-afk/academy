import type { Metadata } from "next";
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
    description:
      "تقديم المنهج بأسلوب واضح يساعد على الفهم قبل الحفظ.",
  },
  {
    icon: "📝",
    title: "مراجعات واختبارات",
    description:
      "مراجعات مستمرة واختبارات تساعد على تثبيت المعلومات.",
  },
  {
    icon: "🎯",
    title: "متابعة مستمرة",
    description:
      "الاهتمام بتقدم الطالب خطوة بخطوة حتى نهاية العام.",
  },
];

export default function AboutPage() {
  return (
    <main dir="rtl" className="bg-slate-50 text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-amber-50">
        <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <span className="inline-flex rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                مدرس التاريخ والدراسات الاجتماعية
              </span>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
                مستر محمد يوسف
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-700">
                نؤمن بأن دراسة التاريخ لا تعتمد على الحفظ فقط، بل على فهم
                الأحداث وربطها بطريقة تجعل الطالب قادرًا على استيعاب المنهج
                بسهولة وثقة طوال العام الدراسي.
              </p>

              <ul className="mt-8 space-y-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 shadow-sm ring-1 ring-slate-200"
                  >
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                      ✓
                    </span>
                    <span className="text-base font-medium text-slate-800">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href="/curriculum"
                  className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-base font-bold text-white shadow-md transition hover:bg-blue-700"
                >
                  ابدأ رحلتك التعليمية
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="mx-auto flex h-[340px] w-full max-w-md items-center justify-center rounded-[32px] bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-center text-white shadow-2xl">
                <div>
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white/15 text-4xl font-extrabold ring-4 ring-white/20">
                    م
                  </div>
                  <h2 className="mt-6 text-2xl font-extrabold">
                    مستر محمد يوسف
                  </h2>
                  <p className="mt-3 text-base leading-7 text-blue-50">
                    التاريخ والدراسات الاجتماعية
                  </p>
                  <p className="mt-5 text-sm leading-7 text-blue-100">
                    منصة تعليمية تهدف إلى تبسيط المنهج، وتنظيم المذاكرة، ومتابعة
                    تقدم الطلاب بشكل مستمر طوال العام الدراسي.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
            لماذا أكاديمية مستر محمد يوسف؟
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            لأننا نهتم بأن يفهم الطالب المنهج بشكل صحيح، ويتدرج في التعلم بخطوات
            ثابتة ومنظمة حتى يصل إلى أفضل مستوى ممكن.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">{reason.icon}</div>
              <h3 className="text-xl font-extrabold text-slate-900">
                {reason.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-slate-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] bg-slate-900 px-6 py-12 text-center text-white shadow-2xl sm:px-10">
            <p className="text-2xl font-extrabold leading-relaxed sm:text-3xl">
              التاريخ ليس حفظ أحداث... بل فهم كيف تشكّل الحاضر
            </p>
            <div className="mt-8">
              <Link
                href="/curriculum"
                className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-6 py-3 text-base font-extrabold text-slate-900 transition hover:bg-amber-300"
              >
                ابدأ رحلتك التعليمية
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}