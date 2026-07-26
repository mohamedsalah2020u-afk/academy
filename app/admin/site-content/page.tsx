"use client";

import { useEffect, useState } from "react";
import {
  getSiteContent,
  updateSiteContent,
  SiteContent,
} from "@/app/lib/site-content";

import { Save, FileText } from "lucide-react";

export default function SiteContentPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<SiteContent>({
    id: 1,
    academy_name: "",
    hero_title: "",
    hero_description: "",
    hero_button_text: "",
    hero_button_link: "",
    hero_image: "",
    about_title: "",
    about_description: "",
    about_image: "",
    footer_text: "",
    teacher_name: "",
  });

  useEffect(() => {
    loadContent();
  }, []);

  async function loadContent() {
    setLoading(true);

    const data = await getSiteContent();

    if (data) {
      setForm(data);
    }

    setLoading(false);
  }

  async function saveContent() {
    setSaving(true);

    const success = await updateSiteContent(form);

    setSaving(false);

    if (success) {
      alert("✅ تم حفظ محتوى الموقع");
    } else {
      alert("❌ حدث خطأ أثناء الحفظ");
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-xl font-bold text-white">
        جارٍ تحميل البيانات...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div className="flex items-center gap-3">
        <FileText size={34} className="text-[#D4AF37]" />

        <div>
          <h1 className="text-4xl font-black text-[#D4AF37]">
            إدارة محتوى الموقع
          </h1>

          <p className="mt-2 text-white/60">
            تعديل النصوص الرئيسية للموقع.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#10284D] p-8">

        <div className="grid gap-6">

          <div>
            <label className="mb-2 block font-bold">
              اسم الأكاديمية
            </label>

            <input
              value={form.academy_name}
              onChange={(e) =>
                setForm({
                  ...form,
                  academy_name: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">
              اسم الأستاذ
            </label>

            <input
              value={form.teacher_name}
              onChange={(e) =>
                setForm({
                  ...form,
                  teacher_name: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">
              عنوان الـ Hero
            </label>

            <input
              value={form.hero_title}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero_title: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-bold">
              وصف الـ Hero
            </label>

            <textarea
              rows={4}
              value={form.hero_description}
              onChange={(e) =>
                setForm({
                  ...form,
                  hero_description: e.target.value,
                })
              }
              className="w-full rounded-xl bg-[#07182F] p-3"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-bold">
                نص الزر
              </label>

              <input
                value={form.hero_button_text}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hero_button_text: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-[#07182F] p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-bold">
                رابط الزر
              </label>

              <input
                value={form.hero_button_link}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hero_button_link: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-[#07182F] p-3"
              />
            </div>

          </div>

        </div>

        <button
          onClick={saveContent}
          disabled={saving}
          className="mt-8 flex items-center gap-2 rounded-xl bg-[#D4AF37] px-8 py-4 font-black text-[#07182F] transition hover:bg-yellow-300"
        >
          <Save size={20} />

          {saving ? "جارٍ الحفظ..." : "حفظ المحتوى"}
        </button>

      </div>

    </div>
  );
}