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
  unit: string;
  video_url: string | null;
  file_url: string | null;
};



export default function LessonPage() {

  const params = useParams();
  const router = useRouter();


  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);


  const id = params.id;



  useEffect(() => {

    async function getLesson() {


      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", id)
        .single();



      if (error) {

        console.log(error);

        setLoading(false);

        return;

      }



      setLesson(data);

      setLoading(false);


    }



    if (id) {

      getLesson();

    }


  }, [id]);






  if (loading) {

    return (

      <main
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >

        <h1 className="text-2xl font-bold text-blue-700">
          جاري تحميل الدرس...
        </h1>


      </main>

    );

  }





  if (!lesson) {

    return (

      <main
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-gray-100"
      >

        <div className="text-center">


          <h1 className="text-3xl font-bold text-red-600">
            الدرس غير موجود
          </h1>



          <button

            onClick={() => router.back()}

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
      className="min-h-screen bg-gray-100 py-10 px-5"
    >


      <div className="max-w-4xl mx-auto">



        {/* معلومات الدرس */}

        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 text-center">


          <p className="text-blue-600 font-bold mb-3">

            {lesson.grade} - {lesson.unit}

          </p>



          <h1 className="text-3xl md:text-4xl font-black text-gray-800">

            {lesson.title}

          </h1>



          <p className="mt-5 text-gray-600 text-lg leading-relaxed">

            {lesson.description}

          </p>


        </div>







        <div className="grid md:grid-cols-3 gap-6">






          {/* الفيديو */}

          <div className="bg-white rounded-3xl shadow-lg p-6 text-center">


            <div className="text-5xl mb-4">
              🎥
            </div>


            <h2 className="text-xl font-bold mb-4">
              فيديو الدرس
            </h2>



            {lesson.video_url ? (


              <video

                controls

                className="w-full rounded-xl"

              >


                <source

                  src={lesson.video_url}

                  type="video/mp4"

                />


                المتصفح لا يدعم تشغيل الفيديو


              </video>


            ) : (


              <p className="text-gray-500">

                لا يوجد فيديو حاليا

              </p>


            )}



          </div>









          {/* PDF */}

          <div className="bg-white rounded-3xl shadow-lg p-6 text-center">


            <div className="text-5xl mb-4">
              📄
            </div>



            <h2 className="text-xl font-bold mb-4">

              مذكرة الدرس

            </h2>




            {lesson.file_url ? (


              <a

                href={lesson.file_url}

                target="_blank"

                className="block bg-green-600 text-white py-3 rounded-xl font-bold"

              >

                تحميل PDF

              </a>


            ) : (


              <p className="text-gray-500">

                لا يوجد ملف حاليا

              </p>


            )}



          </div>








          {/* الاختبار */}

          <div className="bg-white rounded-3xl shadow-lg p-6 text-center">


            <div className="text-5xl mb-4">

              📝

            </div>



            <h2 className="text-xl font-bold mb-4">

              اختبار الدرس

            </h2>




            <Link

              href={`/quiz/${lesson.id}`}

              className="block bg-red-600 text-white py-3 rounded-xl font-bold"

            >

              ابدأ الاختبار

            </Link>



          </div>





        </div>







        <div className="text-center mt-10">


          <Link

            href="/lessons"

            className="inline-block bg-gray-800 text-white px-8 py-3 rounded-xl font-bold"

          >

            ⬅ العودة للدروس

          </Link>



        </div>





      </div>



    </main>

  );


}