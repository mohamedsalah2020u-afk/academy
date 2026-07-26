"use client";

import { supabase } from "@/app/lib/supabase";
import { useState, useEffect } from "react";

export default function UnitsPage() {
  const [units, setUnits] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newUnit, setNewUnit] = useState({
    id: null,
    title: "",
    grade: "",
    order: 0,
  });

  // جلب الوحدات عند تحميل الصفحة
  async function fetchUnits() {
    const { data, error } = await supabase
      .from("units")
      .select("*")
      .order("order", { ascending: true });
    if (error) console.error("Error fetching units:", error);
    else setUnits(data || []);
  }

  // إضافة وحدة جديدة
  async function addUnit() {
    const { error } = await supabase
      .from("units")
      .insert([newUnit]);
    if (error) console.error("Error adding unit:", error);
    else {
      setIsModalOpen(false);
      setNewUnit({ id: null, title: "", grade: "", order: 0 });
      fetchUnits();
    }
  }

  // تعديل وحدة موجودة
  async function updateUnit() {
    const { error } = await supabase
      .from("units")
      .update({
        title: newUnit.title,
        grade: newUnit.grade,
        order: newUnit.order,
      })
      .eq("id", newUnit.id);
    if (error) console.error("Error updating unit:", error);
    else {
      setIsEditModalOpen(false);
      setNewUnit({ id: null, title: "", grade: "", order: 0 });
      fetchUnits();
    }
  }

  // حذف وحدة
  async function deleteUnit(id: number) {
    const { error } = await supabase
      .from("units")
      .delete()
      .eq("id", id);
    if (error) console.error("Error deleting unit:", error);
    else fetchUnits();
  }

  // تحميل الوحدات عند فتح الصفحة
  useEffect(() => {
    fetchUnits();
  }, []);

  // فتح نافذة التعديل
  function openEditModal(unit: any) {
    setNewUnit({
      id: unit.id,
      title: unit.title,
      grade: unit.grade,
      order: unit.order,
    });
    setIsEditModalOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-black text-[#D4AF37]">إدارة الوحدات</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-[#D4AF37] text-[#07182F] rounded-lg font-bold hover:bg-[#E7C76A] transition"
        >
          + إضافة وحدة جديدة
        </button>
      </div>

      {/* عرض الوحدات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {units.map((unit) => (
          <div
            key={unit.id}
            className="rounded-xl bg-[#10284D] p-6 border border-white/10"
          >
            <h3 className="text-xl font-bold">{unit.title}</h3>
            <p className="text-white/70 mt-2">{unit.grade}</p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => openEditModal(unit)}
                className="px-3 py-1 bg-blue-600 rounded text-sm hover:bg-blue-700 transition"
              >
                تعديل
              </button>
              <button
                onClick={() => deleteUnit(unit.id)}
                className="px-3 py-1 bg-red-600 rounded text-sm hover:bg-red-700 transition"
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* نافذة إضافة وحدة جديدة */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#0B1F3E] p-6 rounded-xl w-96 border border-white/10">
            <h2 className="text-xl font-bold mb-4">إضافة وحدة جديدة</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">عنوان الوحدة</label>
                <input
                  type="text"
                  value={newUnit.title}
                  onChange={(e) => setNewUnit({ ...newUnit, title: e.target.value })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">الصف</label>
                <input
                  type="text"
                  value={newUnit.grade}
                  onChange={(e) => setNewUnit({ ...newUnit, grade: e.target.value })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">الترتيب</label>
                <input
                  type="number"
                  value={newUnit.order}
                  onChange={(e) => setNewUnit({ ...newUnit, order: Number(e.target.value) })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-600 rounded"
                >
                  إلغاء
                </button>
                <button
                  onClick={addUnit}
                  className="px-4 py-2 bg-[#D4AF37] text-[#07182F] rounded font-bold"
                >
                  حفظ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* نافذة تعديل وحدة */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#0B1F3E] p-6 rounded-xl w-96 border border-white/10">
            <h2 className="text-xl font-bold mb-4">تعديل الوحدة</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-1">عنوان الوحدة</label>
                <input
                  type="text"
                  value={newUnit.title}
                  onChange={(e) => setNewUnit({ ...newUnit, title: e.target.value })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">الصف</label>
                <input
                  type="text"
                  value={newUnit.grade}
                  onChange={(e) => setNewUnit({ ...newUnit, grade: e.target.value })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div>
                <label className="block text-sm mb-1">الترتيب</label>
                <input
                  type="number"
                  value={newUnit.order}
                  onChange={(e) => setNewUnit({ ...newUnit, order: Number(e.target.value) })}
                  className="w-full p-2 rounded bg-[#10284D] border border-white/20 text-white"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-gray-600 rounded"
                >
                  إلغاء
                </button>
                <button
                  onClick={updateUnit}
                  className="px-4 py-2 bg-[#D4AF37] text-[#07182F] rounded font-bold"
                >
                  حفظ التعديلات
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}