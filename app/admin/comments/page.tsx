"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Comment = {
  id: number;
  student_name: string;
  comment: string;
  teacher_reply: string;
};

export default function AdminCommentsPage() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    loadComments();
  }, []);

  async function loadComments() {
    const { data } = await supabase
      .from("lesson_comments")
      .select("*")
      .order("id", { ascending: false });

    if (data) {
      setComments(data);
    }
  }

  async function saveReply(id: number, reply: string) {
    const { error } = await supabase
      .from("lesson_comments")
      .update({
        teacher_reply: reply,
      })
      .eq("id", id);

    if (!error) {
      alert("✅ تم حفظ الرد");
      loadComments();
    } else {
      alert("❌ حدث خطأ أثناء الحفظ");
    }
  }

  const replied = comments.filter(
    (item) => item.teacher_reply && item.teacher_reply.trim() !== ""
  ).length;

  const waiting = comments.length - replied;

  const filteredComments = useMemo(() => {
    return comments.filter((item) => {
      const matchName = item.student_name
        .toLowerCase()
        .includes(search.toLowerCase());

      const answered =
        item.teacher_reply && item.teacher_reply.trim() !== "";

      if (filter === "answered") {
        return matchName && answered;
      }

      if (filter === "waiting") {
        return matchName && !answered;
      }

      return matchName;
    });
  }, [comments, search, filter]);

  return (
    <div dir="rtl" className="space-y-8">
      <h1 className="text-4xl font-black text-[#D4AF37]">
        💬 إدارة التعليقات
      </h1>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2">💬</div>
          <div className="text-4xl font-black text-[#D4AF37]">
            {comments.length}
          </div>
          <div className="mt-2 text-white/60 font-bold">
            إجمالي الأسئلة
          </div>
        </div>

        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2">✅</div>
          <div className="text-4xl font-black text-green-500">
            {replied}
          </div>
          <div className="mt-2 text-white/60 font-bold">
            تم الرد
          </div>
        </div>

        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-2">🟡</div>
          <div className="text-4xl font-black text-yellow-400">
            {waiting}
          </div>
          <div className="mt-2 text-white/60 font-bold">
            بانتظار الرد
          </div>
        </div>
      </div>

      <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="🔍 ابحث باسم الطالب..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#0f0f1a] border border-white/10 rounded-xl p-3 text-white"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#0f0f1a] border border-white/10 rounded-xl p-3 text-white"
          >
            <option value="all">جميع الأسئلة</option>
            <option value="answered">✅ تم الرد</option>
            <option value="waiting">🟡 بانتظار الرد</option>
          </select>
        </div>
      </div>

      {filteredComments.length === 0 ? (
        <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 text-center text-xl font-bold">
          لا توجد نتائج
        </div>
      ) : (
        filteredComments.map((item) => (
          <CommentCard
            key={item.id}
            item={item}
            onSave={saveReply}
          />
        ))
      )}
    </div>
  );
}

function CommentCard({
  item,
  onSave,
}: {
  item: Comment;
  onSave: (id: number, reply: string) => void;
}) {
  const [reply, setReply] = useState(item.teacher_reply || "");

  const answered = reply.trim() !== "";

  return (
    <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-black text-[#D4AF37]">
          👨‍🎓 {item.student_name}
        </h2>

        <span
          className={`px-4 py-2 rounded-full text-sm font-bold ${
            answered
              ? "bg-green-600 text-white"
              : "bg-yellow-500 text-black"
          }`}
        >
          {answered ? "✅ تم الرد" : "🟡 بانتظار الرد"}
        </span>
      </div>

      <div className="bg-[#0f0f1a] rounded-xl p-4 mb-5 text-white">
        {item.comment}
      </div>

      <label className="block font-bold text-[#D4AF37] mb-2">
        ✍️ رد المستر
      </label>

      <textarea
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        className="w-full bg-[#0f0f1a] border border-white/10 rounded-xl p-3 h-32 text-white mb-4"
      />

      <button
        onClick={() => onSave(item.id, reply)}
        className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold"
      >
        💾 حفظ الرد
      </button>
    </div>
  );
}