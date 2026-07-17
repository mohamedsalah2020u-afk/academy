import Link from "next/link";
import { supabase } from "../lib/supabase";
import DeleteStudent from "../components/DeleteStudent";

export default async function StudentsPage() {

  const { data: students, error } = await supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });


  if (error) {
    return (
      <div className="p-10 text-center text-red-600">
        حدث خطأ أثناء تحميل الطلاب
      </div>
    );
  }


  return (

    <main className="min-h-screen bg-gray-100 p-8">

      <div className="mx-auto max-w-5xl">


        <h1 className="mb-8 text-3xl font-bold text-gray-800">
          📚 قائمة الطلاب
        </h1>


        <div className="overflow-hidden rounded-xl bg-white shadow">


          <table className="w-full text-center">


            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="p-4">
                  الاسم
                </th>

                <th className="p-4">
                  رقم الهاتف
                </th>

                <th className="p-4">
                  الصف الدراسي
                </th>

                <th className="p-4">
                  الإجراءات
                </th>

              </tr>

            </thead>



            <tbody>


              {students?.map((student) => (


                <tr
                  key={student.id}
                  className="border-b hover:bg-gray-50"
                >


                  <td className="p-4">
                    {student.name}
                  </td>


                  <td className="p-4">
                    {student.phone || "-"}
                  </td>


                  <td className="p-4">
                    {student.grade || "-"}
                  </td>



                  <td className="p-4">


                    <div className="flex justify-center gap-3">


                      <Link
                        href={`/student/${student.id}`}
                        className="rounded-lg bg-green-600 px-4 py-2 text-white"
                      >
                        👤 الملف
                      </Link>



                      <Link
                        href={`/edit-student/${student.id}`}
                        className="rounded-lg bg-yellow-400 px-4 py-2 text-white"
                      >
                        ✏️ تعديل
                      </Link>



                      <DeleteStudent id={student.id} />


                    </div>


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