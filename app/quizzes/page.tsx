import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

export default async function QuizzesPage() {
  const { data: quizRows } = await supabase
    .from("quizzes")
    .select("lesson_id");

  const lessonIds = [
    ...new Set((quizRows ?? []).map((q: any) => q.lesson_id)),
  ];

  let lessons: any[] = [];

  if (lessonIds.length > 0) {
    const { data } = await supabase
      .from("lessons")
      .select("id,title,grade")
      .in("id", lessonIds)
      .order("grade")
      .order("lesson_order");

    lessons = data ?? [];
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#07182F] py-20 px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm font-bold text-[#E7C76A]">
            الاختبارات
          </span>

          <h1 className="mt-6 text-4xl font-black text-white">
            الاختبارات الإلكترونية
          </h1>

          <p className="mt-5 text-lg text-white/60">
            اختر الدرس الذي تريد حل الاختبار الخاص به.
          </p>
        </div>

        {lessons.length === 0 ? (
          <div className="rounded-3xl border border-[#D4AF37]/20 bg-white/5 p-12 text-center text-white">
            <h2 className="text-2xl font-black">
              لا توجد اختبارات متاحة حالياً
            </h2>

            <p className="mt-4 text-white/60">
              سيتم إضافة الاختبارات قريبًا.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <Link
                key={lesson.id}
                href={`/quiz/${lesson.id}`}
                className="rounded-3xl border border-[#D4AF37]/20 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#D4AF37]"
              >
                <div className="text-4xl">📝</div>

                <h2 className="mt-5 text-2xl font-black text-white">
                  {lesson.title}
                </h2>

                <p className="mt-3 text-white/60">
                  {lesson.grade}
                </p>

                <div className="mt-8 inline-flex rounded-full bg-[#D4AF37] px-5 py-2 font-bold text-[#07182F]">
                  ابدأ الاختبار
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}