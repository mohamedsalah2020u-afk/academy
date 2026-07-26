import { supabase } from "./supabase";

export type Student = {
  id: number;
  name: string;
  phone: string;
  grade: string;
  lessons: string;
  role: string;
  created_at?: string;
};

// جلب جميع الطلاب
export async function getStudents(): Promise<Student[]> {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("خطأ أثناء جلب الطلاب:", error);
    return [];
  }

  return data ?? [];
}

// جلب طالب واحد
export async function getStudent(
  id: number
): Promise<Student | null> {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("خطأ أثناء جلب الطالب:", error);
    return null;
  }

  return data;
}

// إضافة طالب
export async function createStudent(
  student: Omit<Student, "id" | "created_at">
): Promise<boolean> {
  const { error } = await supabase
    .from("students")
    .insert([student]);

  if (error) {
    console.error("خطأ أثناء إضافة الطالب:", error);
    return false;
  }

  return true;
}

// تعديل طالب
export async function updateStudent(
  id: number,
  student: Partial<Student>
): Promise<boolean> {
  const { error } = await supabase
    .from("students")
    .update(student)
    .eq("id", id);

  if (error) {
    console.error("خطأ أثناء تعديل الطالب:", error);
    return false;
  }

  return true;
}

// حذف طالب
export async function deleteStudent(
  id: number
): Promise<boolean> {
  const { error } = await supabase
    .from("students")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("خطأ أثناء حذف الطالب:", error);
    return false;
  }

  return true;
}