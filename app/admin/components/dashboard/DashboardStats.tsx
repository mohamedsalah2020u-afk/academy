type Stats = {
  units: number;
  lessons: number;
  students: number;
  quizzes: number;
};

type DashboardStatsProps = {
  stats: Stats;
  loading: boolean;
};

export default function DashboardStats({
  stats,
  loading,
}: DashboardStatsProps) {
  const cards = [
    {
      title: "🌍 الوحدات",
      value: stats.units,
      color: "text-yellow-400",
    },
    {
      title: "📚 الدروس",
      value: stats.lessons,
      color: "text-blue-400",
    },
    {
      title: "👨‍🎓 الطلاب",
      value: stats.students,
      color: "text-green-400",
    },
    {
      title: "📝 الاختبارات",
      value: stats.quizzes,
      color: "text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-white/10 bg-[#10284D] p-6"
        >
          <h3 className="text-lg font-bold">{card.title}</h3>

          <p className={`mt-4 text-5xl font-black ${card.color}`}>
            {loading ? "..." : card.value}
          </p>
        </div>
      ))}
    </div>
  );
}