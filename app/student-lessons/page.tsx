"use client";

import { useEffect, useState } from "react";


export default function StudentLessonsPage() {


  const [lessons, setLessons] = useState<any[]>([]);



  useEffect(() => {

    const savedLessons = JSON.parse(
      localStorage.getItem("lessons") || "[]"
    );


    setLessons(savedLessons);


  }, []);




  return (

    <main className="min-h-screen bg-gray-50 py-10">


      <div className="container mx-auto px-6">



        <div className="bg-blue-700 text-white rounded-3xl p-8 mb-10">


          <h1 className="text-4xl font-bold text-right">

            📚 دروسي التعليمية

          </h1>


          <p className="text-right mt-3 text-lg">

            تعلم التاريخ والدراسات الاجتماعية مع مستر محمد يوسف

          </p>


        </div>




        {lessons.length === 0 ? (


          <div className="bg-white rounded-3xl shadow p-8 text-center">

            <h2 className="text-2xl font-bold">

              لا توجد دروس متاحة الآن

            </h2>

          </div>



        ) : (


          <div className="grid md:grid-cols-3 gap-8">



            {lessons.map((lesson)=> (



              <div
                key={lesson.id}
                className="bg-white rounded-3xl shadow-xl p-6 text-right"
              >



                <div className="text-5xl mb-4">
                  📘
                </div>



                <h2 className="text-2xl font-bold mb-3">

                  {lesson.title}

                </h2>



                <p className="text-gray-600">

                  🎓 {lesson.grade}

                </p>



                <p className="text-gray-600 mb-4">

                  📚 {lesson.subject}

                </p>



                <p className="text-gray-500 mb-5">

                  {lesson.description}

                </p>



                <button className="bg-blue-700 text-white px-6 py-3 rounded-full">

                  ابدأ الدرس 🚀

                </button>



              </div>



            ))}



          </div>


        )}




      </div>


    </main>

  );

}