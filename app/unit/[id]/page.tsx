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
  const { data: unit } = await supabase
    .from("units")
    .select("*")
    .eq("id", unitId)
    .single();



  // جلب دروس الوحدة
  const { data: lessons, error } = await supabase
    .from("lessons")
    .select("*")
    .eq("unit_id", unitId)
    .order("lesson_order", { ascending: true });



  if (error) {
    console.log(error);
  }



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
                {lesson.description}
              </p>



              <Link href={`/lesson/${lesson.id}`}>


                <button className="mt-6 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold">
                  دخول الدرس
                </button>


              </Link>



            </div>


          ))



        ) : (


          <div className="col-span-2 text-center text-2xl text-yellow-300">
            لا توجد دروس لهذه الوحدة
          </div>


        )}



      </div>



    </main>

  );
}