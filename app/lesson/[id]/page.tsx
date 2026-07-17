"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";


type Lesson = {
  id: number;
  title: string;
  description: string;
  grade: string;
  video_url: string | null;
  file_url: string | null;
  unit_id: number;
};



type Unit = {
  id: number;
  title: string;
};



export default function LessonPage() {


  const params = useParams();
  const router = useRouter();

  const id = params.id;



  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState(true);




  useEffect(() => {


    async function getLesson() {


      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", id)
        .single();



      if(error){

        console.log(error);
        setLoading(false);
        return;

      }



      setLesson(data);



      if(data.unit_id){


        const { data: unitData } = await supabase
          .from("units")
          .select("*")
          .eq("id", data.unit_id)
          .single();



        setUnit(unitData);


      }



      setLoading(false);


    }




    if(id){

      getLesson();

    }



  },[id]);







  if(loading){


    return (

      <main className="min-h-screen flex items-center justify-center">

        <h1 className="text-2xl font-bold text-blue-700">
          جاري تحميل الدرس...
        </h1>

      </main>

    );


  }






  if(!lesson){


    return (

      <main className="min-h-screen flex items-center justify-center">

        <div className="text-center">


          <h1 className="text-3xl text-red-600 font-bold">
            الدرس غير موجود
          </h1>



          <button
            onClick={()=>router.back()}
            className="mt-5 bg-blue-700 text-white px-6 py-3 rounded-xl"
          >

            رجوع

          </button>


        </div>


      </main>

    );


  }







  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 py-12 px-5"
    >


      <div className="max-w-6xl mx-auto">





        {/* معلومات الدرس */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 text-center">



          <div className="flex justify-center gap-3 flex-wrap mb-6">


            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-bold">

              {lesson.grade}

            </span>



            {

              unit &&

              <span className="bg-purple-100 text-purple-700 px-5 py-2 rounded-full font-bold">

                📖 {unit.title}

              </span>

            }


          </div>





          <h1 className="text-3xl md:text-5xl font-black text-gray-800">

            📘 {lesson.title}

          </h1>





          <p className="mt-6 text-gray-600 text-lg leading-relaxed">

            {lesson.description}

          </p>



        </div>








        {/* الفيديو */}


        <div className="bg-white rounded-3xl shadow-xl p-6 mb-10">


          <h2 className="text-2xl font-bold text-blue-900 text-center mb-6">

            🎥 فيديو شرح الدرس

          </h2>




          {

          lesson.video_url ?


          <video
            controls
            className="w-full rounded-2xl max-h-[600px]"
          >


            <source
              src={lesson.video_url}
              type="video/mp4"
            />


          </video>



          :


          <p className="text-center text-gray-500">

            لا يوجد فيديو حاليا

          </p>


          }



        </div>









        {/* الأدوات */}


        <div className="grid md:grid-cols-2 gap-8">





          {/* PDF */}


          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">


            <div className="text-6xl mb-5">
              📄
            </div>



            <h2 className="text-2xl font-bold mb-5">

              مذكرة الدرس

            </h2>




            {

            lesson.file_url ?


            <a
              href={lesson.file_url}
              target="_blank"
              className="
              block
              bg-green-600
              hover:bg-green-700
              text-white
              py-4
              rounded-2xl
              font-bold
              text-lg
              "
            >

              فتح ملف PDF

            </a>



            :


            <p className="text-gray-500">

              لا يوجد ملف حاليا

            </p>


            }



          </div>








          {/* الاختبار */}



          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">


            <div className="text-6xl mb-5">

              📝

            </div>




            <h2 className="text-2xl font-bold mb-5">

              اختبار الدرس

            </h2>





            <Link
              href={`/quiz/${lesson.id}`}
              className="
              block
              bg-red-600
              hover:bg-red-700
              text-white
              py-4
              rounded-2xl
              font-bold
              text-lg
              "
            >

              ابدأ الاختبار

            </Link>



          </div>



        </div>







        {/* رجوع */}



        <div className="text-center mt-10">


          <Link
            href={`/unit/${lesson.unit_id}`}
            className="
            inline-block
            bg-gray-800
            hover:bg-gray-900
            text-white
            px-10
            py-4
            rounded-2xl
            font-bold
            "
          >

            ⬅ العودة للوحدة

          </Link>



        </div>





      </div>



    </main>


  );


}