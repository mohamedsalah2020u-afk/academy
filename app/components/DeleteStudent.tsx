"use client";

import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";

export default function DeleteStudent({ id }: { id: number }) {

  const router = useRouter();

  async function deleteStudent() {

    const confirmDelete = confirm(
      "هل أنت متأكد من حذف هذا الطالب؟"
    );

    if (!confirmDelete) return;


    const { error } = await supabase
      .from("students")
      .delete()
      .eq("id", id);


    if (error) {
      alert("حدث خطأ أثناء الحذف");
      return;
    }


    router.refresh();

  }


  return (
    <button
      onClick={deleteStudent}
      className="rounded-lg bg-red-600 px-4 py-2 text-white"
    >
      🗑️ حذف
    </button>
  );
}