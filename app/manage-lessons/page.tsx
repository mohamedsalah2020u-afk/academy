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




export default function ManageLessonsPage() {


  const [lessons, setLessons] = useState<Lesson[]>([]);

  const [loading, setLoading] = useState(true);





  async function getLessons() {


    const { data, error } = await supabase
      .from("lessons")
      .select("*")
      .order("id", { ascending: true });



    if(error){

      console.log(error);

      alert(error.message);

      setLoading(false);

      return;

    }



    setLessons(data || []);

    setLoading(false);


  }





  useEffect(()=>{

    getLessons();

  },[]);








  async function deleteLesson(id:number){



    const ok = confirm(
      "هل تريد حذف هذا الدرس؟"
    );


    if(!ok) return;




    const {error} = await supabase
      .from("lessons")
      .delete()
      .eq("id",id);





    if(error){

      alert(error.message);

      return;

    }




    alert("✅ تم حذف الدرس");

    getLessons();



  }









  if(loading){


    return (

      <main className="min-h-screen flex items-center justify-center text-2xl">

        جاري تحميل الدروس...

      </main>

    );


  }









  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-6"
    >


      <div className="max-w-6xl mx-auto">



        <h1 className="
        text-4xl
        font-black
        text-blue-700
        text-center
        mb-10
        ">

          📚 إدارة دروس الأكاديمية

        </h1>






        <div className="grid gap-6">


          {

          lessons.map((lesson)=>(



            <div

              key={lesson.id}

              className="
              bg-white
              rounded-3xl
              shadow-lg
              p-6
              "

            >




              <h2 className="
              text-2xl
              font-black
              text-blue-700
              mb-3
              ">

                {lesson.title}

              </h2>





              <p>
                📖 {lesson.unit || "بدون وحدة"}
              </p>





              <p>
                🎓 {lesson.grade}
              </p>





              <p className="text-gray-600 my-4">

                {lesson.description}

              </p>







              <div className="flex gap-4">





                <Link

                  href={`/lesson/${lesson.id}`}

                  className="
                  bg-blue-700
                  text-white
                  px-5
                  py-3
                  rounded-xl
                  font-bold
                  "

                >

                  👁 مشاهدة

                </Link>






                <Link

                  href={`/edit-lesson/${lesson.id}`}

                  className="
                  bg-yellow-500
                  text-white
                  px-5
                  py-3
                  rounded-xl
                  font-bold
                  "

                >

                  ✏️ تعديل

                </Link>






                <button

                  onClick={()=>
                    deleteLesson(lesson.id)
                  }

                  className="
                  bg-red-600
                  text-white
                  px-5
                  py-3
                  rounded-xl
                  font-bold
                  "

                >

                  🗑 حذف

                </button>




              </div>





            </div>




          ))

          }




        </div>







        <Link

          href="/teacher-dashboard"

          className="
          block
          text-center
          mt-10
          bg-gray-700
          text-white
          p-3
          rounded-xl
          "

        >

          ⬅ العودة للوحة التحكم

        </Link>






      </div>



    </main>


  );


}