"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";
import { uploadPdf, uploadVideo } from "@/app/lib/storage";
import { useRouter } from "next/navigation";

export default function AddLessonPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [grade, setGrade] = useState("");
  const [unit, setUnit] = useState("");

  const [pdf, setPdf] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("student");

    if (!user) {
      router.replace("/login");
      return;
    }

    const student = JSON.parse(user);

    if (student.role !== "teacher") {
      router.replace("/login");
    }
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      let pdfUrl = "";
      let videoUrl = "";

      // رفع الفيديو
      if (video) {
        console.log("Starting Video upload");
        videoUrl = await uploadVideo(video);
        console.log("Video URL:", videoUrl);
      }

      // رفع ملف PDF
      if (pdf) {
        console.log("Starting PDF upload");
        pdfUrl = await uploadPdf(pdf);
        console.log("PDF URL:", pdfUrl);
      }

      const { error } = await supabase
        .from("lessons")
        .insert([
          {
            title,
            description,
            grade,
            unit,
            video_url: videoUrl,
            file_url: pdfUrl,
          },
        ]);

      if (error) {
        console.log("DATABASE ERROR:", error);
        throw error;
      }

      alert("تم إضافة الدرس بنجاح ✅");

      router.push("/manage-lessons");
    } catch (error: any) {
      console.log("FULL ERROR:", error);

      alert(JSON.stringify(error, null, 2));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        إضافة درس جديد
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          className="w-full border p-3 rounded"
          placeholder="عنوان الدرس"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="w-full border p-3 rounded"
          placeholder="وصف الدرس"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="w-full border p-3 rounded"
          placeholder="الصف"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <input
          className="w-full border p-3 rounded"
          placeholder="الوحدة"
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />

        <div>
          <label className="block mb-2">
            فيديو الدرس 🎬
          </label>

          <input
            type="file"
            accept="video/*"
            onChange={(e) =>
              setVideo(e.target.files?.[0] || null)
            }
          />
        </div>

        <div>
          <label className="block mb-2">
            ملف PDF 📄
          </label>

          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setPdf(e.target.files?.[0] || null)
            }
          />
        </div>

        <button
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          {loading
            ? "جاري الرفع والحفظ..."
            : "حفظ الدرس"}
        </button>
      </form>
    </div>
  );
}