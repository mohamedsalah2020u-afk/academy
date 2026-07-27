import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07182F]">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/academy-bg.png')",
        }}
      />

      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#07182F]/45 via-[#07182F]/35 to-[#07182F]/95" />

      <div className="absolute left-1/2 top-1/2 z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/15 blur-[130px]" />

      <div className="absolute right-0 top-0 z-10 h-[280px] w-[280px] rounded-full bg-blue-600/10 blur-[110px]" />

      <div className="relative z-20 mx-auto flex min-h-[610px] max-w-7xl flex-col items-center justify-center px-6 py-10 text-center">
        <h1 className="text-[2rem] font-black leading-tight text-[#E7C76A] drop-shadow-[0_0_20px_rgba(212,175,55,.3)] sm:text-[2.8rem] lg:text-[4rem]">
          بِسْمِ اللهِ نَبْدَأُ
          <br className="sm:hidden" />
          <span className="sm:mr-4"> وَبِالْعِلْمِ نَرْتَقِي</span>
        </h1>

        <div className="mt-4 h-px w-40 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <div className="relative mt-6">
          <div className="absolute -inset-4 rounded-[200px] bg-gradient-to-br from-[#D4AF37]/25 to-blue-600/20 blur-3xl" />

          <div className="relative h-[330px] w-[255px] overflow-hidden rounded-t-[150px] rounded-b-[26px] border border-[#D4AF37]/45 bg-white/5 shadow-[0_25px_60px_rgba(0,0,0,.45)] backdrop-blur-xl sm:h-[360px] sm:w-[275px]">
            <Image
              src="/images/teacher.png"
              alt="مستر محمد يوسف"
              fill
              priority
              className="object-cover object-top"
            />

            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07182F] via-[#07182F]/40 to-transparent" />
          </div>

          <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border border-[#D4AF37]/40 bg-[#07182F] p-2">
            <div className="h-2 w-2 rounded-full bg-[#D4AF37]" />
          </div>
        </div>

        <h2 className="mt-5 text-3xl font-black text-white lg:text-4xl">
          مستر محمد يوسف
        </h2>

        <p className="mt-2 text-base font-semibold text-[#E7C76A] sm:text-lg">
          مدرس التاريخ والدراسات الاجتماعية
        </p>

        <p className="mt-4 max-w-2xl text-base leading-8 text-white/90 sm:text-lg">
          التاريخ ليس حفظ أحداث...
          <br className="sm:hidden" />
          <span className="sm:mr-2">بل فهم كيف تشكّل الحاضر.</span>
        </p>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/curriculum-select"
            className="rounded-full bg-[#D4AF37] px-8 py-3 font-black text-[#07182F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E9C96C] hover:shadow-[0_15px_40px_rgba(212,175,55,.35)]"
          >
            ابدأ رحلتك التعليمية
          </Link>

          <Link
            href="/about"
            className="rounded-full border border-[#D4AF37]/50 bg-white/5 px-8 py-3 font-bold text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:bg-white/10"
          >
            تعرّف على الأستاذ
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
          <span>📖 شرح مبسط</span>
          <span className="text-[#D4AF37]">•</span>
          <span>📝 مراجعات شاملة</span>
          <span className="text-[#D4AF37]">•</span>
          <span>🎯 اختبارات تفاعلية</span>
          <span className="text-[#D4AF37]">•</span>
          <span>👨‍🏫 متابعة مستمرة</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#07182F] to-transparent" />
    </section>
  );
}