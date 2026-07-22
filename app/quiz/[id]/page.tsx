"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useParams } from "next/navigation";


export default function QuizPage() {


  const params = useParams();

  const id = Number(params.id);



  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [checked, setChecked] = useState(false);

  const [isCorrect, setIsCorrect] = useState(false);

  const [score, setScore] = useState(0);

  const [finished, setFinished] = useState(false);



  useEffect(() => {

    getQuestions();

  }, []);




  async function getQuestions(){


    const {data,error}= await supabase
      .from("quizzes")
      .select("*")
      .eq("lesson_id",id)
      .order("id",{ascending:true});



    if(error){

      console.log(error);
      return;

    }


    setQuestions(data || []);


  }





  async function saveResult(finalScore:number){


    const savedStudent = localStorage.getItem("student");


    if(!savedStudent){

      console.log("لا يوجد طالب مسجل");

      return;

    }


    const currentStudent = JSON.parse(savedStudent);




    const {data:oldResult}=await supabase
      .from("results")
      .select("*")
      .eq("student_id",currentStudent.id)
      .eq("lesson_id",id)
      .single();





    if(oldResult){


      await supabase
      .from("results")
      .update({

        score:Math.max(oldResult.score,finalScore),

        total_questions:questions.length

      })
      .eq("id",oldResult.id);



    }else{



      const {error}=await supabase
      .from("results")
      .insert([{

        student_id:currentStudent.id,

        lesson_id:id,

        score:finalScore,

        total_questions:questions.length

      }]);


      if(error){

        console.log(error);

      }


    }



  }






  function checkAnswer(){


    if(!selectedAnswer){

      alert("اختر إجابة أولا");

      return;

    }



    setChecked(true);



    setIsCorrect(

      selectedAnswer === questions[current].correct_answer

    );



  }






  async function nextQuestion(){



    let newScore = score;



    if(isCorrect){

      newScore++;

    }





    if(current + 1 < questions.length){


      setScore(newScore);

      setCurrent(current+1);

      setSelectedAnswer("");

      setChecked(false);

      setIsCorrect(false);



    }else{


      setScore(newScore);


      await saveResult(newScore);


      setFinished(true);



    }


  }








  if(questions.length===0){


    return (

      <div className="text-center mt-20 text-xl">

        لا يوجد اختبار لهذا الدرس ❌

      </div>

    );

  }








  if(finished){


    return (

      <main className="min-h-screen bg-gray-100 flex items-center justify-center">


        <div className="bg-white shadow-xl rounded-3xl p-10 text-center">


          <h1 className="text-4xl font-black text-blue-900">

            🎉 انتهى الاختبار

          </h1>



          <p className="text-2xl mt-8">

            درجتك

          </p>



          <p className="text-5xl font-bold text-green-600 mt-3">

            {score} / {questions.length}

          </p>



          <p className="mt-5 text-gray-600 text-xl">

            استمر في التعلم يا بطل 🚀

          </p>


        </div>


      </main>

    );


  }







  const question = questions[current];



  const progress =
  Math.round(((current+1)/questions.length)*100);







  return (


    <main
    dir="rtl"
    className="min-h-screen bg-gray-100 py-10 px-5"
    >



    <div className="max-w-3xl mx-auto">





    <h1 className="text-3xl font-black text-center mb-8">

    📝 اختبار الدرس

    </h1>






    <div className="bg-white rounded-3xl shadow-xl p-8">





    <div className="mb-6">


    <div className="flex justify-between mb-2 font-bold">


    <span>

    السؤال {current+1} من {questions.length}

    </span>



    <span>

    {progress}%

    </span>



    </div>





    <div className="bg-gray-200 rounded-full h-3">


    <div

    className="bg-blue-600 h-3 rounded-full"

    style={{width:`${progress}%`}}

    ></div>



    </div>


    </div>






    <h2 className="text-xl font-bold mb-8">


    {question.question}


    </h2>








    {[

    ["option_a",question.option_a],

    ["option_b",question.option_b],

    ["option_c",question.option_c],

    ["option_d",question.option_d]

    ].map((item:any)=>(



    <label

    key={item[0]}

    className="block mb-4"

    >



    <input


    type="radio"


    name="answer"


    value={item[0]}


    disabled={checked}


    onChange={(e)=>setSelectedAnswer(e.target.value)}


    />



    <span className="mr-3">

    {item[1]}

    </span>



    </label>



    ))}








    {

    checked &&


    <div className={`mt-5 p-4 rounded-xl font-bold ${

    isCorrect

    ? "bg-green-100 text-green-700"

    : "bg-red-100 text-red-700"

    }`}>



    {

    isCorrect

    ?

    "✅ إجابة صحيحة"

    :

    "❌ إجابة خاطئة"

    }



    </div>


    }








    {

    !checked ?


    <button

    onClick={checkAnswer}

    className="bg-blue-700 text-white px-8 py-3 rounded-xl mt-6"

    >


    تأكيد الإجابة


    </button>



    :



    <button

    onClick={nextQuestion}

    className="bg-green-700 text-white px-8 py-3 rounded-xl mt-6"

    >


    التالي ➡️


    </button>



    }




    </div>


    </div>


    </main>


  );


}