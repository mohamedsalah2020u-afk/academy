"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";
import { isTeacher } from "@/app/lib/auth";


export default function TeacherDashboard() {


  const router = useRouter();


  const [lessonsCount, setLessonsCount] = useState(0);
  const [studentsCount, setStudentsCount] = useState(0);



  useEffect(() => {


    if (!isTeacher()) {

      router.replace("/login");
      return;

    }



    async function getData() {



      const { count: lessons } = await supabase
        .from("lessons")
        .select("*", { count: "exact", head: true });



      const { count: students } = await supabase
        .from("students")
        .select("*", { count: "exact", head: true });



      setLessonsCount(lessons || 0);

      setStudentsCount(students || 0);



    }



    getData();



  }, [router]);





  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 py-12 px-6"
    >


      <div className="max-w-6xl mx-auto">



        <div className="bg-blue-700 text-white rounded-3xl p-8 mb-10 shadow-xl">


          <h1 className="text-4xl font-black">
            👨‍🏫 لوحة تحكم مستر محمد يوسف
          </h1>


          <p className="mt-3 text-lg">
            إدارة الأكاديمية والدروس والطلاب والاختبارات
          </p>


        </div>





        <div className="grid md:grid-cols-2 gap-6 mb-10">



          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">


            <div className="text-5xl mb-3">
              📚
            </div>


            <h2 className="text-2xl font-bold">
              عدد الدروس
            </h2>


            <p className="text-4xl font-black text-blue-700 mt-3">
              {lessonsCount}
            </p>


          </div>






          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">


            <div className="text-5xl mb-3">
              👨‍🎓
            </div>


            <h2 className="text-2xl font-bold">
              عدد الطلاب
            </h2>


            <p className="text-4xl font-black text-green-600 mt-3">
              {studentsCount}
            </p>


          </div>



        </div>






        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">





          <Link
            href="/add-lesson"
            className="bg-blue-700 text-white p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            ➕
            <br />
            إضافة درس

          </Link>






          <Link
            href="/manage-lessons"
            className="bg-purple-700 text-white p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            📚
            <br />
            إدارة الدروس

          </Link>






          <Link
            href="/units"
            className="bg-yellow-500 text-black p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            📖
            <br />
            الوحدات

          </Link>






          <Link
            href="/students"
            className="bg-green-700 text-white p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            👨‍🎓
            <br />
            الطلاب

          </Link>






          <Link
            href="/quizzes"
            className="bg-red-700 text-white p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            📝
            <br />
            الاختبارات

          </Link>






          <Link
            href="/teacher-dashboard"
            className="bg-gray-800 text-white p-8 rounded-3xl text-center font-bold text-xl hover:scale-105 transition"
          >

            📊
            <br />
            النتائج

          </Link>





        </div>




      </div>


    </main>

  );

}