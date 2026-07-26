import { supabase } from "./supabase";

export type DashboardStatsData = {
  units: number;
  lessons: number;
  students: number;
  quizzes: number;
};

export type DashboardData = {
  stats: DashboardStatsData;
  waitingComments: number;
};

export async function getDashboardData(): Promise<DashboardData> {
  try {
    const [
      { count: units },
      { count: lessons },
      { count: students },
      { count: quizzes },
      { data: comments },
    ] = await Promise.all([
      supabase.from("units").select("*", { count: "exact", head: true }),
      supabase.from("lessons").select("*", { count: "exact", head: true }),
      supabase.from("students").select("*", { count: "exact", head: true }),
      supabase.from("quizzes").select("*", { count: "exact", head: true }),
      supabase.from("lesson_comments").select("teacher_reply"),
    ]);

    let waitingComments = 0;

    if (comments) {
      waitingComments = comments.filter(
        (item) => !item.teacher_reply || item.teacher_reply.trim() === ""
      ).length;
    }

    return {
      stats: {
        units: units ?? 0,
        lessons: lessons ?? 0,
        students: students ?? 0,
        quizzes: quizzes ?? 0,
      },
      waitingComments,
    };
  } catch (error) {
    console.error("خطأ في جلب بيانات لوحة التحكم:", error);
    return {
      stats: {
        units: 0,
        lessons: 0,
        students: 0,
        quizzes: 0,
      },
      waitingComments: 0,
    };
  }
}