import { supabase } from "@/app/lib/supabase";

export default async function StudentProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;

  const { data: student, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();


  if (error || !student) {
    return (
      <main className="p-10 text-center">
        الطالب غير موجود
      </main>
    );
  }


  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow">

        <h1 className="mb-8 text-center text-3xl font-bold">
          👨‍🎓 ملف الطالب
        </h1>


        <div className="space-y-4 text-lg">

          <p>
            <b>الاسم:</b> {student.name}
          </p>

          <p>
            <b>رقم الهاتف:</b> {student.phone || "غير مسجل"}
          </p>

          <p>
            <b>الصف الدراسي:</b> {student.grade || "غير مسجل"}
          </p>

        </div>

      </div>

    </main>
  );
}