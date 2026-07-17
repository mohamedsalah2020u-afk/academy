import { supabase } from "../lib/supabase";

export default async function ResultsPage() {


  const { data: results, error } = await supabase
    .from("results")
    .select(`
      id,
      score,
      total_questions,
      created_at,
      students (
        name
      ),
      lessons (
        title
      )
    `)
    .order("created_at", {
      ascending: false
    });



  if (error) {

    return (
      <div className="p-10 text-center text-red-600">
        حدث خطأ أثناء تحميل النتائج
      </div>
    );

  }




  return (

    <main
      dir="rtl"
      className="min-h-screen bg-gray-100 p-8"
    >

      <div className="max-w-6xl mx-auto">


        <h1 className="text-3xl font-bold mb-8">
          📊 نتائج الاختبارات
        </h1>



        <div className="bg-white rounded-2xl shadow overflow-hidden">


          <table className="w-full text-center">


            <thead className="bg-blue-900 text-white">

              <tr>

                <th className="p-4">
                  الطالب
                </th>

                <th className="p-4">
                  الدرس
                </th>

                <th className="p-4">
                  الدرجة
                </th>

                <th className="p-4">
                  التاريخ
                </th>

              </tr>

            </thead>



            <tbody>


              {(results || []).map((result:any)=>(


                <tr
                  key={result.id}
                  className="border-b"
                >


                  <td className="p-4">

                    {result.students?.name || "-"}

                  </td>


                  <td className="p-4">

                    {result.lessons?.title || "-"}

                  </td>


                  <td className="p-4 font-bold">

                    {result.score}/{result.total_questions}

                  </td>


                  <td className="p-4">

                    {new Date(result.created_at)
                    .toLocaleDateString("ar-EG")}

                  </td>


                </tr>


              ))}


            </tbody>


          </table>


        </div>


      </div>


    </main>

  );

}