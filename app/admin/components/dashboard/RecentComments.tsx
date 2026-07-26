"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/app/lib/supabase";
import { MessageSquare } from "lucide-react";

type Comment = {
  id: number;
  student_name: string;
  comment: string;
  teacher_reply: string | null;
};

export default function RecentComments() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadComments();
  }, []);

  async function loadComments() {
    setLoading(true);
    const { data, error } = await supabase
      .from("lesson_comments")
      .select("id, student_name, comment, teacher_reply")
      .order("id", { ascending: false })
      .limit(5);

    if (!error && data) {
      setComments(data);
    }
    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#10284D] p-6 shadow-lg">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="text-[#D4AF37]" size={24} />
          <h2 className="text-xl font-black text-white">💬 آخر الأسئلة</h2>
        </div>
        <Link
          href="/admin/comments"
          className="text-sm font-bold text-blue-400 hover:text-blue-300"
        >
          عرض الكل
        </Link>
      </div>

      {loading ? (
        <p className="text-white/60 text-sm">جارٍ التحميل...</p>
      ) : comments.length === 0 ? (
        <p className="text-white/60 text-sm">لا توجد تعليقات.</p>
      ) : (
        <div className="space-y-4">
          {comments.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-white/5 bg-[#07182F] p-4 hover:border-[#D4AF37]/30 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-white">
                  {item.student_name}
                </h3>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-black ${
                    item.teacher_reply
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {item.teacher_reply ? "تم الرد" : "بانتظار الرد"}
                </span>
              </div>
              <p className="mt-2 text-xs text-white/70 line-clamp-2">
                {item.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}