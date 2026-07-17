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
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [student, setStudent] = useState<any>(null);



  useEffect(() => {

    const savedStudent = localStorage.getItem("student");

    if (savedStudent) {

      setStudent(JSON.parse(savedStudent));

    }


    getQuestions();


  }, []);





  async function getQuestions() {


    const { data, error } = await supabase
      .from("quizzes")
      .select("*")
      .eq("lesson_id", id)
      .order("id", { ascending: true });



    if (error) {

      console.log(error);
      return;

    }


    setQuestions(data || []);

  }






  async function saveResult(finalScore: number) {


    if (!student) {

      console.log("لا يوجد طالب");
      return;

    }




    const { data: oldResult, error: searchError } = await supabase
      .from("results")
      .select("*")
      .eq("student_id", student.id)
      .eq("lesson_id", id)
      .single();




    if (searchError && searchError.code !== "PGRST116") {

      console.log(searchError);
      return;

    }





    if (oldResult) {


      const { error } = await supabase
        .from("results")
        .update({

          score: Math.max(oldResult.score, finalScore),

          total_questions: questions.length

        })
        .eq("id", oldResult.id);



      if (error) {

        console.log(error);

      } else {

        console.log("تم تحديث النتيجة");

      }



    } else {



      const { error } = await supabase
        .from("results")
        .insert([

          {

            student_id: student.id,

            lesson_id: id,

            score: finalScore,

            total_questions: questions.length

          }

        ]);



      if (error) {

        console.log(error);

      } else {

        console.log("تم حفظ النتيجة");

      }



    }



  }







  function checkAnswer() {


    if (!selectedAnswer) {

      alert("اختر إجابة");

      return;

    }


    setChecked(true);


  }









  async function nextQuestion() {


    let finalScore = score;



    if (selectedAnswer === questions[current].correct_answer) {

      finalScore = score + 1;

    }



    if (finalScore > questions.length) {

      finalScore = questions.length;

    }





    if (current + 1 < questions.length) {



      setScore(finalScore);

      setCurrent(prev => prev + 1);

      setSelectedAnswer("");

      setChecked(false);



    } else {



      setScore(finalScore);

      await saveResult(finalScore);

      setFinished(true);



    }



  }








  if (questions.length === 0) {


    return (

      <div className="text-center mt-20 text-xl">

        لا يوجد اختبار لهذا الدرس ❌

      </div>

    );

  }







  if (finished) {


    return (

      <div className="text-center mt-20">


        <h1 className="text-3xl font-bold">

          🎉 انتهى الاختبار

        </h1>



        <p className="text-xl mt-5">

          درجتك {score} من {questions.length}

        </p>


      </div>

    );

  }







  const question = questions[current];







  return (


    <main className="max-w-3xl mx-auto p-6 mt-10">



      <h1 className="text-3xl font-bold text-center mb-8">

        📝 اختبار الدرس

      </h1>





      <div className="bg-white shadow rounded-2xl p-6">





        <h2 className="font-bold mb-5">

          السؤال {current + 1} من {questions.length}

        </h2>





        <h3 className="text-xl mb-6">

          {question.question}

        </h3>







        {[

          ["option_a", question.option_a],

          ["option_b", question.option_b],

          ["option_c", question.option_c],

          ["option_d", question.option_d]


        ].map((item:any)=>(



          <label key={item[0]} className="block mb-4">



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








        {!checked && (


          <button

            onClick={checkAnswer}

            className="bg-blue-700 text-white px-6 py-3 rounded-xl mt-5"

          >

            تأكيد الإجابة

          </button>


        )}







        {checked && (


          <button

            onClick={nextQuestion}

            className="bg-green-700 text-white px-6 py-3 rounded-xl mt-5"

          >

            التالي ➡️

          </button>


        )}





      </div>



    </main>


  );


}