import { supabase } from "@/app/lib/supabase";
import Link from "next/link";

export default async function UnitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const unitId = Number(id);

  // جلب بيانات الوحدة
  const { data: unit, error: unitError } = await supabase
    .from("units")
    .select("*")
    .eq("id", unitId)
    .single();

  // جلب دروس الوحدة
  const { data: lessons, error: lessonsError } = await supabase
    .from("lessons")
    .select("*")
    .eq("unit_id", unitId)
    .order("lesson_order", { ascending: true });

  console.log("========== UNIT PAGE ==========");
  console.log("Unit ID:", unitId);
  console.log("Unit:", unit);
  console.log("Unit Error:", unitError);
  console.log("Lessons:", lessons);
  console.log("Lessons Error:", lessonsError);
  console.log("===============================");

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 to-blue-800 text-white px-10 py-16">
      <h1 className="text-5xl font-extrabold text-center">
        📖 {unit?.title}
      </h1>

      <p className="text-center text-2xl mt-5 text-yellow-400">
        دروس الوحدة
      </p>

      <div className="grid md:grid-cols-2 gap-10 mt-16">
        {lessons && lessons.length > 0 ? (
          lessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white/10 rounded-3xl p-8 hover:scale-105 transition"
            >
              <h2 className="text-2xl font-bold text-yellow-400">
                📚 {lesson.title}
              </h2>

              <p className="mt-4 text-gray-200">
                {lesson.description || "لا يوجد وصف لهذا الدرس."}
              </p>

              <Link href={`/lesson/${lesson.id}`}>
                <button className="mt-6 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
                  دخول الدرس
                </button>
              </Link>
            </div>
          ))
        ) : (
          <div className="col-span-2 rounded-xl bg-red-500/10 border border-red-500/30 p-8 text-center">
            <p className="text-2xl text-red-300 font-bold">
              لا توجد دروس لهذه الوحدة
            </p>

            <div className="mt-6 text-right text-sm text-gray-300">
              <p>Unit ID: {unitId}</p>
              <p>Lessons Count: {lessons?.length ?? 0}</p>
              <p>Lessons Error: {JSON.stringify(lessonsError)}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}