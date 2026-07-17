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
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function getLessons() {

      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .order("id", { ascending: true });


      if (error) {
        console.log(error);
        setLoading(false);
        return;
      }


      setLessons(data || []);
      setLoading(false);

    }


    getLessons();

  }, []);



  if (loading) {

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


            {lessons.map((lesson) => (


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
                  🚀 ابدأ الدرس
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