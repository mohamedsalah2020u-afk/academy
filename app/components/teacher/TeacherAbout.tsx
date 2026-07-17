export default function TeacherAbout() {
  return (
    <section className="py-20 bg-white">

      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* الصورة */}
          <div className="flex justify-center">

            <div className="w-[280px] h-[350px] rounded-3xl overflow-hidden shadow-2xl">

              <img
                src="/images/teacher.png"
                alt="مستر محمد يوسف"
                className="w-full h-full object-cover"
              />

            </div>

          </div>



          {/* الكلام */}
          <div className="text-right">


            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              عن الأستاذ محمد يوسف
            </h2>


            <p className="text-gray-600 text-lg leading-9 mb-5">
              مستر محمد يوسف مدرس الدراسات الاجتماعية، يقدم تجربة تعليمية حديثة
              تجمع بين الشرح المبسط، والتكنولوجيا، والتدريب المستمر للوصول
              بالطالب إلى أفضل مستوى.
            </p>


            <p className="text-gray-600 text-lg leading-9 mb-5">
              تعتمد الأكاديمية على أسلوب تعليمي مختلف يركز على الفهم وليس
              الحفظ، مع توفير المناهج، المراجعات، الاختبارات، والمتابعة
              المستمرة للطلاب.
            </p>


          </div>


        </div>

      </div>

    </section>
  );
}