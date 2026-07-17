"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { uploadPdf, uploadVideo } from "@/app/lib/storage";
import { useRouter } from "next/navigation";


export default function AddLessonPage() {

  const router = useRouter();


  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [grade, setGrade] = useState("");

  const [units, setUnits] = useState<any[]>([]);
  const [unitId, setUnitId] = useState("");

  const [pdf, setPdf] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);



  useEffect(() => {


    const user = localStorage.getItem("student");


    if (!user) {

      router.replace("/login");
      return;

    }


    const student = JSON.parse(user);


    if (student.role !== "teacher") {

      router.replace("/login");

    }


  }, [router]);





  async function getUnits(selectedGrade:string) {


    setGrade(selectedGrade);

    setUnitId("");



    const { data, error } = await supabase
      .from("units")
      .select("*")
      .eq("grade", selectedGrade)
      .order("order", { ascending:true });



    if(error){

      console.log(error);

      return;

    }



    setUnits(data || []);


  }





  async function handleSubmit(e:React.FormEvent){

    e.preventDefault();


    try{


      setLoading(true);


      let pdfUrl="";
      let videoUrl="";



      if(video){

        videoUrl = await uploadVideo(video);

      }



      if(pdf){

        pdfUrl = await uploadPdf(pdf);

      }




      const {error}= await supabase
      .from("lessons")
      .insert([

        {

          title,

          description,

          grade,

          unit_id:Number(unitId),

          video_url:videoUrl,

          file_url:pdfUrl,

        }

      ]);



      if(error){

        console.log(error);

        throw error;

      }



      alert("تم إضافة الدرس بنجاح ✅");


      router.push("/manage-lessons");



    }catch(error:any){


      alert(error.message);


    }finally{


      setLoading(false);


    }


  }





  return (

    <div className="max-w-3xl mx-auto p-6">


      <h1 className="text-3xl font-bold mb-6">
        إضافة درس جديد
      </h1>



      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >


        <input

          className="w-full border p-3 rounded"

          placeholder="عنوان الدرس"

          value={title}

          onChange={(e)=>setTitle(e.target.value)}

          required

        />



        <textarea

          className="w-full border p-3 rounded"

          placeholder="وصف الدرس"

          value={description}

          onChange={(e)=>setDescription(e.target.value)}

        />





        <select

          className="w-full border p-3 rounded"

          value={grade}

          onChange={(e)=>getUnits(e.target.value)}

          required

        >

          <option value="">
            اختر الصف الدراسي
          </option>


          <option value="الصف الأول الإعدادي">
            الصف الأول الإعدادي
          </option>


          <option value="الصف الثاني الإعدادي">
            الصف الثاني الإعدادي
          </option>


          <option value="الصف الثالث الإعدادي">
            الصف الثالث الإعدادي
          </option>


          <option value="الصف الأول الثانوي">
            الصف الأول الثانوي
          </option>


        </select>





        <select

          className="w-full border p-3 rounded"

          value={unitId}

          onChange={(e)=>setUnitId(e.target.value)}

          required

        >

          <option value="">
            اختر الوحدة
          </option>


          {

            units.map((unit)=>(

              <option
                key={unit.id}
                value={unit.id}
              >

                {unit.title}

              </option>

            ))

          }


        </select>





        <div>

          <label className="block mb-2">
            فيديو الدرس 🎬
          </label>


          <input

            type="file"

            accept="video/*"

            onChange={(e)=>
              setVideo(e.target.files?.[0] || null)
            }

          />

        </div>





        <div>

          <label className="block mb-2">
            ملف PDF 📄
          </label>


          <input

            type="file"

            accept=".pdf"

            onChange={(e)=>
              setPdf(e.target.files?.[0] || null)
            }

          />

        </div>





        <button

          disabled={loading}

          className="bg-blue-600 text-white px-6 py-3 rounded"

        >

          {
            loading
            ?
            "جاري الرفع والحفظ..."
            :
            "حفظ الدرس"
          }


        </button>




      </form>


    </div>

  );


}