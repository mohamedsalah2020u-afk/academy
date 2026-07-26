import { supabase } from "./supabase";

export type SiteContent = {
  id: number;

  academy_name: string;
  teacher_name: string;

  hero_title: string;
  hero_description: string;
  hero_button_text: string;
  hero_button_link: string;
  hero_image: string;

  about_title: string;
  about_description: string;
  about_image: string;

  footer_text: string;

  created_at?: string;
};

export async function getSiteContent(): Promise<SiteContent | null> {
  const { data, error } = await supabase
    .from("site_content")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) {
    console.error("خطأ أثناء جلب محتوى الموقع:", error);
    return null;
  }

  return data as SiteContent;
}

export async function updateSiteContent(
  content: Partial<Omit<SiteContent, "id" | "created_at">>
): Promise<boolean> {
  const { error } = await supabase
    .from("site_content")
    .update(content)
    .eq("id", 1);

  if (error) {
    console.error("خطأ أثناء تحديث محتوى الموقع:", error);
    return false;
  }

  return true;
}