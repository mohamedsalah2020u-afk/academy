import { supabase } from "@/app/lib/supabase";
import Link from "next/link";


export default async function Grade3Term1() {


  const { data: units, error } = await supabase
    .from("units")
    .select("*")
    .eq("grade", "الصف الثالث الإعدادي")
    .order("order", { ascending: true });



  if (error) {
    console.log("Supabase Error:", error);
  }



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


        {units && units.length > 0 ? (

          units.map((unit) => (

            <div
              key={unit.id}
              className="bg-white/10 rounded-3xl p-10 text-center hover:scale-105 transition"
            >


              <h2 className="text-3xl font-bold text-yellow-400">
                📖 {unit.title}
              </h2>


              <p className="mt-5 text-xl">
                دروس {unit.title}
              </p>



              <Link href={`/unit/${unit.id}`}>

                <button className="mt-8 bg-yellow-400 text-black px-8 py-3 rounded-xl font-bold hover:bg-yellow-300">
                  دخول الوحدة
                </button>

              </Link>


            </div>

          ))


        ) : (


          <div className="col-span-2 text-center text-2xl text-yellow-300">
            لا توجد وحدات موجودة
          </div>


        )}



      </div>


    </main>
  );
}