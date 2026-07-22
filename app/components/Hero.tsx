import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#07182F]">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/academy-bg.png')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-[#07182F]/20" />

      {/* Glow */}
      <div className="absolute left-1/2 top-[45%] z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/15 blur-[120px]" />

      <div className="relative z-20 mx-auto flex min-h-[650px] max-w-7xl flex-col items-center px-6 pt-6 pb-8 text-center">

        {/* Main Quote */}
        <h1 className="mt-2 text-[2rem] font-black leading-tight text-[#E7C76A] drop-shadow-lg sm:text-[2.8rem] lg:text-[4.2rem] whitespace-normal lg:whitespace-nowrap">
          بِسْمِ اللهِ نَبْدَأُ وَبِالْعِلْمِ نَرْتَقِي
        </h1>

        <div className="mt-4 h-px w-40 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        {/* Teacher */}
        <div className="relative mt-5">

          <div className="absolute inset-0 scale-105 rounded-t-[180px] rounded-b-[24px] border border-[#D4AF37]/30" />

          <div className="relative h-[390px] w-[300px] overflow-hidden rounded-t-[180px] rounded-b-[24px] border border-[#D4AF37]/45 bg-[#08182F]/10 backdrop-blur-sm shadow-[0_25px_60px_rgba(0,0,0,.45)]">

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

        {/* Name */}
        <h2 className="mt-5 text-3xl font-black text-white lg:text-4xl">
          مستر محمد يوسف
        </h2>

        {/* Subtitle */}
        <p className="mt-2 text-lg text-[#E7C76A]">
          مدرس التاريخ والدراسات الاجتماعية
        </p>

        {/* Quote */}
        <p className="mt-5 max-w-2xl text-lg leading-9 text-white/90 lg:text-xl">
          ❝ كل حضارة تبدأ بقصة،
          <br className="hidden sm:block" />
          وكل قصة تبدأ بفهم التاريخ. ❞
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">

          <Link
            href="/"
            className="rounded-full bg-[#D4AF37] px-8 py-3 font-bold text-[#07182F] transition hover:-translate-y-1 hover:bg-[#E9C96C]"
          >
            ابدأ رحلتك الآن
          </Link>

          <Link
            href="/"
            className="rounded-full border border-[#D4AF37]/50 bg-white/5 px-8 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white/10"
          >
            تصفح المناهج
          </Link>

        </div>

        {/* Features */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
          <span>شرح مبسط</span>
          <span className="text-[#D4AF37]">•</span>
          <span>مراجعات شاملة</span>
          <span className="text-[#D4AF37]">•</span>
          <span>اختبارات تفاعلية</span>
          <span className="text-[#D4AF37]">•</span>
          <span>متابعة مستمرة</span>
        </div>

      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#07182F] to-transparent" />
    </section>
  );
}