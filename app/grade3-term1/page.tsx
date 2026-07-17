export default function Grade3Term1() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-800 text-white px-10 py-16">

      <h1 className="text-5xl font-extrabold text-center">
        📘 الصف الثالث الإعدادي
      </h1>

      <p className="text-center text-3xl mt-6 text-yellow-400">
        📚 الترم الأول
      </p>


      <p className="text-center text-xl mt-5 text-gray-200">
        اختر الوحدة التي تريد دراستها
      </p>



      <div className="grid md:grid-cols-2 gap-10 mt-16">


        <div className="bg-white/10 rounded-3xl p-10 text-center hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-yellow-400">
            📖 الوحدة الأولى
          </h2>

          <p className="mt-5 text-xl">
            دروس الوحدة الأولى
          </p>

          <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
            دخول الوحدة
          </button>

        </div>



        <div className="bg-white/10 rounded-3xl p-10 text-center hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-yellow-400">
            📖 الوحدة الثانية
          </h2>

          <p className="mt-5 text-xl">
            دروس الوحدة الثانية
          </p>

          <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
            دخول الوحدة
          </button>

        </div>



        <div className="bg-white/10 rounded-3xl p-10 text-center hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-yellow-400">
            📖 الوحدة الثالثة
          </h2>

          <p className="mt-5 text-xl">
            دروس الوحدة الثالثة
          </p>

          <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
            دخول الوحدة
          </button>

        </div>



        <div className="bg-white/10 rounded-3xl p-10 text-center hover:scale-105 transition">

          <h2 className="text-3xl font-bold text-yellow-400">
            📖 الوحدة الرابعة
          </h2>

          <p className="mt-5 text-xl">
            دروس الوحدة الرابعة
          </p>

          <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
            دخول الوحدة
          </button>

        </div>


      </div>


    </main>
  );
}