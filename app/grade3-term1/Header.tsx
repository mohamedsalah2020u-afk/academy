import Link from "next/link";
import { supabase } from "@/app/lib/supabase";


export default async function Grade3Term1() {


  const { data: units } = await supabase
    .from("units")
    .select("*")
    .eq("grade", "الصف الثالث الإعدادي")
    .order("order", { ascending: true });



  return (

    <main className="min-h-screen bg-gray-50 py-16">


      <div className="container mx-auto px-6">


        {/* العنوان */}

        <div className="text-center mb-14">

          <h1 className="text-5xl font-bold text-blue-900 mb-5">
            📕 الصف الثالث الإعدادي
          </h1>


          <p className="text-xl text-gray-600">
            اختر الوحدة ثم ابدأ مشاهدة الدروس
          </p>

        </div>





        <div className="space-y-10">



          {units?.map(async (unit) => {



            const { data: lessons } = await supabase
              .from("lessons")
              .select("*")
              .eq("unit_id", unit.id)
              .order("lesson_order", {
                ascending:true
              });



            return (

              <div
                key={unit.id}
                className="bg-white rounded-3xl shadow-xl p-8"
              >


                {/* الوحدة */}

                <h2 className="text-3xl font-bold text-blue-900 mb-6">

                  📖 {unit.title}

                </h2>




                <div className="grid md:grid-cols-2 gap-5">


                  {lessons?.map((lesson)=>(


                    <Link
                      key={lesson.id}
                      href={`/lesson/${lesson.id}`}
                    >


                      <div
                        className="
                        border
                        rounded-2xl
                        p-5
                        hover:shadow-lg
                        hover:bg-blue-50
                        transition
                        cursor-pointer
                        "
                      >


                        <h3 className="text-xl font-bold text-gray-800">

                          📘 {lesson.title}

                        </h3>


                        <p className="text-gray-500 mt-2">

                          اضغط لبدء الدرس

                        </p>


                      </div>


                    </Link>


                  ))}



                </div>



              </div>

            )



          })}




        </div>



      </div>


    </main>

  );

}