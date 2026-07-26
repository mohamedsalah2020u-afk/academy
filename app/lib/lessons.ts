import { supabase } from "./supabase";

export type Lesson = {
  id: number;
  title: string;
  description: string;
  grade: string;
  video_url: string;
  file_url: string;
  unit: string;
  lesson_order: number;
  is_free: boolean;
  unit_id: number;
  created_at?: string;
};

// جلب جميع الدروس
export async function getLessons(): Promise<Lesson[]> {
  const { data, error } = await supabase
    .from("lessons")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("خطأ أثناء جلب الدروس:", error);
    return [];
  }

  return data ?? [];
}

// جلب درس واحد
export async function getLesson(id: number): Promise<Lesson | null> {
  const { data, error } = await supabase
    .from("lessons")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("خطأ أثناء جلب الدرس:", error);
    return null;
  }

  return data;
}

// إضافة درس
export async function createLesson(
  lesson: Omit<Lesson, "id" | "created_at">
): Promise<boolean> {
  const { error } = await supabase
    .from("lessons")
    .insert([lesson]);

  if (error) {
    console.error("خطأ أثناء إضافة الدرس:", error);
    return false;
  }

  return true;
}

// تعديل درس
export async function updateLesson(
  id: number,
  lesson: Partial<Lesson>
): Promise<boolean> {
  const { error } = await supabase
    .from("lessons")
    .update(lesson)
    .eq("id", id);

  if (error) {
    console.error("خطأ أثناء تعديل الدرس:", error);
    return false;
  }

  return true;
}

// حذف درس
export async function deleteLesson(id: number): Promise<boolean> {
  const { error } = await supabase
    .from("lessons")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("خطأ أثناء حذف الدرس:", error);
    return false;
  }

  return true;
}