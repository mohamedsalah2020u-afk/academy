import StudentHeader from "./components/StudentHeader";
import StatsCards from "./StatsCards";
import ResultsList from "./components/ResultsList";

export default function StudentResultsPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">

      <div className="max-w-6xl mx-auto space-y-6">

        <StudentHeader
          name="عمر محمد صلاح"
          grade="الصف الثالث الإعدادي"
        />

        <StatsCards />

        <ResultsList />

      </div>

    </main>
  );
}