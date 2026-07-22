type StudentHeaderProps = {
  name: string;
  grade: string;
};

export default function StudentHeader({
  name,
  grade,
}: StudentHeaderProps) {
  return (
    <section
      className="
      bg-gradient-to-r
      from-blue-700
      to-blue-500
      text-white
      rounded-3xl
      p-8
      shadow-xl
      mb-8
      "
    >
      <h1
        className="
        text-3xl
        font-bold
        mb-5
        "
      >
        📊 سجل الاختبارات
      </h1>

      <p className="text-xl">
        👨‍🎓 {name}
      </p>

      <p className="mt-2">
        🎓 {grade}
      </p>
    </section>
  );
}