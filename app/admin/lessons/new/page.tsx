"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { uploadPdf, uploadVideo } from "@/app/lib/storage";
import { useRouter } from "next/navigation";

export default function NewLessonPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [grade, setGrade] = useState("");

  const [units, setUnits] = useState<any[]>([]);
  const [unitId, setUnitId] = useState("");

  const [pdf, setPdf] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  async function getUnits(selectedGrade: string) {
    setGrade(selectedGrade);
    setUnitId("");

    const { data, error } = await supabase
      .from("units")
      .select("*")
      .eq("grade", selectedGrade)
      .order("order", { ascending: true });

    if (error) {
      console.log(error);
      return;
    }

    setUnits(data || []);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      let pdfUrl = "";
      let videoUrl = "";

      if (video) {
        videoUrl = await uploadVideo(video);
      }

      if (pdf) {
        pdfUrl = await uploadPdf(pdf);
      }

      const { error } = await supabase.from("lessons").insert([
        {
          title,
          description,
          grade,
          unit_id: Number(unitId),
          video_url: videoUrl,
          file_url: pdfUrl,
        },
      ]);

      if (error) {
        console.log(error);
        throw error;
      }

      alert("✅ تم إضافة الدرس بنجاح");
      router.push("/admin/lessons");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div dir="rtl" className="space-y-8">
      <h1 className="text-4xl font-black text-[#D4AF37]">
        ➕ إضافة درس جديد
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 space-y-4"
      >
        <input
          className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-4 text-white"
          placeholder="عنوان الدرس"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-4 text-white h-32"
          placeholder="وصف الدرس"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-4 text-white"
          value={grade}
          onChange={(e) => getUnits(e.target.value)}
          required
        >
          <option value="">اختر الصف الدراسي</option>
          <option value="الصف الأول الإعدادي">الصف الأول الإعدادي</option>
          <option value="الصف الثاني الإعدادي">الصف الثاني الإعدادي</option>
          <option value="الصف الثالث الإعدادي">الصف الثالث الإعدادي</option>
          <option value="الصف الأول الثانوي">الصف الأول الثانوي</option>
        </select>

        <select
          className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-4 text-white"
          value={unitId}
          onChange={(e) => setUnitId(e.target.value)}
          required
        >
          <option value="">اختر الوحدة</option>
          {units.map((unit) => (
            <option key={unit.id} value={unit.id}>
              {unit.title}
            </option>
          ))}
        </select>

        <div>
          <label className="block mb-2 text-white/70">
            فيديو الدرس 🎬
          </label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files?.[0] || null)}
            className="w-full text-white"
          />
        </div>

        <div>
          <label className="block mb-2 text-white/70">
            ملف PDF 📄
          </label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setPdf(e.target.files?.[0] || null)}
            className="w-full text-white"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-[#D4AF37] hover:bg-[#c9a432] text-black font-bold p-4 rounded-xl transition disabled:opacity-50"
        >
          {loading ? "جاري الرفع والحفظ..." : "حفظ الدرس"}
        </button>
      </form>
    </div>
  );
}