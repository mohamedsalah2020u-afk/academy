"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

export default function StatsCards() {

  const [stats, setStats] = useState({
    count: 0,
    average: 0,
    best: 0,
    attempts: 0,
  });

  const studentId = 5;


  useEffect(() => {

    async function getStats() {

      const { data, error } = await supabase
        .from("results")
        .select("score,total_questions")
        .eq("student_id", studentId);


      if (error) {
        console.log(error);
        return;
      }


      if (data && data.length > 0) {

        const percentages = data.map((item) =>
          Math.round(
            (item.score / item.total_questions) * 100
          )
        );


        const average = Math.round(
          percentages.reduce(
            (sum, value) => sum + value,
            0
          ) / percentages.length
        );


        const best = Math.max(
          ...percentages
        );


        setStats({
          count: data.length,
          average,
          best,
          attempts: data.length,
        });

      }

    }


    getStats();

  }, []);



  return (

    <section className="grid grid-cols-1 md:grid-cols-4 gap-5">


      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-gray-500">
          📚 عدد الاختبارات
        </h3>

        <p className="text-3xl font-bold text-blue-600 mt-2">
          {stats.count}
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-gray-500">
          🎯 متوسط الدرجات
        </h3>

        <p className="text-3xl font-bold text-green-600 mt-2">
          {stats.average}%
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-gray-500">
          🏆 أفضل نتيجة
        </h3>

        <p className="text-3xl font-bold text-yellow-600 mt-2">
          {stats.best}%
        </p>
      </div>


      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-gray-500">
          📝 المحاولات
        </h3>

        <p className="text-3xl font-bold text-purple-600 mt-2">
          {stats.attempts}
        </p>
      </div>


    </section>

  );
}