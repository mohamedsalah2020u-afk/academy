import Link from "next/link";

export default function Courses() {
  const preparatory = [
    "الصف الأول الإعدادي",
    "الصف الثاني الإعدادي",
    "الصف الثالث الإعدادي",
  ];

  const secondary = [
    "الصف الأول الثانوي",
    "الصف الثاني الثانوي",
    "الصف الثالث الثانوي",
  ];

  return (
    <section
      dir="rtl"
      className="py-24 bg-gradient-to-b from-gray-900 to-gray-800"
    >
      <div className="container mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-5">
            اختر صفك الدراسي 📚
          </h2>

          <p className="text-gray-300 text-lg">
            اختر الصف المناسب لعرض جميع الدروس والاختبارات الخاصة به.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* المرحلة الإعدادية */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              📘 المرحلة الإعدادية
            </h3>

            <div className="space-y-4">
              {preparatory.map((grade) => (
                <Link
                  key={grade}
                  href={`/lessons?grade=${encodeURIComponent(grade)}`}
                  className="block w-full rounded-xl bg-yellow-400 text-center py-4 text-lg font-bold text-gray-900 hover:bg-yellow-300 transition"
                >
                  {grade}
                </Link>
              ))}
            </div>
          </div>

          {/* المرحلة الثانوية */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              🎓 المرحلة الثانوية
            </h3>

            <div className="space-y-4">
              {secondary.map((grade) => (
                <Link
                  key={grade}
                  href={`/lessons?grade=${encodeURIComponent(grade)}`}
                  className="block w-full rounded-xl bg-blue-500 text-center py-4 text-lg font-bold text-white hover:bg-blue-600 transition"
                >
                  {grade}
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}