"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";


export default function UnitsPage() {


  const [units, setUnits] = useState<any[]>([]);

  const [title, setTitle] = useState("");

  const [grade, setGrade] = useState(
    "الصف الثالث الإعدادي"
  );


  const [filterGrade, setFilterGrade] = useState(
    "الصف الثالث الإعدادي"
  );





  async function getUnits(){


    const { data, error } = await supabase
      .from("units")
      .select("*")
      .eq("grade", filterGrade)
      .order("order", { ascending:true });



    if(!error){

      setUnits(data || []);

    }


  }





  async function addUnit(){


    if(!title){

      alert("اكتب اسم الوحدة");

      return;

    }



    const {error}= await supabase
      .from("units")
      .insert([

        {

          title,

          grade,

          order: units.length + 1

        }

      ]);



    if(!error){

      setTitle("");

      getUnits();

    }


  }





  async function deleteUnit(id:number){


    await supabase
      .from("units")
      .delete()
      .eq("id",id);


    getUnits();


  }





  useEffect(()=>{

    getUnits();

  },[filterGrade]);






  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-10"
    >



      <h1 className="text-4xl font-black text-center mb-10">
        📖 إدارة الوحدات
      </h1>





      <div className="bg-white rounded-3xl shadow p-8 mb-8">


        <h2 className="text-2xl font-bold mb-5">
          🔎 اختر الصف
        </h2>


        <select

          className="border p-3 rounded-xl w-full"

          value={filterGrade}

          onChange={(e)=>
            setFilterGrade(e.target.value)
          }

        >

          <option>
            الصف الثالث الإعدادي
          </option>

          <option>
            الصف الثاني الإعدادي
          </option>

          <option>
            الصف الأول الإعدادي
          </option>


        </select>


      </div>






      <div className="bg-white rounded-3xl shadow p-8 mb-10">


        <h2 className="text-2xl font-bold mb-5">
          ➕ إضافة وحدة جديدة
        </h2>



        <input

          className="border p-3 rounded-xl w-full mb-4"

          placeholder="اسم الوحدة"

          value={title}

          onChange={(e)=>
            setTitle(e.target.value)
          }

        />



        <select

          className="border p-3 rounded-xl w-full mb-4"

          value={grade}

          onChange={(e)=>
            setGrade(e.target.value)
          }

        >

          <option>
            الصف الثالث الإعدادي
          </option>

          <option>
            الصف الثاني الإعدادي
          </option>

          <option>
            الصف الأول الإعدادي
          </option>


        </select>





        <button

          onClick={addUnit}

          className="bg-blue-700 text-white px-8 py-3 rounded-xl font-bold"

        >

          إضافة الوحدة

        </button>



      </div>






      <div className="grid gap-5">


        {
          units.map((unit)=>(


            <div

              key={unit.id}

              className="bg-white rounded-3xl shadow p-6 flex justify-between items-center"

            >


              <div>

                <h3 className="text-2xl font-bold">
                  📚 {unit.title}
                </h3>


                <p className="mt-2 text-gray-600">
                  {unit.grade}
                </p>


              </div>



              <button

                onClick={()=>
                  deleteUnit(unit.id)
                }

                className="bg-red-600 text-white px-5 py-2 rounded-xl"

              >

                حذف

              </button>


            </div>


          ))
        }



      </div>



    </main>

  );

}