export default function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-6 bg-blue-950 text-white border-b border-white/20">

      <h1 className="text-2xl font-bold">
        🎓 أكاديمية مستر محمد يوسف
      </h1>


      <nav className="flex gap-8 text-lg">

        <a
          href="/"
          className="hover:text-yellow-400 transition"
        >
          🏠 الرئيسية
        </a>


        <a
          href="/curriculum"
          className="hover:text-yellow-400 transition"
        >
          📚 المناهج
        </a>


        <a
          href="/exams"
          className="hover:text-yellow-400 transition"
        >
          📝 الامتحانات
        </a>


        <a
          href="/about"
          className="hover:text-yellow-400 transition"
        >
          👨‍🏫 عن الأستاذ
        </a>


        <a
          href="/contact"
          className="hover:text-yellow-400 transition"
        >
          📞 تواصل معنا
        </a>


      </nav>


    </header>
  );
}