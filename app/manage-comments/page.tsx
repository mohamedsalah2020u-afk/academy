"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/app/lib/supabase";

type Comment = {
  id: number;
  student_name: string;
  comment: string;
  teacher_reply: string;
};

export default function ManageCommentsPage() {
  const [comments, setComments] = useState<Comment[]>([]);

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

  return (
    <main dir="rtl" className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-black text-blue-700 mb-8">
          💬 إدارة أسئلة الطلاب
        </h1>

        {comments.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center text-xl font-bold">
            لا توجد أسئلة حتى الآن
          </div>
        ) : (
          comments.map((item) => (
            <CommentCard
              key={item.id}
              item={item}
              onSave={saveReply}
            />
          ))
        )}

      </div>
    </main>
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

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">

      <h2 className="text-xl font-black text-blue-700 mb-3">
        👨‍🎓 {item.student_name}
      </h2>

      <div className="bg-gray-100 rounded-xl p-4 mb-5">
        {item.comment}
      </div>

      <label className="block font-bold text-green-700 mb-2">
        ✍️ رد المستر
      </label>

      <textarea
        value={reply}
        onChange={(e) => setReply(e.target.value)}
        className="w-full border rounded-xl p-3 h-32 mb-4"
        placeholder="اكتب الرد هنا..."
      />

      <button
        onClick={() => onSave(item.id, reply)}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold"
      >
        💾 حفظ الرد
      </button>

    </div>
  );
}