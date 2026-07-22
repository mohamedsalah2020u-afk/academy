"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";


type Lesson = {
  id: number;
  title: string;
  description: string;
  grade: string;
  unit: string;
};


export default function LessonsPage() {


  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {


    async function getLessons() {


      const savedStudent = localStorage.getItem("student");


      let studentId = null;


      if(savedStudent){

        const student = JSON.parse(savedStudent);

        studentId = student.id;

      }





      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .order("id", { ascending:true });



      if(error){

        console.log(error);
        setLoading(false);
        return;

      }



      setLessons(data || []);






      if(studentId){


        const { data: progressData } = await supabase
          .from("student_progress")
          .select("lesson_id")
          .eq("student_id", studentId)
          .eq("completed", true);



        const completedIds =
          progressData?.map(
            item => item.lesson_id
          ) || [];



        setCompletedLessons(completedIds);


      }





      setLoading(false);


    }



    getLessons();



  }, []);






  if(loading){


    return (

      <main
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >

        <h1 className="text-2xl font-bold text-blue-700">
          جاري تحميل الدروس...
        </h1>


      </main>

    );

  }







  return (


    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 py-12 px-6"
    >


      <div className="max-w-6xl mx-auto">



        <h1 className="text-4xl font-black text-center text-blue-700 mb-12">

          📚 دروس الصف الثالث الإعدادي

        </h1>





        {lessons.length === 0 ? (


          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

            <h2 className="text-2xl font-bold text-gray-700">

              لا توجد دروس مضافة حتى الآن

            </h2>

          </div>


        ) : (



          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">



            {lessons.map((lesson)=>(



              <div
                key={lesson.id}
                className="
                bg-white
                rounded-3xl
                shadow-xl
                p-6
                hover:scale-105
                transition
                "
              >



                <div className="text-5xl text-center mb-5">
                  📖
                </div>





                <h2 className="text-xl font-black text-gray-800 mb-4">

                  {lesson.title}

                </h2>





                <div className="mb-5">


                  {
                    completedLessons.includes(lesson.id)

                    ?

                    <div className="
                    bg-green-100
                    text-green-700
                    rounded-xl
                    p-3
                    text-center
                    font-bold
                    ">
                      ✅ تم إنهاء الدرس
                    </div>


                    :


                    <div className="
                    bg-blue-100
                    text-blue-700
                    rounded-xl
                    p-3
                    text-center
                    font-bold
                    ">
                      🔵 لم يبدأ
                    </div>

                  }


                </div>





                <div className="space-y-2 mb-5">


                  <p className="text-blue-700 font-bold">

                    🎓 {lesson.grade}

                  </p>



                  <p className="text-gray-600">

                    📚 {lesson.unit}

                  </p>


                </div>






                <p className="text-gray-600 mb-6 line-clamp-3">

                  {lesson.description}

                </p>







                <Link
                  href={`/lesson/${lesson.id}`}
                  className="
                  block
                  text-center
                  bg-blue-700
                  text-white
                  py-3
                  rounded-xl
                  font-bold
                  hover:bg-blue-800
                  "
                >

                  🚀 {completedLessons.includes(lesson.id)
                  ? "مراجعة الدرس"
                  : "ابدأ الدرس"}

                </Link>




              </div>



            ))}



          </div>


        )}







        <div className="text-center mt-12">


          <Link
            href="/"
            className="
            inline-block
            bg-green-600
            text-white
            px-8
            py-3
            rounded-xl
            font-bold
            "
          >

            ⬅ العودة للرئيسية

          </Link>


        </div>





      </div>



    </main>


  );


}