"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Props = {
  units: number;
  lessons: number;
  students: number;
  quizzes: number;
};

export default function DashboardChart({
  units,
  lessons,
  students,
  quizzes,
}: Props) {
  const data = [
    {
      name: "الوحدات",
      العدد: units,
    },
    {
      name: "الدروس",
      العدد: lessons,
    },
    {
      name: "الطلاب",
      العدد: students,
    },
    {
      name: "الاختبارات",
      العدد: quizzes,
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10284D] p-6">
      <h2 className="mb-6 text-2xl font-black text-[#D4AF37]">
        📊 إحصائيات الأكاديمية
      </h2>

      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#ffffff20"
            />

            <XAxis
              dataKey="name"
              stroke="#ffffff"
            />

            <YAxis stroke="#ffffff" />

            <Tooltip />

            <Bar
              dataKey="العدد"
              fill="#D4AF37"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}