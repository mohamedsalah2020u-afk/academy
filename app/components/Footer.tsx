export default function Footer() {
  return (
    <footer
      dir="rtl"
      className="bg-gray-950 text-white py-16"
    >

      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-4 gap-8 items-start">


          {/* عن الأكاديمية */}
          <div className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            h-full
          ">

            <h2 className="
              text-2xl
              font-bold
              mb-5
              text-yellow-400
              text-center
            ">
              أكاديمية مستر محمد يوسف 🎓
            </h2>


            <p className="
              text-gray-300
              leading-8
              text-center
              text-sm
            ">
              منصة تعليمية متخصصة في التاريخ والدراسات الاجتماعية،
              تقدم شرحًا مبسطًا ودروسًا واختبارات إلكترونية تساعد
              الطلاب على التفوق وتحقيق أفضل النتائج.
            </p>

          </div>




          {/* روابط الأكاديمية */}
          <div className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            h-full
          ">

            <h3 className="
              text-xl
              font-bold
              mb-5
              text-yellow-400
              text-center
            ">
              روابط الأكاديمية
            </h3>


            <ul className="
              space-y-4
              text-gray-300
              text-center
            ">

              <li>🏠 الرئيسية</li>
              <li>📚 المناهج</li>
              <li>📝 الاختبارات</li>

            </ul>


          </div>




          {/* التواصل */}
          <div className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            h-full
          ">

            <h3 className="
              text-xl
              font-bold
              mb-5
              text-yellow-400
              text-center
            ">
              تواصل معنا
            </h3>


            <p className="
              text-gray-300
              text-center
              mb-3
            ">
              📱 واتساب
            </p>


            <p className="
              text-white
              font-bold
              text-center
              mb-5
            ">
              01121440043
            </p>


            <a
              href="https://wa.me/201121440043"
              target="_blank"
              className="
              block
              bg-green-500
              text-center
              py-3
              rounded-xl
              font-bold
              hover:bg-green-400
              transition
              "
            >
              ابدأ محادثة واتساب
            </a>


          </div>




          {/* السوشيال */}
          <div className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            h-full
          ">

            <h3 className="
              text-xl
              font-bold
              mb-5
              text-yellow-400
              text-center
            ">
              تابع الأكاديمية
            </h3>


            <div className="
              flex
              flex-col
              gap-4
            ">


              <a
                href="https://www.facebook.com/MOHAMMED.YOUSEF11"
                target="_blank"
                className="
                bg-blue-600
                py-3
                rounded-xl
                text-center
                font-bold
                hover:bg-blue-500
                transition
                "
              >
                Facebook
              </a>



              <a
                href="#"
                className="
                bg-red-600
                py-3
                rounded-xl
                text-center
                font-bold
                "
              >
                YouTube
              </a>



              <a
                href="#"
                className="
                bg-pink-600
                py-3
                rounded-xl
                text-center
                font-bold
                "
              >
                Instagram
              </a>


            </div>


          </div>


        </div>





        <div className="
          border-t
          border-white/10
          mt-12
          pt-6
          text-center
          text-gray-400
        ">

          © 2026 أكاديمية مستر محمد يوسف 🎓
          <br />
          جميع الحقوق محفوظة

        </div>


      </div>

    </footer>
  );
}