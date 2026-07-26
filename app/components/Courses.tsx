import Link from "next/link";

const preparatory = [
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø£ÙˆÙ„ Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ÙŠ",
    subtitle: "Ø§Ù„Ø¯Ø±Ø§Ø³Ø§Øª Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©",
    href: "/curriculum/prep-1",
  },
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø«Ø§Ù†ÙŠ Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ÙŠ",
    subtitle: "Ø§Ù„Ø¯Ø±Ø§Ø³Ø§Øª Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©",
    href: "/curriculum/prep-2",
  },
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø«Ø§Ù„Ø« Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ÙŠ",
    subtitle: "Ø§Ù„Ø¯Ø±Ø§Ø³Ø§Øª Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©",
    href: "/curriculum/prep-3",
  },
];

const secondary = [
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø£ÙˆÙ„ Ø§Ù„Ø«Ø§Ù†ÙˆÙŠ",
    subtitle: "Ø¹Ø§Ù… â€¢ Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§",
    href: "/curriculum/sec-1",
  },
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø«Ø§Ù†ÙŠ Ø§Ù„Ø«Ø§Ù†ÙˆÙŠ",
    subtitle: "Ø¹Ø§Ù… â€¢ Ø¨ÙƒØ§Ù„ÙˆØ±ÙŠØ§",
    href: "/curriculum/secondary-2",
  },
  {
    title: "Ø§Ù„ØµÙ Ø§Ù„Ø«Ø§Ù„Ø« Ø§Ù„Ø«Ø§Ù†ÙˆÙŠ",
    subtitle: "Ø§Ù„Ø«Ø§Ù†ÙˆÙŠØ© Ø§Ù„Ø¹Ø§Ù…Ø©",
    href: "/curriculum/sec-3",
  },
];

