"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/app/lib/supabase";


export default function StudentDashboard() {


  const router = useRouter();


  const [student, setStudent] = useState<any>(null);


  const [stats,setStats] = useState({

    lessons:0,

    quizzes:0,

    average:0

  });





  useEffect(()=>{


    const savedStudent = localStorage.getItem("student");


    if(savedStudent){

      const data = JSON.parse(savedStudent);

      setStudent(data);

      getStats(data);

    }


  },[]);








  async function getStats(studentData:any){



    const {data: lessonsData} = await supabase
    .from("lessons")
    .select("id")
    .eq("grade",studentData.grade);





    const {data: quizzesData} = await supabase
    .from("quizzes")
    .select("id,lesson_id");





    const {data: resultsData} = await supabase
    .from("results")
    .select("*")
    .eq("student_id",studentData.id);







    let average = 0;



    if(resultsData && resultsData.length > 0){


      let total = 0;


      resultsData.forEach((item)=>{


        total += 
        (item.score / item.total_questions) * 100;


      });



      average = Math.round(total / resultsData.length);



    }







    setStats({

      lessons: lessonsData?.length || 0,

      quizzes: quizzesData?.length || 0,

      average

    });



  }








  function logout(){


    localStorage.removeItem("student");

    router.push("/login");


  }









  if(!student){


    return (

      <div 
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-gray-100"
      >

        <div className="bg-white p-8 rounded-2xl shadow text-center">


          <h1 className="text-2xl font-bold mb-4">

          لا يوجد تسجيل دخول

          </h1>


          <Link
          href="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >

          تسجيل الدخول

          </Link>


        </div>

      </div>

    );


  }









return (


<main
dir="rtl"
className="min-h-screen bg-gray-100 p-6"
>


<div className="max-w-6xl mx-auto">





<div className="flex justify-between items-center mb-8">


<h1 className="text-4xl font-black text-blue-900">

🎓 لوحة الطالب

</h1>



<button
onClick={logout}
className="bg-red-600 text-white px-6 py-3 rounded-xl"
>

🚪 خروج

</button>


</div>









<div className="bg-white rounded-3xl shadow-xl p-8 mb-8">


<h2 className="text-3xl font-bold mb-5">

👨‍🎓 أهلاً {student.name}

</h2>


<p className="text-lg">

🎒 الصف : {student.grade}

</p>


</div>










<div className="grid md:grid-cols-3 gap-6 mb-8">





<div className="bg-blue-600 text-white rounded-3xl p-6 shadow-xl">

<h3 className="text-xl font-bold">

📚 الدروس

</h3>

<p className="text-5xl font-black mt-4">

{stats.lessons}

</p>

</div>







<div className="bg-green-600 text-white rounded-3xl p-6 shadow-xl">


<h3 className="text-xl font-bold">

📝 الاختبارات

</h3>


<p className="text-5xl font-black mt-4">

{stats.quizzes}

</p>


</div>







<div className="bg-purple-600 text-white rounded-3xl p-6 shadow-xl">


<h3 className="text-xl font-bold">

⭐ متوسط الدرجات

</h3>


<p className="text-5xl font-black mt-4">

{stats.average}%

</p>


</div>





</div>









<div className="grid md:grid-cols-3 gap-8">





<Link href="/curriculum">

<div className="bg-white rounded-3xl shadow-xl p-8 cursor-pointer hover:scale-105 transition">


<div className="text-5xl mb-4">
📚
</div>


<h3 className="text-2xl font-bold">

المناهج

</h3>


<p>
ابدأ التعلم
</p>


</div>

</Link>







<Link href="/quizzes">

<div className="bg-white rounded-3xl shadow-xl p-8 cursor-pointer hover:scale-105 transition">


<div className="text-5xl mb-4">
📝
</div>


<h3 className="text-2xl font-bold">

الاختبارات

</h3>


<p>
اختبر نفسك
</p>


</div>

</Link>







<Link href="/student-results">

<div className="bg-white rounded-3xl shadow-xl p-8 cursor-pointer hover:scale-105 transition">


<div className="text-5xl mb-4">
📊
</div>


<h3 className="text-2xl font-bold">

نتائجي

</h3>


<p>
شاهد درجاتك
</p>


</div>

</Link>






</div>




</div>


</main>


);


}