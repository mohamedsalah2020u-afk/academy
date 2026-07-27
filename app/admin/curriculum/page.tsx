import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "المناهج الدراسية | أكاديمية مستر محمد يوسف",
  description:
    "اختر صفك الدراسي وابدأ رحلتك التعليمية مع أكاديمية مستر محمد يوسف — التاريخ والدراسات الاجتماعية.",
};

const stages = [
  {
    stage: "المرحلة الإعدادية",
    icon: "📚",
    grades: [
      {
        slug: "prep-1",
        title: "الصف الأول الإعدادي",
        subtitle: "الدراسات الاجتماعية",
        color: "from-sky-500/20 to-blue-600/20",
        border: "border-sky-400/30",
        badge: "bg-sky-500/20 text-sky-300",
      },
      {
        slug: "prep-2",
        title: "الصف الثاني الإعدادي",
        subtitle: "الدراسات الاجتماعية",
        color: "from-indigo-500/20 to-blue-600/20",
        border: "border-indigo-400/30",
        badge: "bg-indigo-500/20 text-indigo-300",
      },
      {
        slug: "prep-3",
        title: "الصف الثالث الإعدادي",
        subtitle: "الدراسات الاجتماعية",
        color: "from-purple-500/20 to-indigo-600/20",
        border: "border-purple-400/30",
        badge: "bg-purple-500/20 text-purple-300",
      },
    ],
  },
  {
    stage: "المرحلة الثانوية",
    icon: "🎓",
    grades: [
      {
        slug: "sec-1",
        title: "الصف الأول الثانوي",
        subtitle: "التاريخ",
        color: "from-emerald-500/20 to-teal-600/20",
        border: "border-emerald-400/30",
        badge: "bg-emerald-500/20 text-emerald-300",
      },
      {
        slug: "sec-2",
        title: "الصف الثاني الثانوي",
        subtitle: "التاريخ — النظام العام",
        color: "from-amber-500/20 to-orange-600/20",
        border: "border-amber-400/30",
        badge: "bg-amber-500/20 text-amber-300",
      },
      {
        slug: "sec-2-bac",
        title: "الصف الثاني الثانوي",
        subtitle: "التاريخ — نظام البكالوريا",
        color: "from-rose-500/20 to-pink-600/20",
        border: "border-rose-400/30",
        badge: "bg-rose-500/20 text-rose-300",
      },
      {
        slug: "sec-3",
        title: "الصف الثالث الثانوي",
        subtitle: "التاريخ",
        color: "from-red-500/20 to-rose-600/20",
        border: "border-red-400/30",
        badge: "bg-red-500/20 text-red-300",
      },
    ],
  },
];

export default function CurriculumPage() {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-[#07182F] py-20 min-h-screen"
    >
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            المناهج الدراسية
          </span>

          <h1 className="mt-6 text-4xl font-black text-white md:text-5xl">
            اختر صفك الدراسي وابدأ رحلتك
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/60">
            كل المناهج متاحة مجانًا بالكامل — اختر المرحلة والصف
            الدراسي الخاص بك، وستجد الدروس والوحدات جاهزة للمذاكرة.
          </p>
        </div>

        {stages.map((stageBlock) => (
          <div key={stageBlock.stage} className="mb-16">
            <div className="mb-8 flex items-center gap-4">
              <span className="text-3xl">{stageBlock.icon}</span>
              <h2 className="text-2xl font-black text-white md:text-3xl">
                {stageBlock.stage}
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-[#D4AF37]/40 to-transparent" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stageBlock.grades.map((grade) => (
                <Link
                  key={grade.slug}
                  href={`/curriculum/${grade.slug}`}
                  className={`group relative overflow-hidden rounded-3xl border ${grade.border} bg-gradient-to-br ${grade.color} p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(212,175,55,.15)]`}
                >
                  <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-white/5 blur-2xl transition-all duration-500 group-hover:bg-white/10" />

                  <div className="relative">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${grade.badge}`}
                    >
                      {grade.subtitle}
                    </span>

                    <h3 className="mt-5 text-2xl font-black text-white leading-tight">
                      {grade.title}
                    </h3>

                    <div className="mt-8 flex items-center justify-between">
                      <span className="text-sm font-bold text-white/70">
                        استعرض المنهج
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#E7C76A] transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#07182F]">
                        ←
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 rounded-[30px] border border-[#D4AF37]/20 bg-white/5 p-10 text-center backdrop-blur-xl">
          <h3 className="text-2xl font-black text-white md:text-3xl">
            تعليم مجاني بالكامل 🎓
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/60">
            المنصة مجانية بالكامل لكل الطلاب — زكاة العلم نشره.
            اختر صفك وابدأ المذاكرة من غير أي اشتراكات.
          </p>
        </div>
      </div>
    </section>
  );
}