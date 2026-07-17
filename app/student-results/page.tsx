"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

export default function StudentResultsPage() {

  const [student, setStudent] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const savedStudent = localStorage.getItem("student");

    if (savedStudent) {

      setStudent(JSON.parse(savedStudent));

    }

  }, []);



  useEffect(() => {

    if (!student) return;


    async function getResults() {


      const { data, error } = await supabase

        .from("results")

        .select("*")

        .eq("student_id", student.id);



      if (error) {

        console.log(error);

        setLoading(false);

        return;

      }



      const newResults = [];



      for (const result of data || []) {


        const { data: lesson } = await supabase

          .from("lessons")

          .select("title")

          .eq("id", result.lesson_id)
          
          .maybeSingle();



        newResults.push({

          ...result,

          lessonTitle: lesson?.title || "بدون اسم درس"

        });


      }



      setResults(newResults);

      setLoading(false);


    }



    getResults();


  }, [student]);





  if (loading) {

    return (

      <div className="p-10 text-center">

        جاري تحميل النتائج...

      </div>

    );

  }




  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-8"
    >


      <div className="max-w-5xl mx-auto">


        <h1 className="text-3xl font-bold mb-8">

          📊 نتائجي

        </h1>



        <div className="bg-white rounded-2xl shadow p-6">


          <h2 className="text-xl font-bold mb-6">

            👨‍🎓 {student?.name}

          </h2>




          {
            results.length === 0 ?

            (

              <p>
                لا توجد نتائج
              </p>

            )

            :

            (

              results.map((result)=>(

                <div
                  key={result.id}
                  className="border-b p-4 mb-3"
                >

                  <h3 className="font-bold text-lg">

                    📚 {result.lessonTitle}

                  </h3>


                  <p>

                    الدرجة:
                    {" "}
                    {result.score}
                    /
                    {result.total_questions}

                  </p>


                  <p>

                    التاريخ:
                    {" "}
                    {new Date(result.created_at)
                    .toLocaleDateString("ar-EG")}

                  </p>


                </div>


              ))

            )

          }



        </div>


      </div>


    </main>

  );

}