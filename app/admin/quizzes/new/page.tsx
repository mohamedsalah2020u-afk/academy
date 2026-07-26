"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getLessons, type Lesson } from "@/app/lib/lessons";
import { createQuiz } from "@/app/lib/quizzes";

export default function NewQuizPage() {
  const router = useRouter();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonId, setLessonId] = useState("");
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadLessons();
  }, []);

  async function loadLessons() {
    try {
      const data = await getLessons();
      setLessons(data);
    } catch (error) {
      console.error(error);
      alert("تعذر تحميل الدروس");
    }
  }

  async function addQuiz() {
    if (
      !lessonId ||
      !question.trim() ||
      !optionA.trim() ||
      !optionB.trim() ||
      !optionC.trim() ||
      !optionD.trim() ||
      !correctAnswer
    ) {
      alert("من فضلك أكمل جميع البيانات");
      return;
    }

    setLoading(true);

    try {
      await createQuiz({
        lesson_id: Number(lessonId),
        question,
        option_a: optionA,
        option_b: optionB,
        option_c: optionC,
        option_d: optionD,
        correct_answer: correctAnswer,
      });

      alert("✅ تم إضافة السؤال بنجاح");
      router.push("/admin/quizzes");
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء حفظ السؤال");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="space-y-8">
      <h1 className="text-4xl font-black text-[#D4AF37]">
        ➕ إضافة سؤال جديد
      </h1>

      <div className="max-w-3xl rounded-2xl border border-white/10 bg-[#1a1a2e] p-8 space-y-4">
        <select
          value={lessonId}
          onChange={(e) => setLessonId(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        >
          <option value="">اختر الدرس</option>

          {lessons.map((lesson) => (
            <option key={lesson.id} value={lesson.id}>
              {lesson.title}
            </option>
          ))}
        </select>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="اكتب السؤال"
          className="h-32 w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        />

        <input
          value={optionA}
          onChange={(e) => setOptionA(e.target.value)}
          placeholder="الإجابة الأولى"
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        />

        <input
          value={optionB}
          onChange={(e) => setOptionB(e.target.value)}
          placeholder="الإجابة الثانية"
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        />

        <input
          value={optionC}
          onChange={(e) => setOptionC(e.target.value)}
          placeholder="الإجابة الثالثة"
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        />

        <input
          value={optionD}
          onChange={(e) => setOptionD(e.target.value)}
          placeholder="الإجابة الرابعة"
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        />

        <select
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0f0f1a] p-4 text-white"
        >
          <option value="">اختر الإجابة الصحيحة</option>
          <option value="option_a">الإجابة الأولى</option>
          <option value="option_b">الإجابة الثانية</option>
          <option value="option_c">الإجابة الثالثة</option>
          <option value="option_d">الإجابة الرابعة</option>
        </select>

        <button
          onClick={addQuiz}
          disabled={loading}
          className="w-full rounded-xl bg-[#D4AF37] p-4 font-bold text-black transition hover:bg-[#c9a432] disabled:opacity-50"
        >
          {loading ? "جاري الحفظ..." : "💾 حفظ السؤال"}
        </button>
      </div>
    </div>
  );
}