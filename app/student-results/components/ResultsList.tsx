"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Result = {
  id: number;
  score: number;
  total_questions: number;
  created_at: string;
  lessons:
    | {
        title: string;
      }[]
    | null;
};

export default function ResultsList() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);

  const studentId = 5;

  useEffect(() => {
    async function getResults() {
      const { data, error } = await supabase
        .from("results")
        .select(`
          id,
          score,
          total_questions,
          created_at,
          lessons (
            title
          )
        `)
        .eq("student_id", studentId)
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        console.log(error);
        setLoading(false);
        return;
      }

      setResults((data as Result[]) || []);
      setLoading(false);
    }

    getResults();
  }, []);

  if (loading) {
    return (
      <section className="rounded-3xl bg-white p-6 shadow">
        جاري تحميل النتائج...
      </section>
    );
  }

  return (
    <section className="rounded-3xl bg-white p-6 shadow">
      <h2 className="mb-5 text-2xl font-bold">
        📋 آخر النتائج
      </h2>      {results.length === 0 ? (
        <p className="text-gray-500">
          لا توجد نتائج حالياً
        </p>
      ) : (
        <div className="space-y-4">

          {results.map((result) => {

            const percentage = Math.round(
              (result.score / result.total_questions) * 100
            );

            return (
              <div
                key={result.id}
                className="rounded-2xl border p-4"
              >

                <h3 className="text-lg font-bold">
                  📚 {result.lessons?.[0]?.title || "اختبار"}
                </h3>

                <p>
                  🎯 الدرجة: {result.score} / {result.total_questions}
                </p>

                <p>
                  📊 النسبة: {percentage}%
                </p>

                <p>
                  📅 التاريخ:{" "}
                  {new Date(result.created_at).toLocaleDateString("ar-EG")}
                </p>

                <p>
                  {percentage >= 50
                    ? "✅ ناجح"
                    : "❌ يحتاج مراجعة"}
                </p>

              </div>
            );

          })}

        </div>
      )}

    </section>
  );
}