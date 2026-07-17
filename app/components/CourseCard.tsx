type CourseCardProps = {
  title: string;
  description: string;
  emoji: string;
};

export default function CourseCard({
  title,
  description,
  emoji,
}: CourseCardProps) {
  return (
    <div className="rounded-3xl bg-white p-8 text-center shadow-xl transition hover:-translate-y-2">

      <div className="mb-4 text-6xl">
        {emoji}
      </div>

      <h2 className="mb-3 text-2xl font-bold text-blue-700">
        {title}
      </h2>

      <p className="mb-6 text-gray-600">
        {description}
      </p>

      <button className="rounded-full bg-blue-700 px-8 py-3 text-white transition hover:bg-blue-900">
        ابدأ رحلتك يا بطل 🚀
      </button>

    </div>
  );
}