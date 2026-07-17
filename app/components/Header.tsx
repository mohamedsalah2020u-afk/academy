import Image from "next/image";

export default function Header() {
  return (
    <header 
      dir="rtl"
      className="sticky top-0 z-50 bg-blue-950/90 backdrop-blur-md border-b border-white/10 shadow-xl"
    >

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">


        {/* الشعار */}
        <div className="flex items-center gap-4">

          <div className="relative">

            <Image
              src="/images/teacher.png"
              alt="مستر محمد يوسف"
              width={70}
              height={70}
              className="rounded-full border-4 border-yellow-400 shadow-lg"
            />

          </div>


          <div>

            <h1 className="text-2xl font-extrabold text-white">
              أكاديمية مستر محمد يوسف
            </h1>

            <p className="text-sm text-yellow-400 font-semibold">
              التاريخ والدراسات الاجتماعية
            </p>

          </div>

        </div>



        {/* القائمة */}
        <nav className="flex gap-7 font-semibold text-white">


          <a 
            href="/"
            className="hover:text-yellow-400 transition duration-300"
          >
            الرئيسية
          </a>


          <a 
            href="/curriculum"
            className="hover:text-yellow-400 transition duration-300"
          >
            المناهج
          </a>


          <a 
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            الامتحانات
          </a>


          <a 
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            عن الأستاذ
          </a>


          <a 
            href="#"
            className="hover:text-yellow-400 transition duration-300"
          >
            تواصل معنا
          </a>


        </nav>



        {/* البحث والدخول */}

        <div className="flex items-center gap-3">


          <div className="relative">

            <input
              type="text"
              placeholder="ابحث عن درس..."
              className="
              bg-white/95
              text-black
              rounded-full
              px-5
              py-2
              w-56
              outline-none
              shadow-md
              "
            />

          </div>



          <button
            className="
            bg-yellow-400
            text-blue-950
            px-6
            py-2
            rounded-full
            font-bold
            hover:bg-yellow-300
            transition
            shadow-lg
            "
          >
            دخول
          </button>


        </div>


      </div>

    </header>
  );
}