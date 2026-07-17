export default function About() {
  return (
    <section
      dir="rtl"
      className="py-24 bg-white"
    >

      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* صورة المدرس */}

          <div className="relative">

            <div className="
              absolute
              -inset-4
              bg-yellow-400
              rounded-3xl
              blur-xl
              opacity-30
            "></div>


            <img
              src="/images/teacher.png"
              alt="مستر محمد يوسف"
              className="
                relative
                rounded-3xl
                shadow-2xl
                w-full
                object-cover
              "
            />

          </div>



          {/* النص */}

          <div>


            <h2 className="
              text-4xl
              md:text-5xl
              font-bold
              text-gray-900
              mb-6
            ">
              عن مستر محمد يوسف 👨‍🏫
            </h2>



            <p className="
              text-gray-600
              text-lg
              leading-relaxed
              mb-6
            ">
              مدرس التاريخ والدراسات الاجتماعية،
              أقدم محتوى تعليمي مبسط يساعد الطلاب
              على الفهم والتفوق من خلال الشرح،
              المراجعات، والاختبارات الإلكترونية.
            </p>



            <p className="
              text-gray-600
              text-lg
              leading-relaxed
              mb-8
            ">
              هدف الأكاديمية هو تقديم تجربة تعليمية
              حديثة تجمع بين الشرح القوي والتكنولوجيا
              لمساعدة كل طالب على الوصول لأفضل نتيجة.
            </p>



            <div className="
              grid
              grid-cols-3
              gap-4
              mb-8
            ">


              <div className="
                bg-gray-100
                rounded-2xl
                p-4
                text-center
              ">
                <h3 className="text-3xl font-bold text-yellow-500">
                  +25
                </h3>
                <p className="text-gray-600">
                  سنوات خبرة
                </p>
              </div>



              <div className="
                bg-gray-100
                rounded-2xl
                p-4
                text-center
              ">
                <h3 className="text-3xl font-bold text-yellow-500">
                  +5000
                </h3>
                <p className="text-gray-600">
                  طالب
                </p>
              </div>



              <div className="
                bg-gray-100
                rounded-2xl
                p-4
                text-center
              ">
                <h3 className="text-3xl font-bold text-yellow-500">
                  100%
                </h3>
                <p className="text-gray-600">
                  نجاح
                </p>
              </div>


            </div>



            <button className="
              bg-gray-900
              text-white
              px-8
              py-3
              rounded-xl
              font-bold
              hover:bg-gray-700
              transition
            ">
              تعرف على الأكاديمية
            </button>


          </div>


        </div>

      </div>

    </section>
  );
}