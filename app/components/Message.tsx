export default function Message() {
  return (
    <section className="relative -mt-14 z-30 px-6 pb-20">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[30px] border border-[#D4AF37]/30 bg-[#0B2347]/95 p-8 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-xl md:p-12">

          {/* Decorative Glow */}
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[100px]" />
          <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#0F4FA8]/15 blur-[100px]" />

          {/* Header */}
          <div className="relative text-center">

            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold tracking-[0.25em] text-[#E7C76A]">
              كلمة من الأستاذ
            </span>

            <h2 className="mt-6 text-3xl font-black text-white md:text-4xl">
              رسالة إلى أبنائي الطلاب
            </h2>

            <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          </div>

          {/* Message */}
          <div className="relative mx-auto mt-8 max-w-3xl">

            <p className="text-center text-lg leading-10 text-white/90 md:text-xl">
              أنشأت هذه الأكاديمية لأقدم لكم العلم بأسلوب واضح وميسر،
              وأبذل فيها كل ما أستطيع حتى تصل المعلومة إليكم بسهولة،
              وأسأل الله أن يجعل هذا العمل نافعًا لكم في دنياكم وآخرتكم.
            </p>

          </div>

          {/* Closing */}
          <div className="relative mt-10">

            <div className="mx-auto max-w-2xl rounded-2xl border border-[#D4AF37]/25 bg-[#081A38]/70 px-6 py-8 text-center">

              <p className="text-2xl font-black leading-10 text-[#E7C76A] md:text-3xl">
                إن رأيت مني خيرًا أو انتفعت بما أقدمه،
                <br />
                <br />
                فلا تنسَ والدي من صالح دعائك.
              </p>

            </div>

          </div>

          {/* Signature */}
          <div className="relative mt-10 text-center">

            <div className="mx-auto mb-4 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />

            <h3 className="text-xl font-black text-white">
              مستر محمد يوسف
            </h3>

            <p className="mt-2 text-sm tracking-wide text-[#E7C76A]">
              مدرس التاريخ والدراسات الاجتماعية
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}