export default function Testimonials() {
  const reviews = [
    {
      name: "حمزة محمد صلاح",
      grade: "الصف الثالث الإعدادي",
      text: "أكاديمية مستر محمد يوسف ساعدتني أفهم التاريخ والدراسات الاجتماعية بسهولة، والاختبارات الإلكترونية طورت مستوايا.",
    },
    {
      name: "عمر محمد صلاح",
      grade: "الصف الأول الإعدادي",
      text: "شرح مميز جدًا وطريقة عرض المعلومات بسيطة، بقيت أحب مادة الدراسات الاجتماعية وأذاكرها بدون ملل.",
    },
    {
      name: "أحمد محمود",
      grade: "الصف الأول الإعدادي",
      text: "من أفضل طرق الشرح التي جربتها، الدروس مرتبة والمراجعات بتساعدني قبل الامتحان.",
    },
    {
      name: "يوسف خالد",
      grade: "الصف الثاني الإعدادي",
      text: "الشرح واضح جدًا والأسئلة بعد الدروس بتخليني أعرف نقاط القوة والضعف عندي.",
    },
    {
      name: "محمد علي",
      grade: "الثانوية العامة",
      text: "طريقة مستر محمد يوسف تجمع بين الشرح القوي والتدريب على أسئلة الامتحانات.",
    },
    {
      name: "عبدالله حسن",
      grade: "الصف الثالث الإعدادي",
      text: "المراجعات النهائية ساعدتني أراجع المنهج كامل وأدخل الامتحان بثقة.",
    },
  ];

  const featured = reviews[0];
  const others = reviews.slice(1);

  return (
    <section className="relative overflow-hidden bg-[#07182F] py-24">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            آراء الطلاب
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            ماذا يقول طلاب الأكاديمية؟
          </h2>

          <p className="mx-auto mt-5 max-w-5xl text-lg font-medium text-white/60">
            ثقة الطلاب هي أكبر دافع لنا للاستمرار في تقديم تجربة تعليمية تركز على الفهم، التنظيم، وتحقيق أفضل النتائج.
          </p>
        </div>

        {/* الكارت الرئيسي */}
        <div className="overflow-hidden rounded-[36px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#14386F] via-[#0B2347] to-[#07182F] p-10">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-2 text-sm font-bold text-[#E7C76A]">
                رأي مميز
              </span>
              <h3 className="mt-6 text-3xl font-black text-white">{featured.name}</h3>
              <p className="mt-2 font-semibold text-[#E7C76A]">{featured.grade}</p>
            </div>
            <div className="text-2xl tracking-[6px] text-[#D4AF37]">★★★★★</div>
          </div>
          <p className="mt-10 max-w-4xl text-xl leading-10 text-white/80">{featured.text}</p>
        </div>

        {/* باقي الكروت */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {others.map((review, index) => (
            <div
              key={index}
              className="group rounded-[28px] border border-[#D4AF37]/20 bg-white/5 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_20px_45px_rgba(212,175,55,.18)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-white">{review.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#E7C76A]">{review.grade}</p>
                </div>
                <span className="text-lg text-[#D4AF37]">★★★★★</span>
              </div>
              <p className="leading-8 text-white/75">{review.text}</p>
            </div>
          ))}
        </div>

        {/* زر الدعوة */}
        <div className="mt-20 overflow-hidden rounded-[36px] border border-[#D4AF37]/20 bg-gradient-to-r from-[#0B2347] via-[#12356B] to-[#0B2347] p-10 text-center">
          <h3 className="text-3xl font-black text-white md:text-4xl">
            ابدأ رحلتك التعليمية اليوم
          </h3>
          <p className="mx-auto mt-5 max-w-3xl text-lg font-medium leading-8 text-white/70">
            انضم إلى أكاديمية مستر محمد يوسف واستمتع بشرح مبسط، مراجعات شاملة، واختبارات تساعدك على تحقيق أفضل النتائج.
          </p>
          <button className="mt-10 rounded-full bg-[#D4AF37] px-8 py-4 text-lg font-bold text-[#07182F] transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_40px_rgba(212,175,55,.35)]">
            ابدأ الآن
          </button>
        </div>
      </div>
    </section>
  );
}