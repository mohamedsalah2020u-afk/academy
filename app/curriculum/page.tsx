import CourseCard from "../components/CourseCard";

export default function Curriculum() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">

      <h1 className="mb-10 text-center text-5xl font-bold text-blue-700">
        المناهج التعليمية
      </h1>

      <div className="grid gap-8 md:grid-cols-3">

        <CourseCard
          title="الصف الأول الإعدادي"
          description="رحلة التأسيس في الدراسات الاجتماعية"
          emoji="📘"
        />

        <CourseCard
          title="الصف الثاني الإعدادي"
          description="تعمق أكثر في التاريخ والجغرافيا"
          emoji="📗"
        />

        <CourseCard
          title="الصف الثالث الإعدادي"
          description="طريقك للتفوق في الشهادة الإعدادية"
          emoji="🏆"
        />

      </div>

    </main>
  );
}