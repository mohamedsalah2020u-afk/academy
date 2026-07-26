"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUnits, deleteUnit, type Unit } from "@/app/lib/units";

export default function UnitsPage() {
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [filterStage, setFilterStage] = useState("إعدادي");
  const [filterGrade, setFilterGrade] = useState("الكل");
  const [filterTerm, setFilterTerm] = useState("الكل");

  useEffect(() => {
    loadUnits();
  }, []);

  async function loadUnits() {
    setLoading(true);

    try {
      const data = await getUnits();
      setUnits(data);
    } catch (error) {
      console.error(error);
      alert("تعذر تحميل الوحدات.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number, title: string) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف "${title}"؟\n\nسيتم حذف جميع الدروس المرتبطة بها.`
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      await deleteUnit(id);
      setUnits((prev) => prev.filter((unit) => unit.id !== id));
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء الحذف.");
    } finally {
      setDeletingId(null);
    }
  }

  const filteredUnits = units.filter((unit) => {
    const matchStage =
      filterStage === "الكل" || unit.stage === filterStage;

    const matchGrade =
      filterGrade === "الكل" || unit.grade === filterGrade;

    const matchTerm =
      filterTerm === "الكل" || unit.term === filterTerm;

    return matchStage && matchGrade && matchTerm;
  });

  return (
    <div className="space-y-8 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#D4AF37]">
            إدارة الوحدات
          </h1>

          <p className="mt-2 text-white/50">
            جميع الوحدات الموجودة في الأكاديمية.
          </p>
        </div>

        <Link
          href="/admin/units/new"
          className="rounded-xl bg-[#D4AF37] px-5 py-3 font-black text-[#07182F] transition hover:bg-[#E7C76A]"
        >
          + إضافة وحدة
        </Link>
      </div>

      <div className="grid gap-4 rounded-2xl border border-white/10 bg-[#10284D] p-5 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-sm font-bold text-white/80">
            المرحلة
          </label>

          <select
            value={filterStage}
            onChange={(e) => setFilterStage(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            <option value="الكل">جميع المراحل</option>
            <option value="إعدادي">إعدادي</option>
            <option value="ثانوي">ثانوي</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white/80">
            الصف
          </label>

          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            <option value="الكل">جميع الصفوف</option>
            <option value="الأول">الأول</option>
            <option value="الثاني">الثاني</option>
            <option value="الثالث">الثالث</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-white/80">
            الترم
          </label>

          <select
            value={filterTerm}
            onChange={(e) => setFilterTerm(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07182F] px-4 py-3 text-white"
          >
            <option value="الكل">جميع الأترام</option>
            <option value="الأول">الأول</option>
            <option value="الثاني">الثاني</option>
          </select>
        </div>
      </div>      {loading ? (
        <div className="text-white/60">جاري تحميل الوحدات...</div>
      ) : units.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-white/50">
          لا توجد وحدات في قاعدة البيانات.
        </div>
      ) : filteredUnits.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-white/50">
          لا توجد وحدات تتطابق مع البحث الحالي.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredUnits.map((unit) => (
            <div
              key={unit.id}
              className="rounded-2xl border border-white/10 bg-[#10284D] p-6"
            >
              <h2 className="text-xl font-black text-white">
                {unit.title}
              </h2>

              <p className="mt-3 font-bold text-[#D4AF37]">
                {unit.stage} - {unit.grade}
              </p>

              <p className="mt-1 text-white/60">
                الترم {unit.term || "غير محدد"}
              </p>

              <div className="mt-5 flex items-center justify-between">
                <span className="rounded-lg bg-white/5 px-3 py-1 text-sm text-white/60">
                  ترتيب {unit.order}
                </span>

                <span className="text-sm text-white/40">
                  #{unit.id}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <Link
                  href={`/admin/units/edit/${unit.id}`}
                  className="flex-1 rounded-xl bg-[#143B75]/40 px-4 py-2 text-center text-sm font-bold text-blue-300 transition hover:bg-[#143B75]/60"
                >
                  ✏️ تعديل
                </Link>

                <button
                  onClick={() => handleDelete(unit.id, unit.title)}
                  disabled={deletingId === unit.id}
                  className="flex-1 rounded-xl bg-red-600/20 px-4 py-2 text-sm font-bold text-red-400 transition hover:bg-red-600/30 disabled:opacity-50"
                >
                  {deletingId === unit.id ? "جاري الحذف..." : "🗑️ حذف"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}