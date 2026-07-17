import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      dir="rtl"
      className="relative min-h-screen overflow-hidden px-6"
    >

      {/* الخلفية */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-bg.png')",
        }}
      />

      {/* طبقة شفافة */}
      <div className="absolute inset-0 bg-blue-950/70" />


      {/* الإضاءة */}
      <div
        className="
        absolute
        -left-20
        top-20
        h-96
        w-96
        rounded-full
        bg-yellow-400/30
        blur-[120px]
        "
      />

      <div
        className="
        absolute
        -right-20
        bottom-20
        h-96
        w-96
        rounded-full
        bg-cyan-400/20
        blur-[120px]
        "
      />


      <div
        className="
        relative
        z-20
        mx-auto
        flex
        min-h-screen
        max-w-7xl
        flex-col
        items-center
        justify-center
        gap-16
        md:flex-row
        "
      >


        {/* الكلام */}
        <div
          className="
          text-center
          text-white
          md:w-1/2
          md:text-right
          "
        >

          <div
            className="
            mb-8
            inline-flex
            rounded-full
            border
            border-white/30
            bg-white/10
            px-6
            py-3
            text-sm
            font-bold
            text-yellow-300
            backdrop-blur-xl
            "
          >
            🎓 منصة تعليمية متكاملة
          </div>


          <h1 className="mb-8">

            <span
              className="
              block
              whitespace-nowrap
              text-3xl
              font-black
              md:text-5xl
              "
            >
              أكاديمية مستر محمد يوسف
            </span>


            <span
              className="
              mt-4
              block
              text-xl
              font-bold
              text-yellow-400
              md:text-3xl
              "
            >
              طريقك للتفوق يبدأ من هنا
            </span>

          </h1>


          <p
            className="
            mb-10
            text-lg
            leading-loose
            text-blue-100
            md:text-xl
            "
          >
            تعلم التاريخ والدراسات الاجتماعية
            <br />
            شرح مبسط • مراجعات قوية • اختبارات شاملة
          </p>



          <div
            className="
            flex
            flex-wrap
            justify-center
            gap-5
            md:justify-start
            "
          >

            <Link
              href="/curriculum"
              className="
              rounded-full
              bg-yellow-400
              px-8
              py-4
              font-black
              text-blue-950
              shadow-xl
              transition
              hover:-translate-y-2
              "
            >
              🚀 ابدأ رحلتك
            </Link>


            <Link
              href="/curriculum"
              className="
              rounded-full
              border
              border-white/40
              bg-white/10
              px-8
              py-4
              font-black
              text-white
              backdrop-blur-xl
              transition
              hover:-translate-y-2
              "
            >
              📚 شاهد المناهج
            </Link>


          </div>




          {/* الإحصائيات */}
          <div
            className="
            mt-14
            grid
            grid-cols-3
            gap-4
            "
          >

            <Stat
              number="+100"
              text="📚 درس تعليمي"
            />


            <Stat
              number="+300"
              text="📝 اختبار ومراجعة"
            />


            <Stat
              number="🎓"
              text="إعدادي وثانوي وبكالوريا"
            />


          </div>


        </div>





        {/* الصورة */}
        <div className="relative">


          <div
            className="
            absolute
            inset-[-50px]
            rounded-full
            bg-yellow-400/40
            blur-[90px]
            animate-pulse
            "
          />


          <div
            className="
            relative
            rounded-full
            border
            border-white/20
            bg-white/10
            p-5
            backdrop-blur-2xl
            shadow-2xl
            "
          >


            <div
              className="
              rounded-full
              border-4
              border-yellow-400
              p-3
              shadow-[0_0_60px_rgba(250,204,21,0.8)]
              "
            >


              <Image
                src="/images/teacher.png"
                alt="مستر محمد يوسف"
                width={430}
                height={430}
                priority
                className="rounded-full object-cover"
              />


            </div>


          </div>


        </div>


      </div>


    </section>
  );
}




function Stat({
  number,
  text,
}: {
  number: string;
  text: string;
}) {

  return (
    <div
      className="
      rounded-3xl
      border
      border-white/20
      bg-white/10
      p-5
      backdrop-blur-2xl
      shadow-xl
      transition
      hover:-translate-y-3
      "
    >

      <h3
        className="
        text-3xl
        font-black
        text-yellow-400
        "
      >
        {number}
      </h3>


      <p className="mt-2 text-white">
        {text}
      </p>


    </div>
  );
}