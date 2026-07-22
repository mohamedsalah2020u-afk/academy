export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#D4AF37]/15 bg-[#07182F]">

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-700/10 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr]">

          {/* الأكاديمية */}

          <div>

            <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
              أكاديمية مستر محمد يوسف
            </span>

            <h2 className="mt-6 text-4xl font-black text-white">
              رحلة تعليمية تبدأ بالفهم
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-white/65">
              منصة تعليمية متخصصة في التاريخ والدراسات الاجتماعية، تقدم تجربة تعليمية حديثة تجمع بين جودة الشرح، المراجعات، والاختبارات الإلكترونية.
            </p>

          </div>

          {/* الروابط */}

          <div>

            <h3 className="text-xl font-black text-[#E7C76A]">
              روابط سريعة
            </h3>

            <ul className="mt-8 space-y-5">

              <li>
                <a href="#" className="text-white/70 transition hover:text-[#D4AF37]">
                  الرئيسية
                </a>
              </li>

              <li>
                <a href="#" className="text-white/70 transition hover:text-[#D4AF37]">
                  المناهج
                </a>
              </li>

              <li>
                <a href="#" className="text-white/70 transition hover:text-[#D4AF37]">
                  عن الأكاديمية
                </a>
              </li>

              <li>
                <a href="#" className="text-white/70 transition hover:text-[#D4AF37]">
                  آراء الطلاب
                </a>
              </li>

            </ul>

          </div>

          {/* التواصل */}

          <div>

            <h3 className="text-xl font-black text-[#E7C76A]">
              تواصل معنا
            </h3>

            <p className="mt-8 text-white/70">
              الهاتف
            </p>

            <p className="mt-2 text-2xl font-black text-white">
              01121440043
            </p>

            <a
              href="https://wa.me/201121440043"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full border border-[#D4AF37] px-6 py-3 font-bold text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#07182F]"
            >
              تواصل عبر واتساب
            </a>

          </div>

        </div>        <div className="mt-16 border-t border-white/10 pt-8">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/60">

              <a href="https://www.facebook.com/MOHAMMED.YOUSEF11" target="_blank" rel="noopener noreferrer" className="transition hover:text-[#D4AF37]">
                Facebook
              </a>

              <a href="#" className="transition hover:text-[#D4AF37]">
                YouTube
              </a>

              <a href="#" className="transition hover:text-[#D4AF37]">
                Instagram
              </a>

            </div>

            <p className="text-sm text-white/40">
              صُمم بعناية ليقدم تجربة تعليمية تليق بطلاب أكاديمية مستر محمد يوسف.
            </p>

          </div>

          <div className="mt-6 text-center text-sm text-white/35">
            © 2026 أكاديمية مستر محمد يوسف. جميع الحقوق محفوظة.
          </div>

        </div>

      </div>
    </footer>
  );
}