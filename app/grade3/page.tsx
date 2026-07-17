import Link from "next/link";


export default function CurriculumPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-20">

      <div className="container mx-auto px-6">


        <h1 className="text-5xl font-bold text-center text-blue-900 mb-6">
          مناهج الدراسات الاجتماعية
        </h1>


        <p className="text-center text-gray-600 text-xl mb-12">
          اختر الصف الدراسي وابدأ رحلة التعلم مع مستر محمد يوسف
        </p>



        <div className="grid md:grid-cols-3 gap-8">


          {/* أولى إعدادي */}
          <div className="bg-white shadow-xl rounded-3xl p-8 text-center">

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              📘 الصف الأول الإعدادي
            </h2>

            <p className="text-gray-600 mb-6">
              شرح الدروس والمراجعات والاختبارات
            </p>

            <button className="bg-blue-600 text-white px-8 py-3 rounded-full">
              دخول المنهج
            </button>

          </div>



          {/* ثانية إعدادي */}
          <div className="bg-white shadow-xl rounded-3xl p-8 text-center">

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              📗 الصف الثاني الإعدادي
            </h2>

            <p className="text-gray-600 mb-6">
              شرح الدروس والمراجعات والاختبارات
            </p>

            <button className="bg-blue-600 text-white px-8-3 py-3 rounded-full">
              دخول المنهج
            </button>

          </div>



          {/* ثالثة إعدادي */}
          <div className="bg-white shadow-xl rounded-3xl p-8 text-center">

            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              📕 الصف الثالث الإعدادي
            </h2>

            <p className="text-gray-600 mb-6">
              التاريخ والجغرافيا والمراجعات النهائية
            </p>


            <Link href="/grade3-term1">

              <button className="bg-blue-600 text-white px-8 py-3 rounded-full">
                دخول المنهج
              </button>

            </Link>


          </div>


        </div>


      </div>

    </main>
  );
}