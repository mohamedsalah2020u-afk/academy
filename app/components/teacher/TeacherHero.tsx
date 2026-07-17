export default function TeacherHero() {
  return (
    <section className="py-20 bg-white">

      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-10 items-center">


          {/* النص */}
          <div className="text-right order-2 md:order-1">


            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
              تعلم التاريخ بطريقة مختلفة
            </h1>


            <p className="text-gray-600 text-lg leading-9 mb-8">
              منصة أكاديمية مستر محمد يوسف التعليمية
              تقدم شرحًا مبسطًا ومميزًا لمادة التاريخ والدراسات الاجتماعية،
              بطريقة حديثة تساعد الطالب على الفهم العميق والتفوق الدراسي.
            </p>


            <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition">
              ابدأ رحلتك
            </button>


          </div>



          {/* صورة الأستاذ */}
          <div className="flex justify-center order-1 md:order-2">

            <div className="w-[350px] h-[450px] rounded-3xl overflow-hidden shadow-2xl">

              <img
                src="/images/teacher.png"
                alt="مستر محمد يوسف"
                className="w-full h-full object-cover"
              />

            </div>

          </div>


        </div>

      </div>

    </section>
  );
}