"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { ClipboardList } from "lucide-react";

type Quiz = {
  id: number;
  question: string;
};

export default function RecentQuizzes() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadQuizzes();
  }, []);

  async function loadQuizzes() {
    setLoading(true);
    const { data, error } = await supabase
      .from("quizzes")
      .select("id, question")
      .order("id", { ascending: false })
      .limit(5);

    if (!error && data) {
      setQuizzes(data);
    }
    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10284D] p-6 shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="text-[#D4AF37]" size={24} />
          <h2 className="text-xl font-black text-white">📝 آخر الاختبارات</h2>
        </div>
        <Link
          href="/admin/quizzes"
          className="text-sm font-bold text-blue-400 hover:text-blue-300"
        >
          عرض الكل
        </Link>
      </div>

      {loading ? (
        <p className="text-white/60 text-sm">جارٍ التحميل...</p>
      ) : quizzes.length === 0 ? (
        <p className="text-white/60 text-sm">لا توجد اختبارات مضافة.</p>
      ) : (
        <div className="space-y-3">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="rounded-xl border border-white/5 bg-[#07182F] p-4 hover:border-[#D4AF37]/30 transition"
            >
              <p className="text-sm font-bold text-white line-clamp-2">
                {quiz.question}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}