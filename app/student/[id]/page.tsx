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





  const { data: lessons } = await supabase
    .from("lessons")
    .select("*")
    .order("id");





  const { data: progress } = await supabase
    .from("student_progress")
    .select("*")
    .eq("student_id", id);





  const completedIds =
    progress?.map(
      (item)=>item.lesson_id
    ) || [];





  const completedCount =
    completedIds.length;





  const lessonsCount =
    lessons?.length || 0;





  const percentage =
    lessonsCount > 0
    ?
    Math.round(
      (completedCount / lessonsCount) * 100
    )
    :
    0;





  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-8"
    >



      <div className="mx-auto max-w-6xl">





        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">


          <h1 className="text-3xl font-black text-center mb-8">

            👨‍🎓 ملف الطالب

          </h1>




          <div className="grid md:grid-cols-3 gap-5 text-lg">


            <div className="bg-blue-50 rounded-2xl p-5">

              <b>الاسم:</b>

              <br/>

              {student.name}

            </div>



            <div className="bg-green-50 rounded-2xl p-5">

              <b>الصف:</b>

              <br/>

              {student.grade || "-"}

            </div>




            <div className="bg-purple-50 rounded-2xl p-5">

              <b>الهاتف:</b>

              <br/>

              {student.phone || "-"}

            </div>



          </div>


        </div>








        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">


          <h2 className="text-2xl font-black mb-6">

            📊 مستوى الطالب

          </h2>




          <div className="grid md:grid-cols-3 gap-5 text-center">



            <div className="bg-blue-100 rounded-2xl p-6">

              <h3 className="text-4xl font-black">

                {lessonsCount}

              </h3>

              <p>

                عدد الدروس

              </p>

            </div>





            <div className="bg-green-100 rounded-2xl p-6">

              <h3 className="text-4xl font-black">

                {completedCount}

              </h3>

              <p>

                الدروس المكتملة

              </p>

            </div>





            <div className="bg-yellow-100 rounded-2xl p-6">

              <h3 className="text-4xl font-black">

                {percentage}%

              </h3>

              <p>

                نسبة الإنجاز

              </p>

            </div>



          </div>




        </div>









        <div className="bg-white rounded-3xl shadow-xl p-8">


          <h2 className="text-2xl font-black mb-6">

            📚 متابعة الدروس

          </h2>





          <div className="space-y-4">



          {
            lessons?.map((lesson)=>(


              <div

              key={lesson.id}

              className="flex justify-between items-center bg-gray-50 rounded-2xl p-5"

              >


                <div>


                  <h3 className="font-bold text-lg">

                    {lesson.title}

                  </h3>


                  <p className="text-gray-500">

                    {lesson.grade}

                  </p>


                </div>





                {
                  completedIds.includes(lesson.id)

                  ?

                  <span className="bg-green-600 text-white px-5 py-2 rounded-full font-bold">

                    ✅ تم

                  </span>


                  :


                  <span className="bg-gray-300 px-5 py-2 rounded-full font-bold">

                    ⏳ لم يبدأ

                  </span>

                }




              </div>


            ))

          }



          </div>


        </div>




      </div>



    </main>

  );

}