"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getUnitById, updateUnit } from "@/app/lib/units";

export default function EditUnitPage() {
  const params = useParams();
  const router = useRouter();

  const id = Number(params.id);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [stage, setStage] = useState("");
  const [grade, setGrade] = useState("");
  const [term, setTerm] = useState("");
  const [order, setOrder] = useState(1);

  useEffect(() => {
    loadUnit();
  }, []);

  async function loadUnit() {
    try {
      const unit = await getUnitById(id);

      setTitle(unit.title);
      setStage(unit.stage || "");
      setGrade(unit.grade);
      setTerm(unit.term || "");
      setOrder(unit.order);
    } catch (error) {
      console.error(error);
      alert("تعذر تحميل بيانات الوحدة");
      router.push("/admin/units");
      return;
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      alert("من فضلك اكتب اسم الوحدة");
      return;
    }

    if (!stage) {
      alert("من فضلك اختر المرحلة");
      return;
    }

    if (!grade) {
      alert("من فضلك اختر الصف");
      return;
    }

    setSaving(true);

    try {
      await updateUnit(id, {
        title,
        stage,
        grade,
        term,
        order,
      });

      alert("تم حفظ التعديلات ✅");
      router.push("/admin/units");
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء حفظ التعديلات");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="text-white">جاري تحميل بيانات الوحدة...</div>;
  }

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-3xl font-black text-[#D4AF37]">
        تعديل الوحدة
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl bg-[#10284D] p-6"
      >
        <div>
          <label className="mb-2 block text-white">اسم الوحدة</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] p-3 text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-white">المرحلة</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] p-3 text-white"
          >
            <option value="">اختر المرحلة</option>
            <option value="إعدادي">الإعدادية</option>
            <option value="ثانوي">الثانوية</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-white">الصف</label>
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] p-3 text-white"
          >
            <option value="">اختر الصف</option>
            <option value="الأول">الأول</option>
            <option value="الثاني">الثاني</option>
            <option value="الثالث">الثالث</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-white">الترم</label>
          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] p-3 text-white"
          >
            <option value="">اختر الترم</option>
            <option value="الأول">الأول</option>
            <option value="الثاني">الثاني</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-white">الترتيب</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] p-3 text-white"
          />
        </div>

        <div className="flex gap-3">
          <Link
            href="/admin/units"
            className="flex-1 rounded-xl border border-white/10 px-6 py-3 text-center text-white"
          >
            إلغاء
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="flex-1 rounded-xl bg-[#D4AF37] px-6 py-3 font-black text-[#07182F] transition hover:bg-[#E7C76A] disabled:opacity-50"
          >
            {saving ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>
        </div>
      </form>
    </div>
  );
}