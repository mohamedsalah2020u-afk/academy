import { supabase } from "./supabase";

export async function uploadLogo(file: File): Promise<string | null> {
  try {
    console.log("بدء رفع الملف:", file.name, "الحجم:", file.size);

    const fileExt = file.name.split(".").pop();
    const fileName = `logo-${Date.now()}.${fileExt}`;
    const filePath = `logos/${fileName}`;

    console.log("المسار:", filePath);
    console.log("اسم الـ Bucket:", "images");

    const { data, error } = await supabase.storage
      .from("images")
      .upload(filePath, file);

    if (error) {
      console.error("خطأ Supabase:", error.message);
      console.error("تفاصيل الخطأ:", error);
      return null;
    }

    console.log("تم الرفع بنجاح:", data);

    const urlData = supabase.storage.from("images").getPublicUrl(filePath);
    console.log("الرابط:", urlData.data.publicUrl);

    return urlData.data.publicUrl;
  } catch (err: any) {
    console.error("خطأ عام:", err.message);
    return null;
  }
}