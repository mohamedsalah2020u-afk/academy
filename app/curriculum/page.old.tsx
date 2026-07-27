"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";


export default function CurriculumPage() {

  const [student, setStudent] = useState<any>(null);
  const [units, setUnits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    const user = localStorage.getItem("student");


    if (user) {

      const data = JSON.parse(user);

      setStudent(data);

      loadUnits(data.grade);

    } else {

      setLoading(false);

    }


  }, []);





  async function loadUnits(grade: string) {


    // جلب الوحدات الخاصة بالصف
    const { data: unitsData, error: unitsError } = await supabase
      .from("units")
      .select("*")
      .eq("grade", grade)
      .order("order", { ascending: true });



    // جلب الدروس الخاصة بالصف
    const { data: lessonsData, error: lessonsError } = await supabase
      .from("lessons")
      .select("*")
      .eq("grade", grade);



    if (unitsError || lessonsError) {

      console.log("Error loading curriculum");

      setLoading(false);

      return;

    }





    // ربط الدروس بالوحدات
    const finalUnits = unitsData?.map((unit:any) => ({


      ...unit,


      lessons:
        lessonsData?.filter(
          (lesson:any) =>
            lesson.unit === unit.title
        ) || []



    })) || [];



    setUnits(finalUnits);


    setLoading(false);

  }







  if (loading) {

    return (

      <div className="min-h-screen flex items-center justify-center text-2xl">

        جاري تحميل المنهج...

      </div>

    );

  }







  if (!student) {


    return (

      <main className="min-h-screen flex items-center justify-center">


        <div className="text-center">


          <h1 className="text-3xl font-bold mb-5">

            يجب تسجيل الدخول أولاً

          </h1>



          <Link
            href="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-full"
          >

            تسجيل الدخول

          </Link>



        </div>


      </main>

    );


  }








  return (


    <main className="min-h-screen bg-gray-50 py-16">


      <div className="container mx-auto px-6">



        <h1 className="text-4xl font-bold text-center text-blue-900 mb-4">


          📚 منهج {student.grade}


        </h1>




        <p className="text-center text-gray-600 text-xl mb-12">


          أهلاً يا {student.name} 👨‍🎓


        </p>







        <div className="space-y-8">



          {units.map((unit:any)=>(



            <div

              key={unit.id}

              className="bg-white rounded-3xl shadow-xl p-8"

            >




              <h2 className="text-3xl font-bold text-blue-900 mb-6">


                📖 {unit.title}


              </h2>






              <div className="space-y-4">



                {unit.lessons.length > 0 ? (



                  unit.lessons.map((lesson:any)=>(



                    <Link

                      key={lesson.id}

                      href={`/lesson/${lesson.id}`}

                    >



                      <div

                        className="bg-gray-100 p-5 rounded-2xl hover:bg-blue-100 transition"

                      >



                        <h3 className="text-xl font-bold">


                          📘 {lesson.title}


                        </h3>



                      </div>



                    </Link>



                  ))



                ) : (



                  <p className="text-gray-500">

                    لا توجد دروس متاحة حالياً

                  </p>



                )}




              </div>




            </div>



          ))}



        </div>





      </div>



    </main>


  );


}