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
  const [quizzesCount, setQuizzesCount] = useState(0);
  const [resultsCount, setResultsCount] = useState(0);

  const [lastLesson, setLastLesson] = useState("لا يوجد");
  const [lastStudent, setLastStudent] = useState("لا يوجد");
  const [lastQuiz, setLastQuiz] = useState("لا يوجد");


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


      const { count: quizzes } = await supabase
        .from("quizzes")
        .select("*", { count: "exact", head: true });


      const { count: results } = await supabase
        .from("results")
        .select("*", { count: "exact", head: true });



      const { data: lessonData } = await supabase
        .from("lessons")
        .select("title")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();


      const { data: studentData } = await supabase
        .from("students")
        .select("name")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();



      const { data: quizData } = await supabase
        .from("quizzes")
        .select("title")
        .order("created_at", { ascending: false })
        .limit(1)
        .single();



      setLessonsCount(lessons || 0);
      setStudentsCount(students || 0);
      setQuizzesCount(quizzes || 0);
      setResultsCount(results || 0);


      if (lessonData) setLastLesson(lessonData.title);
      if (studentData) setLastStudent(studentData.name);
      if (quizData) setLastQuiz(quizData.title);

    }


    getData();


  }, [router]);



  const cards = [
    {
      title:"إضافة درس",
      desc:"رفع درس جديد للطلاب",
      icon:"➕",
      link:"/add-lesson",
      color:"bg-blue-700"
    },
    {
      title:"إدارة الدروس",
      desc:"تعديل وتنظيم الدروس",
      icon:"📚",
      link:"/manage-lessons",
      color:"bg-purple-700"
    },
    {
      title:"الوحدات",
      desc:"إدارة وحدات المنهج",
      icon:"📖",
      link:"/units",
      color:"bg-yellow-500 text-black"
    },
    {
      title:"الطلاب",
      desc:"متابعة الطلاب",
      icon:"👨‍🎓",
      link:"/students",
      color:"bg-green-700"
    },
    {
      title:"الاختبارات",
      desc:"إنشاء الاختبارات",
      icon:"📝",
      link:"/quizzes",
      color:"bg-red-700"
    },
    {
      title:"النتائج",
      desc:"متابعة درجات الطلاب",
      icon:"📊",
      link:"/teacher-dashboard",
      color:"bg-gray-800"
    }
  ];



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



        <div className="grid md:grid-cols-4 gap-6 mb-10">


          {[
            ["📚","عدد الدروس",lessonsCount],
            ["👨‍🎓","عدد الطلاب",studentsCount],
            ["📝","عدد الاختبارات",quizzesCount],
            ["📊","عدد النتائج",resultsCount]

          ].map((item,index)=>(

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 text-center hover:-translate-y-2 transition"
            >

              <div className="text-5xl mb-3">
                {item[0]}
              </div>

              <h2 className="text-2xl font-bold">
                {item[1]}
              </h2>

              <p className="text-4xl font-black text-blue-700 mt-3">
                {item[2]}
              </p>

            </div>

          ))}


        </div>




        <h2 className="text-3xl font-black mb-6">
          ⚙️ إدارة الأكاديمية
        </h2>


        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">


          {cards.map((card,index)=>(

            <Link
              key={index}
              href={card.link}
              className={`${card.color} text-white rounded-3xl p-7 text-center shadow-xl hover:scale-105 transition`}
            >

              <div className="text-5xl mb-4">
                {card.icon}
              </div>

              <h3 className="font-black text-xl">
                {card.title}
              </h3>

              <p className="text-sm mt-3">
                {card.desc}
              </p>

            </Link>

          ))}


        </div>




        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-3xl font-black mb-6">
            📌 آخر نشاطات الأكاديمية
          </h2>


          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="font-black text-xl">
                📚 آخر درس
              </h3>

              <p className="mt-3">
                {lastLesson}
              </p>
            </div>



            <div className="bg-green-50 rounded-2xl p-6">

              <h3 className="font-black text-xl">
                👨‍🎓 آخر طالب
              </h3>

              <p className="mt-3">
                {lastStudent}
              </p>

            </div>




            <div className="bg-red-50 rounded-2xl p-6">

              <h3 className="font-black text-xl">
                📝 آخر اختبار
              </h3>

              <p className="mt-3">
                {lastQuiz}
              </p>

            </div>


          </div>


        </div>



      </div>


    </main>

  );

}