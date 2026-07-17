"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { useRouter } from "next/navigation";


export default function AddQuizPage() {

  const router = useRouter();


  const [lessons, setLessons] = useState<any[]>([]);

  const [lessonId, setLessonId] = useState("");

  const [question, setQuestion] = useState("");

  const [optionA, setOptionA] = useState("");

  const [optionB, setOptionB] = useState("");

  const [optionC, setOptionC] = useState("");

  const [optionD, setOptionD] = useState("");

  const [correctAnswer, setCorrectAnswer] = useState("");

  const [loading, setLoading] = useState(false);



  useEffect(() => {

    async function getLessons() {

      const { data, error } = await supabase
        .from("lessons")
        .select("*")
        .order("id", {
          ascending: true
        });


      if (error) {

        console.log(error);

        return;

      }


      setLessons(data || []);

    }


    getLessons();


  }, []);






  async function addQuiz() {


    if (
      !lessonId ||
      !question ||
      !optionA ||
      !optionB ||
      !optionC ||
      !optionD ||
      !correctAnswer
    ) {

      alert("من فضلك أكمل كل البيانات");

      return;

    }



    setLoading(true);



    const { error } = await supabase
      .from("quizzes")
      .insert([

        {

          lesson_id: Number(lessonId),

          question: question,

          option_a: optionA,

          option_b: optionB,

          option_c: optionC,

          option_d: optionD,

          correct_answer: correctAnswer

        }

      ]);



    setLoading(false);



    if (error) {

      console.log(error);

      alert("حدث خطأ أثناء إضافة السؤال");

      return;

    }



    alert("تم إضافة السؤال بنجاح 🎉");


    router.push("/quizzes");


  }





  return (

    <main className="min-h-screen bg-gray-100 py-10">


      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow p-8">


        <h1 className="text-3xl font-bold text-center mb-8">
          📝 إضافة سؤال اختبار
        </h1>




        <select

          className="w-full border p-3 rounded-lg mb-4"

          value={lessonId}

          onChange={(e)=>setLessonId(e.target.value)}

        >

          <option value="">
            اختر الدرس
          </option>


          {lessons.map((lesson)=>(

            <option

              key={lesson.id}

              value={lesson.id}

            >

              {lesson.title}

            </option>

          ))}


        </select>






        <input

          className="w-full border p-3 rounded-lg mb-4"

          placeholder="اكتب السؤال"

          value={question}

          onChange={(e)=>setQuestion(e.target.value)}

        />






        <input

          className="w-full border p-3 rounded-lg mb-4"

          placeholder="الإجابة الأولى"

          value={optionA}

          onChange={(e)=>setOptionA(e.target.value)}

        />





        <input

          className="w-full border p-3 rounded-lg mb-4"

          placeholder="الإجابة الثانية"

          value={optionB}

          onChange={(e)=>setOptionB(e.target.value)}

        />





        <input

          className="w-full border p-3 rounded-lg mb-4"

          placeholder="الإجابة الثالثة"

          value={optionC}

          onChange={(e)=>setOptionC(e.target.value)}

        />





        <input

          className="w-full border p-3 rounded-lg mb-4"

          placeholder="الإجابة الرابعة"

          value={optionD}

          onChange={(e)=>setOptionD(e.target.value)}

        />






        <select

          className="w-full border p-3 rounded-lg mb-6"

          value={correctAnswer}

          onChange={(e)=>setCorrectAnswer(e.target.value)}

        >

          <option value="">
            اختر الإجابة الصحيحة
          </option>

          <option value="option_a">
            الإجابة الأولى
          </option>

          <option value="option_b">
            الإجابة الثانية
          </option>

          <option value="option_c">
            الإجابة الثالثة
          </option>

          <option value="option_d">
            الإجابة الرابعة
          </option>


        </select>






        <button

          onClick={addQuiz}

          disabled={loading}

          className="w-full bg-blue-900 text-white p-3 rounded-xl text-lg"

        >

          {loading ? "جاري الحفظ..." : "حفظ السؤال"}

        </button>




      </div>


    </main>

  );

}