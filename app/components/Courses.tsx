import Link from "next/link";

export default function Courses() {
  const courses = [
    {
      title: "المرحلة الإعدادية",
      icon: "📘",
      desc: "شرح كامل للدراسات الاجتماعية مع الدروس والمراجعات والاختبارات.",
      lessons: "+100 درس",
      exams: "+300 اختبار",
      link: "/lessons",
    },
    {
      title: "الثانوية العامة",
      icon: "🎓",
      desc: "محتوى متكامل للتاريخ والجغرافيا مع تدريبات امتحانات.",
      lessons: "شرح متقدم",
      exams: "نماذج امتحانات",
      link: "/lessons",
    },
    {
      title: "البكالوريا",
      icon: "⭐",
      desc: "مستوى متطور للطلاب الباحثين عن التفوق والدرجات النهائية.",
      lessons: "مراجعات شاملة",
      exams: "تدريب مستمر",
      link: "/lessons",
    },
  ];

  return (
    <section
      dir="rtl"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800"
    >

      <div className="container mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold text-white mb-5">
            اختر رحلتك التعليمية 🚀
          </h2>

          <p className="text-gray-300 text-lg">
            ابدأ التعلم مع أكاديمية مستر محمد يوسف
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-8">

          {courses.map((course, index) => (

            <div
              key={index}
              className="
              bg-white/10
              backdrop-blur-lg
              border
              border-white/20
              rounded-3xl
              p-8
              text-white
              shadow-2xl
              hover:-translate-y-3
              transition
              "
            >

              <div className="
                w-20
                h-20
                rounded-full
                bg-yellow-400
                flex
                items-center
                justify-center
                text-4xl
                mb-8
                mx-auto
              ">
                {course.icon}
              </div>


              <h3 className="text-3xl font-bold text-center mb-5">
                {course.title}
              </h3>


              <p className="text-gray-300 text-center leading-relaxed mb-8">
                {course.desc}
              </p>


              <div className="flex justify-between text-sm mb-8">

                <span className="bg-white/10 px-4 py-2 rounded-xl">
                  {course.lessons}
                </span>

                <span className="bg-white/10 px-4 py-2 rounded-xl">
                  {course.exams}
                </span>

              </div>


              <Link
                href={course.link}
                className="
                block
                text-center
                w-full
                py-3
                rounded-xl
                bg-yellow-400
                text-gray-900
                font-bold
                hover:bg-yellow-300
                transition
                "
              >
                دخول المنهج
              </Link>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}