"use client";

import { useEffect, useState } from "react";
import { getDashboardData, DashboardData } from "@/app/lib/dashboard";

import TopBar from "./components/layout/TopBar";

import DashboardStats from "./components/dashboard/DashboardStats";
import DashboardAlerts from "./components/dashboard/DashboardAlerts";
import DashboardChart from "./components/dashboard/DashboardChart";
import QuickActions from "./components/dashboard/QuickActions";
import RecentLessons from "./components/dashboard/RecentLessons";
import RecentStudents from "./components/dashboard/RecentStudents";
import RecentQuizzes from "./components/dashboard/RecentQuizzes";
import RecentComments from "./components/dashboard/RecentComments";

export default function AdminPage() {
  const [data, setData] = useState<DashboardData>({
    stats: { units: 0, lessons: 0, students: 0, quizzes: 0 },
    waitingComments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const result = await getDashboardData();
      setData(result);
      setLoading(false);
    }

    loadData();
  }, []);

  return (
    <div className="space-y-8">
      {/* الشريط العلوي */}
      <TopBar waitingComments={data.waitingComments} />

      {/* الترحيب والعنوان */}
      <div>
        <h1 className="text-4xl font-black text-[#D4AF37]">
          لوحة إدارة الأكاديمية
        </h1>
        <p className="mt-3 text-white/70">
          مرحبًا بك في لوحة التحكم الخاصة بأكاديمية مستر محمد يوسف.
        </p>
      </div>

      {/* تنبيهات التعليقات والأسئلة */}
      <DashboardAlerts waitingComments={data.waitingComments} />

      {/* بطاقات الإحصائيات الأربعة */}
      <DashboardStats stats={data.stats} loading={loading} />

      {/* الرسم البياني التفاعلي بالإحصائيات */}
      <DashboardChart
        units={data.stats.units}
        lessons={data.stats.lessons}
        students={data.stats.students}
        quizzes={data.stats.quizzes}
      />

      {/* الإجراءات السريعة كأزرار */}
      <QuickActions />

      {/* قسم المتابعة (آخر الدروس، الطلاب، الاختبارات، التعليقات) */}
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
        <RecentLessons />
        <RecentStudents />
        <RecentQuizzes />
        <RecentComments />
      </div>
    </div>
  );
}