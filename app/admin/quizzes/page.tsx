"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getQuizzes, deleteQuiz, Quiz } from "@/app/lib/quizzes";

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadQuizzes() {
    try {
      const data = await getQuizzes();
      setQuizzes(data);
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء تحميل الأسئلة");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function handleDelete(id: number) {
    const ok = window.confirm("هل تريد حذف السؤال؟");
    if (!ok) return;

    try {
      await deleteQuiz(id);
      setQuizzes((prev) => prev.filter((q) => q.id !== id));
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء الحذف");
    }
  }

  if (loading) {
    return <div className="p-6 text-white">جاري تحميل الأسئلة...</div>;
  }

  return (
    <div className="text-white">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-black">الاختبارات</h1>

        <Link
          href="/admin/quizzes/new"
          className="rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
        >
          إضافة سؤال
        </Link>
      </div>

      {quizzes.length === 0 ? (
        <div className="rounded-lg border border-white/20 p-8 text-center text-white">
          لا توجد أسئلة حتى الآن.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-white/20">
          <table className="w-full border-collapse">
            <thead
              style={{
                backgroundColor: "#1E293B",
                color: "#FFFFFF",
              }}
            >
              <tr>
                <th className="p-4 text-right font-bold">الدرس</th>
                <th className="p-4 text-center font-bold">رقم السؤال</th>
                <th className="p-4 text-right font-bold">السؤال</th>
                <th className="p-4 text-center font-bold">الإجراءات</th>
              </tr>
            </thead>

            <tbody>
              {quizzes.map((quiz) => (
                <tr
                  key={quiz.id}
                  className="border-t border-white/20 transition hover:bg-white/5"
                >
                  <td className="p-4 font-semibold">
                    {quiz.lessons?.title ?? "-"}
                  </td>

                  <td className="p-4 text-center">
                    {quiz.question_number ?? "-"}
                  </td>

                  <td className="p-4">
                    {quiz.question}
                  </td>

                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleDelete(quiz.id)}
                      className="rounded-md bg-red-600 px-4 py-2 font-bold text-white transition hover:bg-red-700"
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}