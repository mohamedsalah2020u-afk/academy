import Link from "next/link";

export default function Secondary2Page() {
  return (
    <main className="min-h-screen bg-[#07182F] text-white flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-6xl">

        <h1 className="text-center text-5xl font-black mb-6">
          الصف الثاني الثانوي
        </h1>

        <p className="text-center text-white/60 text-xl mb-16">
          اختر النظام الدراسي
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          <Link
            href="/curriculum/sec-2"
            className="group rounded-3xl border border-yellow-500/30 bg-[#0B2347] p-10 hover:border-yellow-400 hover:-translate-y-2 transition-all duration-300"
          >
            <span className="inline-block rounded-full bg-yellow-500/10 border border-yellow-500/30 px-4 py-2 text-yellow-400 font-bold">
              الثانوية العامة
            </span>

            <h2 className="mt-8 text-4xl font-black">
              تاريخ عام
            </h2>

            <p className="mt-5 text-white/70 leading-8">
              شرح الدروس، الواجبات، الاختبارات والمراجعات الخاصة بمنهج
              التاريخ للصف الثاني الثانوي (عام).
            </p>

            <div className="mt-10 text-yellow-400 font-bold text-lg">
              الدخول إلى المنهج ←
            </div>
          </Link>

          <Link
            href="/curriculum/sec-2-bac"
            className="group rounded-3xl border border-emerald-500/30 bg-[#0B2347] p-10 hover:border-emerald-400 hover:-translate-y-2 transition-all duration-300"
          >
            <span className="inline-block rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-2 text-emerald-400 font-bold">
              نظام البكالوريا
            </span>

            <h2 className="mt-8 text-4xl font-black">
              تاريخ (بكالوريا)
            </h2>

            <p className="mt-5 text-white/70 leading-8">
              شرح الدروس، الواجبات، الاختبارات والمراجعات الخاصة بمنهج
              التاريخ بنظام البكالوريا.
            </p>

            <div className="mt-10 text-emerald-400 font-bold text-lg">
              الدخول إلى المنهج ←
            </div>
          </Link>

        </div>

      </div>
    </main>
  );
}