"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUnit } from "@/app/lib/units";

const STAGES = [
  { value: "إعدادي", label: "إعدادي" },
  { value: "ثانوي", label: "ثانوي" },
];

const GRADES = [
  { value: "الأول", label: "الأول" },
  { value: "الثاني", label: "الثاني" },
  { value: "الثالث", label: "الثالث" },
];

const TERMS = [
  { value: "الأول", label: "الترم الأول" },
  { value: "الثاني", label: "الترم الثاني" },
];

export default function NewUnitPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [stage, setStage] = useState("إعدادي");
  const [grade, setGrade] = useState("الأول");
  const [term, setTerm] = useState("الأول");
  const [order, setOrder] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!title.trim()) {
      setError("من فضلك اكتب عنوان الوحدة.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await createUnit({
        title,
        stage,
        grade,
        term,
        order,
      });

      router.push("/admin/units");
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء الحفظ.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-black text-[#D4AF37]">
          إضافة وحدة جديدة
        </h1>

        <p className="mt-2 text-white/60">
          أدخل بيانات الوحدة.
        </p>
      </div>

      <div className="space-y-5 rounded-2xl border border-white/10 bg-[#10284D] p-6">

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            المرحلة
          </label>

          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            {STAGES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            الصف
          </label>

          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            {GRADES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            الترم
          </label>

          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            {TERMS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            عنوان الوحدة
          </label>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: سكان قارة أفريقيا"
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white placeholder:text-white/30"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white">
            ترتيب الوحدة
          </label>

          <input
            type="number"
            value={order}
            min={1}
            onChange={(e) => setOrder(Number(e.target.value))}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          />
        </div>

        {error && (
          <div className="rounded-xl bg-red-600/20 p-3 text-red-300">
            {error}
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={() => router.push("/admin/units")}
          className="rounded-xl border border-white/10 px-5 py-3 text-white"
        >
          إلغاء
        </button>

        <button
          onClick={handleSave}
          disabled={loading}
          className="rounded-xl bg-[#D4AF37] px-5 py-3 font-black text-[#07182F]"
        >
          {loading ? "جاري الحفظ..." : "حفظ الوحدة"}
        </button>
      </div>
    </div>
  );
}