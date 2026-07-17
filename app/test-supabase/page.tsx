import { supabase } from "../lib/supabase";

export default async function TestSupabase() {

  const { data, error } = await supabase
    .from("students")
    .select("*");

  return (
    <main>
      <h1>اختبار Supabase</h1>

      {error && (
        <p>
          حصل خطأ: {error.message}
        </p>
      )}

      {data && (
        <pre>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}

    </main>
  );
}