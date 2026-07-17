"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import Link from "next/link";

export default function StudentResults() {
  const [student, setStudent] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedStudent = localStorage.getItem("student");

    if (!savedStudent) {
      setLoading(false);
      return;
    }

    const studentData = JSON.parse(savedStudent);
    setStudent(studentData);

    async function getResults() {
      const { data, error } = await supabase
        .from("results")
        .select("*")
        .eq("student_id", studentData.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
      } else {
        setResults(data || []);
      }

      setLoading(false);
    }

    getResults();
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          جاري تحميل النتائج...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-right">

          <h1 className="text-3xl font-bold mb-3">
            ⭐ نتائج الطالب
          </h1>

          {student && (
            <p className="text-lg">
              {student.name}
            </p>
          )}

        </div>

        {results.length === 0 ? (
          <div className="bg-white rounded-2xl shadow p-8 text-center">

            <h2 className="text-2xl font-bold mb-3">
              لا توجد نتائج حتى الآن
            </h2>

          </div>
        ) : (
          <div className="space-y-4">

            {results.map((result) => (

              <div
                key={result.id}
                className="bg-white rounded-2xl shadow p-6"
              >

                <h2 className="text-xl font-bold mb-2">
                  📚 الدرس رقم {result.lesson_id}
                </h2>

                <p className="text-lg">
                  🏆 الدرجة: {result.score} / {result.total_questions}
                </p>

                <p className="text-gray-500 mt-2">
                  📅 {new Date(result.created_at).toLocaleString("ar-EG")}
                </p>

              </div>

            ))}

          </div>
        )}

        <div className="mt-8">

          <Link
            href="/student/dashboard"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl"
          >
            ⬅️ الرجوع للوحة الطالب
          </Link>

        </div>

      </div>

    </main>
  );
}