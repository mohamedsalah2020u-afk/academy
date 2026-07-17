export default function Testimonials() {
  const reviews = [
    {
      name: "حمزة محمد صلاح",
      grade: "الصف الثالث الإعدادي",
      text: "أكاديمية مستر محمد يوسف ساعدتني أفهم التاريخ والدراسات الاجتماعية بسهولة، والاختبارات الإلكترونية طورت مستوايا.",
      avatar: "👨‍🎓",
    },
    {
      name: "عمر محمد صلاح",
      grade: "الصف الأول الإعدادي",
      text: "شرح مميز جدًا وطريقة عرض المعلومات بسيطة، بقيت أحب مادة الدراسات الاجتماعية وأذاكرها بدون ملل.",
      avatar: "🎓",
    },
    {
      name: "أحمد محمود",
      grade: "الصف الأول الإعدادي",
      text: "من أفضل طرق الشرح التي جربتها، الدروس مرتبة والمراجعات بتساعدني قبل الامتحان.",
      avatar: "⭐",
    },
    {
      name: "يوسف خالد",
      grade: "الصف الثاني الإعدادي",
      text: "الشرح واضح جدًا والأسئلة بعد الدروس بتخليني أعرف نقاط القوة والضعف عندي.",
      avatar: "📚",
    },
    {
      name: "محمد علي",
      grade: "الثانوية العامة",
      text: "طريقة مستر محمد يوسف تجمع بين الشرح القوي والتدريب على أسئلة الامتحانات.",
      avatar: "🏆",
    },
    {
      name: "عبدالله حسن",
      grade: "الصف الثالث الإعدادي",
      text: "المراجعات النهائية ساعدتني أراجع المنهج كامل وأدخل الامتحان بثقة.",
      avatar: "🚀",
    },
    {
      name: "يوسف محمد",
      grade: "الصف الثاني الإعدادي",
      text: "الأكاديمية وفرت لي مكان واحد فيه شرح واختبارات ومراجعات بشكل منظم.",
      avatar: "📖",
    },
    {
      name: "إبراهيم أحمد",
      grade: "الثانوية العامة",
      text: "أفضل ما يميز الأكاديمية هو تبسيط المعلومات الصعبة وتحويلها لنقاط سهلة.",
      avatar: "🔥",
    },
    {
      name: "خالد محمود",
      grade: "الصف الأول الإعدادي",
      text: "تجربة جميلة جدًا، طريقة الشرح جعلتني أحقق درجات أفضل في الدراسات الاجتماعية.",
      avatar: "🌟",
    },
  ];

  return (
    <section dir="rtl" className="py-24 bg-gray-900">

      <div className="container mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            آراء طلاب أكاديمية مستر محمد يوسف ⭐
          </h2>

          <p className="text-gray-300 text-lg">
            نجاح طلابنا هو الدليل الحقيقي على جودة المحتوى التعليمي
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review, index) => (

            <div
              key={index}
              className="
              bg-white/10
              backdrop-blur-xl
              border
              border-white/20
              rounded-3xl
              p-8
              text-white
              shadow-xl
              hover:-translate-y-3
              transition
              duration-500
              "
            >

              <div className="text-6xl text-center mb-6">
                {review.avatar}
              </div>

              <h3 className="text-2xl font-bold text-center">
                {review.name}
              </h3>

              <p className="text-yellow-400 text-center my-3">
                {review.grade}
              </p>

              <div className="text-center text-yellow-400 mb-5">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-200 text-center leading-relaxed">
                {review.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}