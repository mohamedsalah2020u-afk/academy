import { supabase } from "./supabase";

export type SettingsData = {
  id?: number;
  academy_name: string;
  description: string;
  phone: string;
  whatsapp: string;
  facebook: string;
  telegram: string;
  youtube: string;
  logo_url?: string;
};

// جلب الإعدادات
export async function getSettings(): Promise<SettingsData | null> {
  try {
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .eq("id", 1)
      .single();

    if (error) {
      console.error("خطأ في جلب الإعدادات:", error);
      return null;
    }

    return data as SettingsData;
  } catch (err) {
    console.error("خطأ في جلب الإعدادات:", err);
    return null;
  }
}

// تحديث الإعدادات
export async function updateSettings(
  newSettings: Partial<SettingsData>
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from("settings")
      .update(newSettings)
      .eq("id", 1);

    if (error) {
      console.error("خطأ في تحديث الإعدادات:", error);
      return false;
    }

    return true;
  } catch (err) {
    console.error("خطأ في تحديث الإعدادات:", err);
    return false;
  }
}