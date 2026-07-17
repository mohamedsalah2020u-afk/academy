"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";


export default function TeacherResultsPage() {


  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    getResults();

  }, []);




  async function getResults(){


    setLoading(true);



    const { data, error } = await supabase
      .from("results")
      .select(`
        id,
        score,
        total_questions,
        created_at,
        student_id,
        lesson_id
      `)
      .order("created_at", { ascending:false });



    if(error){

      console.log(error);

    } else {

      const finalResults = await Promise.all(

        (data || []).map(async (result)=>{


          const { data: student } = await supabase
            .from("students")
            .select("name")
            .eq("id", result.student_id)
            .single();



          const { data: lesson } = await supabase
            .from("lessons")
            .select("title")
            .eq("id", result.lesson_id)
            .single();



          return {

            ...result,

            student_name: student?.name || "غير معروف",

            lesson_title: lesson?.title || "غير معروف"

          };


        })

      );


      setResults(finalResults);

    }


    setLoading(false);


  }





  if(loading){

    return (

      <div className="text-center mt-20 text-xl">

        جاري تحميل النتائج...

      </div>

    );

  }




  return (

    <main className="min-h-screen bg-gray-100 p-10">


      <h1 className="text-3xl font-bold text-center mb-8">

        📊 نتائج الاختبارات

      </h1>




      <div className="bg-white rounded-2xl shadow p-6">


        {results.length === 0 ? (


          <p className="text-center text-gray-500">

            لا توجد نتائج حتى الآن

          </p>



        ) : (


          <table className="w-full text-center">


            <thead>

              <tr className="border-b">


                <th className="p-3">
                  الطالب
                </th>


                <th className="p-3">
                  الدرس
                </th>


                <th className="p-3">
                  الدرجة
                </th>


                <th className="p-3">
                  التاريخ
                </th>


              </tr>


            </thead>




            <tbody>


              {results.map((result)=>(


                <tr key={result.id} className="border-b">


                  <td className="p-3">

                    {result.student_name}

                  </td>



                  <td className="p-3">

                    {result.lesson_title}

                  </td>



                  <td className="p-3">

                    {result.score} / {result.total_questions}

                  </td>



                  <td className="p-3">

                    {new Date(result.created_at).toLocaleDateString("ar-EG")}

                  </td>



                </tr>


              ))}


            </tbody>


          </table>


        )}


      </div>


    </main>

  );

}