import Link from "next/link";
import { supabase } from "@/app/lib/supabase";

const gradesMap = {
  "prep-1": { stage: "إعدادي", grade: "الأول", track: "عام", title: "الصف الأول الإعدادي" },
  "prep-2": { stage: "إعدادي", grade: "الثاني", track: "عام", title: "الصف الثاني الإعدادي" },
  "prep-3": { stage: "إعدادي", grade: "الثالث", track: "عام", title: "الصف الثالث الإعدادي" },
  "sec-1": { stage: "ثانوي", grade: "الأول", track: "عام", title: "الصف الأول الثانوي" },
  "sec-2": { stage: "ثانوي", grade: "الثاني", track: "عام", title: "الصف الثاني الثانوي - تاريخ (عام)" },
  "sec-2-bac": { stage: "ثانوي", grade: "الثاني", track: "بكالوريا", title: "الصف الثاني الثانوي - تاريخ (بكالوريا)" },
  "sec-3": { stage: "ثانوي", grade: "الثالث", track: "عام", title: "الصف الثالث الثانوي" },
};

export default async function CurriculumPage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade } = await params;

  const info = gradesMap[grade as keyof typeof gradesMap];

  if (!info) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07182F] text-white">
        <h1 className="text-2xl">عفواً، هذا المنهج غير موجود حالياً</h1>
      </div>
    );
  }

  const { data: units } = await supabase
    .from("units")
    .select("*")
    .eq("stage", info.stage)
    .eq("grade", info.grade)
    .eq("track", info.track)
    .order("order", { ascending: true });

  const term1 = units?.filter((u: any) => u.term === "الأول") ?? [];
  const term2 = units?.filter((u: any) => u.term === "الثاني") ?? [];
  const noTerm = units?.filter((u: any) => !u.term) ?? [];

  const renderUnits = (list: any[]) => (
    <div className="grid gap-4 md:grid-cols-2 mb-12">
      {list.map((unit: any) => (
        <Link
          key={unit.id}
          href={`/unit/${unit.id}`}
          className="rounded-xl bg-[#0B2347] p-6 hover:border hover:border-yellow-400"
        >
          {unit.title}
        </Link>
      ))}
    </div>
  );

  return (
    <main className="min-h-screen bg-[#07182F] text-white p-8">
      <h1 className="text-4xl font-black mb-10 text-center">{info.title}</h1>

      {term1.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">الترم الأول</h2>
          {renderUnits(term1)}
        </>
      )}

      {term2.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">الترم الثاني</h2>
          {renderUnits(term2)}
        </>
      )}

      {noTerm.length > 0 && (
        <>
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">محتويات المنهج</h2>
          {renderUnits(noTerm)}
        </>
      )}

      {term1.length === 0 && term2.length === 0 && noTerm.length === 0 && (
        <p className="text-center text-white/50 text-lg">
          قريباً سيتم إضافة وحدات هذا المنهج
        </p>
      )}
    </main>
  );
}