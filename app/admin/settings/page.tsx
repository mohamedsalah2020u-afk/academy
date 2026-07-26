"use client";

import { useEffect, useState, ChangeEvent } from "react";
import {
  getSettings,
  updateSettings,
  SettingsData,
} from "@/app/lib/settings";
import { uploadLogo } from "@/app/lib/upload";

import { Save, Settings, Upload } from "lucide-react";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState<SettingsData>({
    academy_name: "",
    description: "",
    phone: "",
    whatsapp: "",
    facebook: "",
    telegram: "",
    youtube: "",
    logo_url: "",
  });

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    setLoading(true);
    const data = await getSettings();
    if (data) {
      setForm({
        academy_name: data.academy_name || "",
        description: data.description || "",
        phone: data.phone || "",
        whatsapp: data.whatsapp || "",
        facebook: data.facebook || "",
        telegram: data.telegram || "",
        youtube: data.youtube || "",
        logo_url: data.logo_url || "",
      });
    }
    setLoading(false);
  }

  async function handleLogoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const url = await uploadLogo(file);

    if (!url) {
      setUploading(false);
      alert("❌ فشل رفع اللوجو");
      return;
    }

    const saved = await updateSettings({ logo_url: url });

    setUploading(false);

    if (saved) {
      setForm((prev) => ({ ...prev, logo_url: url }));
      alert("✅ تم رفع وحفظ الشعار بنجاح");
    } else {
      alert("❌ تم رفع الصورة لكن فشل حفظ الرابط");
    }
  }

  async function save() {
    setSaving(true);

    const success = await updateSettings({
      academy_name: form.academy_name,
      description: form.description,
      phone: form.phone,
      whatsapp: form.whatsapp,
      facebook: form.facebook,
      telegram: form.telegram,
      youtube: form.youtube,
    });

    if (success) {
      alert("✅ تم حفظ الإعدادات بنجاح");
    } else {
      alert("❌ حدث خطأ أثناء الحفظ");
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-xl font-bold text-white">
        جارٍ تحميل الإعدادات...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Settings size={34} className="text-[#D4AF37]" />
        <div>
          <h1 className="text-4xl font-black text-[#D4AF37]">
            إعدادات الأكاديمية
          </h1>
          <p className="mt-2 text-white/60">
            يمكنك تغيير بيانات الأكاديمية ورفع الشعار من هنا.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#10284D] p-8">
        <div className="mb-8 border-b border-white/10 pb-8">
          <h2 className="mb-4 text-xl font-bold text-[#D4AF37]">
            شعار الأكاديمية
          </h2>

          <div className="flex flex-wrap items-center gap-6">
            {form.logo_url ? (
              <img
                src={form.logo_url}
                alt="Logo"
                className="h-24 w-24 rounded-xl bg-white/10 object-contain"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-xl bg-white/10 text-sm text-white/50">
                لا يوجد شعار
              </div>
            )}

            <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white transition hover:bg-blue-700">
              <Upload size={20} />
              {uploading ? "جارٍ الرفع والحفظ..." : "رفع شعار جديد"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-bold">اسم الأكاديمية</label>
            <input
              value={form.academy_name}
              onChange={(e) =>
                setForm({ ...form, academy_name: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">رقم الهاتف</label>
            <input
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block font-bold">الوصف</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">واتساب</label>
            <input
              value={form.whatsapp}
              onChange={(e) =>
                setForm({ ...form, whatsapp: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">فيسبوك</label>
            <input
              value={form.facebook}
              onChange={(e) =>
                setForm({ ...form, facebook: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">تيليجرام</label>
            <input
              value={form.telegram}
              onChange={(e) =>
                setForm({ ...form, telegram: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">يوتيوب</label>
            <input
              value={form.youtube}
              onChange={(e) =>
                setForm({ ...form, youtube: e.target.value })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="mt-8 flex items-center gap-2 rounded-xl bg-[#D4AF37] px-8 py-4 font-black text-[#07182F] transition hover:bg-yellow-300 disabled:opacity-50"
        >
          <Save size={20} />
          {saving ? "جارٍ الحفظ..." : "حفظ الإعدادات"}
        </button>
      </div>
    </div>
  );
}