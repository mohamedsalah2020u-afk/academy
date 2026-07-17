"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function AddStudentPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");

  async function addStudent() {
    const { error } = await supabase.from("students").insert([
      {
        name,
        phone,
        grade,
        role: "student",
      },
    ]);

    if (error) {
      alert("حدث خطأ: " + error.message);
    } else {
      alert("تم إضافة الطالب بنجاح ✅");

      setName("");
      setPhone("");
      setGrade("");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[400px]">

        <h1 className="text-3xl font-bold text-center mb-6">
          إضافة طالب
        </h1>

        <input
          type="text"
          placeholder="اسم الطالب"
          className="w-full border p-3 rounded-lg mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="رقم الهاتف"
          className="w-full border p-3 rounded-lg mb-4"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="الصف الدراسي"
          className="w-full border p-3 rounded-lg mb-6"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <button
          onClick={addStudent}
          className="w-full bg-blue-700 text-white p-3 rounded-lg"
        >
          إضافة الطالب
        </button>

      </div>
    </main>
  );
}