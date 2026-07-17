export default function Features() {
  const features = [
    {
      icon: "📚",
      title: "مناهج كاملة",
      description:
        "شرح دروس التاريخ والدراسات الاجتماعية بطريقة مبسطة ومنظمة لجميع المراحل.",
    },

    {
      icon: "📝",
      title: "اختبارات إلكترونية",
      description:
        "اختبارات متنوعة تساعد الطالب على قياس مستواه بعد كل درس.",
    },

    {
      icon: "🎓",
      title: "متابعة الطالب",
      description:
        "متابعة مستمرة لمستوى الطالب وتحديد نقاط القوة والتطوير.",
    },
  ];


  return (
    <section
      dir="rtl"
      className="
      bg-blue-950
      py-20
      px-6
      "
    >

      <div className="max-w-7xl mx-auto">


        <div className="text-center mb-14">

          <h2
            className="
            text-3xl
            md:text-5xl
            font-black
            text-white
            mb-5
            "
          >
            لماذا تختار أكاديمية مستر محمد يوسف؟
          </h2>


          <p
            className="
            text-blue-200
            text-lg
            "
          >
            تجربة تعليمية متكاملة تساعد الطالب على التفوق
          </p>

        </div>



        <div
          className="
          grid
          md:grid-cols-3
          gap-8
          "
        >

          {features.map((item, index) => (

            <div
              key={index}
              className="
              rounded-3xl
              border
              border-white/20
              bg-white/10
              p-8
              text-center
              backdrop-blur-xl
              shadow-xl
              transition
              hover:-translate-y-3
              "
            >

              <div className="text-5xl mb-6">
                {item.icon}
              </div>


              <h3
                className="
                text-2xl
                font-black
                text-yellow-400
                mb-4
                "
              >
                {item.title}
              </h3>


              <p
                className="
                text-white
                leading-loose
                "
              >
                {item.description}
              </p>


            </div>

          ))}

        </div>


      </div>


    </section>
  );
}