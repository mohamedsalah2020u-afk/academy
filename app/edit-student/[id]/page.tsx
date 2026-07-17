"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function EditStudentPage() {

  const params = useParams();
  const router = useRouter();

  const id = params.id as string;


  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");


  useEffect(() => {
    getStudent();
  }, []);



  async function getStudent() {

    const { data, error } = await supabase
      .from("students")
      .select("*")
      .eq("id", id)
      .single();


    if (error) {
      console.log(error);
      alert("الطالب غير موجود");
      return;
    }


    setName(data.name || "");
    setPhone(data.phone || "");
    setGrade(data.grade || "");

  }



  async function updateStudent() {

    const { error } = await supabase
      .from("students")
      .update({
        name,
        phone,
        grade,
      })
      .eq("id", id);



    if (error) {
      alert("حدث خطأ أثناء الحفظ");
      return;
    }


    alert("تم تعديل بيانات الطالب بنجاح ✅");

    router.push("/students");

  }



  return (

    <main className="p-10 max-w-xl mx-auto">

      <h1 className="text-3xl font-bold mb-8">
        ✏️ تعديل بيانات الطالب
      </h1>


      <div className="space-y-5">


        <input
          className="border p-3 w-full rounded"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder="اسم الطالب"
        />


        <input
          className="border p-3 w-full rounded"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          placeholder="رقم الهاتف"
        />


        <input
          className="border p-3 w-full rounded"
          value={grade}
          onChange={(e)=>setGrade(e.target.value)}
          placeholder="الصف الدراسي"
        />


        <button
          onClick={updateStudent}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          حفظ التعديل
        </button>


      </div>


    </main>

  );
}