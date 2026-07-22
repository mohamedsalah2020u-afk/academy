import Image from "next/image";
import Link from "next/link";

const navItems = [
  { title: "الرئيسية", href: "/", active: true },
  { title: "المناهج", href: "/curriculum", active: false },
  { title: "الامتحانات", href: "/quizzes", active: false },
  { title: "عن الأستاذ", href: "/about", active: false },
  { title: "تواصل معنا", href: "/contact", active: false },
];

export default function Header() {
  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-white/10 bg-[#081A38]/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">

          <Image
            src="/images/teacher.png"
            alt="مستر محمد يوسف"
            width={50}
            height={50}
            className="rounded-full border-2 border-[#D4AF37]"
          />

          <div>

            <h1 className="text-lg font-black text-white">
              أكاديمية مستر محمد يوسف
            </h1>

            <div className="mt-1 flex items-center gap-2 text-[11px] text-white/70">

              <span className="text-[#D4AF37]">
                التاريخ والدراسات الاجتماعية
              </span>

              <span>•</span>

              <span>مدرسة لوكس سكول الخاصة</span>

            </div>

          </div>

        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">

          {navItems.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group relative py-2 text-[15px] font-bold text-white/90 transition hover:text-white"
            >
              {item.title}

              <span
                className={`absolute -bottom-[18px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#D4AF37] transition-all duration-300 ${
                  item.active
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}

        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          <div className="relative hidden md:block">

            <input
              placeholder="ابحث عن درس..."
              className="
                h-10
                w-52
                rounded-full
                border
                border-white/10
                bg-white/95
                px-5
                pr-10
                text-sm
                outline-none
                transition-all
                duration-300
                focus:w-64
                focus:border-[#D4AF37]
              "
            />

            <svg
              className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>

          </div>

          <Link
            href="/login"
            className="
              rounded-full
              bg-[#D4AF37]
              px-6
              py-2.5
              text-sm
              font-black
              text-[#081A38]
              transition-all
              duration-300
              hover:bg-[#E9C96D]
              hover:shadow-[0_0_20px_rgba(212,175,55,.35)]
            "
          >
            دخول
          </Link>

        </div>

      </div>
    </header>
  );
}