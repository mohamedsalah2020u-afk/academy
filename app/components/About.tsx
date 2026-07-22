import Image from "next/image";
import { supabase } from "@/app/lib/supabase";

export default async function About() {
  const [
    { count: lessonsCount },
    { count: unitsCount },
    { count: quizzesCount },
  ] = await Promise.all([
    supabase.from("lessons").select("*", {
      count: "exact",
      head: true,
    }),

    supabase.from("units").select("*", {
      count: "exact",
      head: true,
    }),

    supabase.from("quizzes").select("*", {
      count: "exact",
      head: true,
    }),
  ]);

  return (
    <section className="relative overflow-hidden bg-[#07182F] py-24">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            تعرّف على الأستاذ
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            رحلة تعليمية... ورسالة قبل أن تكون مهنة
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/60">
            نسعى إلى تقديم تجربة تعليمية حديثة تجمع بين جودة الشرح،
            سهولة الوصول للمحتوى، واستخدام التقنية لخدمة الطالب.
          </p>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* الصورة */}

          <div className="relative">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-[#D4AF37]/20 to-blue-700/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[36px] border border-[#D4AF37]/20 bg-white/5 backdrop-blur-xl">
              <Image
                src="/images/teacher.png"
                alt="Teacher"
                width={700}
                height={900}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          {/* المحتوى */}

          <div>
            <span className="text-sm font-bold tracking-[0.25em] text-[#D4AF37]">
              مدرس التاريخ والدراسات الاجتماعية
            </span>

            <h3 className="mt-5 text-5xl font-black leading-tight text-white">
              مستر محمد يوسف
            </h3>

            <p className="mt-8 text-lg leading-9 text-white/70">
              نؤمن بأن دراسة التاريخ لا تعتمد على الحفظ فقط، بل على فهم
              الأحداث وربطها بطريقة تجعل الطالب قادرًا على استيعاب المنهج
              بسهولة وثقة طوال العام الدراسي.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#E7C76A]">
                  ✓
                </div>

                <span className="font-semibold text-white">
                  شرح مبسط ومنظم لجميع الدروس
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#E7C76A]">
                  ✓
                </div>

                <span className="font-semibold text-white">
                  مراجعات واختبارات إلكترونية مستمرة
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#E7C76A]">
                  ✓
                </div>

                <span className="font-semibold text-white">
                  متابعة مستمرة لمستوى الطلاب
                </span>
              </div>
            </div>            <div className="mt-14 rounded-[30px] border border-[#D4AF37]/20 bg-white/5 p-8 backdrop-blur-xl">
              <h4 className="text-2xl font-black text-white">
                لماذا أكاديمية مستر محمد يوسف؟
              </h4>

              <div className="mt-8 space-y-6">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-xl text-[#E7C76A]">
                    📖
                  </div>

                  <div>
                    <h5 className="font-bold text-white">
                      شرح مبسط ومنظم
                    </h5>

                    <p className="mt-1 text-white/60">
                      تقديم المنهج بأسلوب واضح يساعد على الفهم قبل الحفظ.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-xl text-[#E7C76A]">
                    📝
                  </div>

                  <div>
                    <h5 className="font-bold text-white">
                      مراجعات واختبارات
                    </h5>

                    <p className="mt-1 text-white/60">
                      مراجعات مستمرة واختبارات تساعد على تثبيت المعلومات.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15 text-xl text-[#E7C76A]">
                    🎯
                  </div>

                  <div>
                    <h5 className="font-bold text-white">
                      متابعة مستمرة
                    </h5>

                    <p className="mt-1 text-white/60">
                      الاهتمام بتقدم الطالب خطوة بخطوة حتى نهاية العام.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <blockquote className="mt-12 rounded-[24px] border-r-4 border-[#D4AF37] bg-[#0B2347]/60 p-6 text-xl leading-9 text-white/80">
           التاريخ ليس حفظ أحداث... بل فهم كيف تشكّل الحاضر "
            </blockquote>

            <button className="mt-10 rounded-full bg-[#D4AF37] px-8 py-4 text-lg font-bold text-[#07182F] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_40px_rgba(212,175,55,.35)]">
              ابدأ رحلتك التعليمية
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}