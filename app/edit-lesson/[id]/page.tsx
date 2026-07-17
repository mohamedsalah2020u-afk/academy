"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";


export default function EditLessonPage() {


  const params = useParams();
  const router = useRouter();

  const id = params.id;



  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [unit, setUnit] = useState("الوحدة الأولى");
  const [videoUrl, setVideoUrl] = useState("");
  const [pdfUrl, setPdfUrl] = useState("");
  const [loading, setLoading] = useState(true);



  useEffect(() => {

    async function getLesson(){

      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", id)
        .single();


      if(error){

        console.log(error);
        return;

      }


      setTitle(data.title);
      setDescription(data.description);
      setUnit(data.unit);
      setVideoUrl(data.video_url || "");
      setPdfUrl(data.file_url || "");

      setLoading(false);

    }


    if(id){
      getLesson();
    }


  }, [id]);





  async function updateLesson(){


    const { error } = await supabase
      .from("lessons")
      .update({

        title,
        description,
        unit,
        video_url: videoUrl,
        file_url: pdfUrl,

      })
      .eq("id", id);



    if(error){

      alert(error.message);
      return;

    }



    alert("✅ تم تعديل الدرس بنجاح");


    router.push("/manage-lessons");


  }





  if(loading){

    return (

      <main className="min-h-screen flex items-center justify-center">

        جاري تحميل بيانات الدرس...

      </main>

    );

  }




  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-6"
    >


      <div className="max-w-2xl mx-auto">



        <div
          className="
          bg-yellow-500
          text-white
          rounded-3xl
          p-6
          mb-6
          shadow-xl
          "
        >

          <h1 className="text-3xl font-black">
            ✏️ تعديل الدرس
          </h1>

          <p className="mt-2">
            أكاديمية مستر محمد يوسف
          </p>


        </div>






        <div
          className="
          bg-white
          rounded-3xl
          shadow-xl
          p-8
          "
        >



          <input
            type="text"
            placeholder="عنوان الدرس"
            className="w-full border p-3 rounded-xl mb-4"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />



          <textarea
            placeholder="وصف الدرس"
            className="w-full border p-3 rounded-xl mb-4 h-32"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />



          <select
            className="w-full border p-3 rounded-xl mb-4"
            value={unit}
            onChange={(e)=>setUnit(e.target.value)}
          >

            <option>الوحدة الأولى</option>
            <option>الوحدة الثانية</option>
            <option>الوحدة الثالثة</option>
            <option>الوحدة الرابعة</option>

          </select>




          <input
            type="text"
            value="الصف الثالث الإعدادي"
            disabled
            className="
            w-full
            border
            p-3
            rounded-xl
            mb-4
            bg-gray-100
            "
          />





          <input
            type="text"
            placeholder="رابط الفيديو"
            className="w-full border p-3 rounded-xl mb-4"
            value={videoUrl}
            onChange={(e)=>setVideoUrl(e.target.value)}
          />





          <input
            type="text"
            placeholder="رابط PDF"
            className="w-full border p-3 rounded-xl mb-6"
            value={pdfUrl}
            onChange={(e)=>setPdfUrl(e.target.value)}
          />






          <button
            onClick={updateLesson}
            className="
            w-full
            bg-yellow-500
            hover:bg-yellow-600
            text-white
            p-3
            rounded-xl
            font-bold
            text-lg
            "
          >

            💾 حفظ التعديل

          </button>




          <Link
            href="/manage-lessons"
            className="
            block
            text-center
            mt-4
            bg-gray-700
            text-white
            p-3
            rounded-xl
            "
          >

            ⬅ العودة لإدارة الدروس

          </Link>



        </div>



      </div>


    </main>

  );

}