export default function Courses() {
  return (
    <section className="relative overflow-hidden bg-[#07182F] py-24">
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#D4AF37]/10 blur-[140px]" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-700/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            Ø§Ø¨Ø¯Ø£ Ø±Ø­Ù„ØªÙƒ Ø§Ù„ØªØ¹Ù„ÙŠÙ…ÙŠØ©
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
            Ø§Ø®ØªØ± Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø§Ù„Ø¯Ø±Ø§Ø³ÙŠØ©
          </h2>

          <p className="mx-auto mt-5 max-w-4xl whitespace-nowrap text-lg font-medium text-white/60">
            Ø¬Ù…ÙŠØ¹ Ø§Ù„Ù…Ù†Ø§Ù‡Ø¬ØŒ Ø§Ù„Ø¯Ø±ÙˆØ³ØŒ Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø§Øª ÙˆØ§Ù„Ø§Ø®ØªØ¨Ø§Ø±Ø§Øª ÙÙŠ ØªØ¬Ø±Ø¨Ø© Ù…ØµÙ…Ù…Ø© Ù„ØªÙƒÙˆÙ† Ø¨Ø³ÙŠØ·Ø© ÙˆØ³Ø±ÙŠØ¹Ø© ÙˆØ±Ø§Ù‚ÙŠØ©.
          </p>
        </div>

        {/* Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ÙŠØ© */}

        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-3xl font-black text-[#E7C76A]">
              Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø§Ù„Ø¥Ø¹Ø¯Ø§Ø¯ÙŠØ©
            </h3>

            <span className="text-sm text-white/40">
              3 ØµÙÙˆÙ
            </span>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4">
            {preparatory.map((item, index) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative h-[290px] min-w-[360px] overflow-hidden rounded-[32px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#13356C] via-[#0B2347] to-[#07182F] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_30px_60px_rgba(212,175,55,.18)]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,.08),transparent_45%)]" />

                <div className="absolute -bottom-8 -left-3 text-[180px] font-black leading-none text-white/5">
                  {index + 1}
                </div>

                <span className="relative inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1 text-xs font-bold text-[#E7C76A]">
                  Ø§Ù„Ø¯Ø±Ø§Ø³Ø§Øª Ø§Ù„Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©
                </span>

                <h4 className="relative mt-8 text-3xl font-black text-white">
                  {item.title}
                </h4>

                <p className="relative mt-5 whitespace-nowrap text-base font-semibold text-white/70">
                  Ù…Ø­ØªÙˆÙ‰ ÙƒØ§Ù…Ù„ ÙŠØ´Ù…Ù„ Ø§Ù„Ø¯Ø±ÙˆØ³ ÙˆØ§Ù„ÙˆØ§Ø¬Ø¨Ø§Øª ÙˆØ§Ù„Ø§Ø®ØªØ¨Ø§Ø±Ø§Øª
                </p>

                <div className="absolute bottom-8 right-8 flex flex-col items-start gap-3">
                  <span className="text-base font-bold text-white">
                    Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù†Ù‡Ø¬
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#D4AF37] transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#07182F]">
                    â†’
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø§Ù„Ø«Ø§Ù†ÙˆÙŠØ© */}

        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="text-3xl font-black text-[#E7C76A]">
              Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø§Ù„Ø«Ø§Ù†ÙˆÙŠØ©
            </h3>

            <span className="text-sm text-white/40">
              3 ØµÙÙˆÙ
            </span>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-4">
            {secondary.map((item, index) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative h-[290px] min-w-[360px] overflow-hidden rounded-[32px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#102A57] via-[#0B2347] to-[#07182F] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_30px_60px_rgba(212,175,55,.18)]"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,.08),transparent_45%)]" />

                <div className="absolute -bottom-8 -left-3 text-[180px] font-black leading-none text-white/5">
                  {index + 1}
                </div>

                <span className="relative inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1 text-xs font-bold text-[#E7C76A]">
                  {item.subtitle}
                </span>

                <h4 className="relative mt-8 text-3xl font-black text-white">
                  {item.title}
                </h4>

                <p className="relative mt-5 whitespace-nowrap text-base font-semibold text-white/70">
                  Ø´Ø±Ø­ ÙƒØ§Ù…Ù„ØŒ Ø§Ø®ØªØ¨Ø§Ø±Ø§ØªØŒ Ù…Ø±Ø§Ø¬Ø¹Ø§Øª ÙˆØ¯Ø¹Ù… Ù…Ø³ØªÙ…Ø±
                </p>

                <div className="absolute bottom-8 right-8 flex flex-col items-start gap-3">
                  <span className="text-base font-bold text-white">
                    Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù†Ù‡Ø¬
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#D4AF37] transition-all duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#07182F]">
                    â†’
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø§Øª Ø§Ù„Ù†Ù‡Ø§Ø¦ÙŠØ© */}

        <div className="mt-24">
          <Link
            href="/curriculum/reviews"
            className="group relative block overflow-hidden rounded-[36px] border border-[#D4AF37]/30 bg-gradient-to-r from-[#0B2347] via-[#143B75] to-[#0B2347] p-10 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_35px_70px_rgba(212,175,55,.2)]"
          >
            <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

            <span className="relative inline-flex rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold tracking-wide text-[#E7C76A]">
              Ø§Ø³ØªØ¹Ø¯Ø§Ø¯ ÙƒØ§Ù…Ù„ Ù„Ù„Ø§Ù…ØªØ­Ø§Ù†Ø§Øª
            </span>

            <h3 className="relative mt-6 text-4xl font-black text-white md:text-5xl">
              Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø§Øª Ø§Ù„Ù†Ù‡Ø§Ø¦ÙŠØ©
            </h3>

            <p className="relative mt-5 max-w-2xl text-lg leading-8 text-white/70">
              Ù…Ø±Ø§Ø¬Ø¹Ø§Øª Ø´Ø§Ù…Ù„Ø©ØŒ Ø¨Ù†Ùƒ Ø£Ø³Ø¦Ù„Ø©ØŒ ØªØ¯Ø±ÙŠØ¨Ø§Øª Ù…ÙƒØ«ÙØ©ØŒ ÙˆÙ„ÙŠØ§Ù„ÙŠ Ø§Ù„Ø§Ù…ØªØ­Ø§Ù† Ù„Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ø£ÙØ¶Ù„ Ø£Ø¯Ø§Ø¡.
            </p>

            <div className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-7 py-3 font-bold text-[#07182F] transition-all duration-300 group-hover:gap-5">
              Ø§Ø¨Ø¯Ø£ Ø§Ù„Ù…Ø±Ø§Ø¬Ø¹Ø©
              <span>â†’</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
