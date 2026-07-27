"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/app/lib/supabase";
import Link from "next/link";

interface Lesson {
  id: number;
  title: string;
  description: string;
  video_url: string;
  file_url: string;
  grade: string;
  unit: string;
  unit_id: number;
  lesson_order: number;
}

interface Unit {
  id: number;
  title: string;
}

interface Comment {
  id: number;
  lesson_id: number;
  student_id: number;
  student_name: string;
  comment: string;
  teacher_reply: string | null;
  created_at: string;
}

function formatGradeName(grade?: string) {
  if (!grade) return "";

  const normalized = grade
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/أ/g, "ا")
    .replace(/إ/g, "ا")
    .replace(/آ/g, "ا")
    .replace(/ى/g, "ي");

  const gradeMap: Record<string, string> = {
    "الصف الاول الاعدادي": "الصف الأول الإعدادي",
    "الاول الاعدادي": "الصف الأول الإعدادي",
    "اولى اعدادي": "الصف الأول الإعدادي",
    "اولي اعدادي": "الصف الأول الإعدادي",
    "الصف الاولى الاعدادي": "الصف الأول الإعدادي",

    "الصف الثاني الاعدادي": "الصف الثاني الإعدادي",
    "الثاني الاعدادي": "الصف الثاني الإعدادي",
    "ثانيه اعدادي": "الصف الثاني الإعدادي",
    "الثانية الاعدادي": "الصف الثاني الإعدادي",

    "الصف الثالث الاعدادي": "الصف الثالث الإعدادي",
    "الثالث الاعدادي": "الصف الثالث الإعدادي",
    "ثالثه اعدادي": "الصف الثالث الإعدادي",
    "الثالثة الاعدادي": "الصف الثالث الإعدادي",

    "الصف الاول الثانوي": "الصف الأول الثانوي",
    "الاول الثانوي": "الصف الأول الثانوي",
    "اولى ثانوي": "الصف الأول الثانوي",
    "اولي ثانوي": "الصف الأول الثانوي",

    "الصف الثاني الثانوي": "الصف الثاني الثانوي",
    "الثاني الثانوي": "الصف الثاني الثانوي",
    "ثانيه ثانوي": "الصف الثاني الثانوي",
    "الثانيه الثانوي": "الصف الثاني الثانوي",
    "الثاني": "الصف الثاني الثانوي",

    "الصف الثالث الثانوي": "الصف الثالث الثانوي",
    "الثالث الثانوي": "الصف الثالث الثانوي",
    "ثالثه ثانوي": "الصف الثالث الثانوي",
    "الثالثه الثانوي": "الصف الثالث الثانوي",
    "الثالث": "الصف الثالث الثانوي",
  };

  if (gradeMap[normalized]) {
    return gradeMap[normalized];
  }

  if (grade.startsWith("الصف")) {
    return grade;
  }

  return `الصف ${grade}`;
}

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState(true);
  const [student, setStudent] = useState<any>(null);

  const [watchedSeconds, setWatchedSeconds] = useState(0);
  const [watchPercent, setWatchPercent] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [saving, setSaving] = useState(false);

  const [prevLesson, setPrevLesson] = useState<Lesson | null>(null);
  const [nextLesson, setNextLesson] = useState<Lesson | null>(null);

  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastSavedSecondsRef = useRef(0);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  useEffect(() => {
    const stored = localStorage.getItem("student");
    if (stored) {
      setStudent(JSON.parse(stored));
    } else {
      router.push("/login");
    }
  }, [router]);

  useEffect(() => {
    if (!id) return;

    const fetchLessonData = async () => {
      setLoading(true);
      setUnit(null);
      setPrevLesson(null);
      setNextLesson(null);

      const { data: lessonData, error: lessonError } = await supabase
        .from("lessons")
        .select("*")
        .eq("id", Number(id))
        .single();

      if (lessonError || !lessonData) {
        console.error("Error fetching lesson:", lessonError);
        setLesson(null);
        setLoading(false);
        return;
      }

      setLesson(lessonData);

      if (lessonData.unit_id) {
        const { data: unitData } = await supabase
          .from("units")
          .select("*")
          .eq("id", lessonData.unit_id)
          .single();

        if (unitData) {
          setUnit(unitData);
        }
      }

      const { data: prev } = await supabase
        .from("lessons")
        .select("*")
        .eq("unit_id", lessonData.unit_id)
        .lt("lesson_order", lessonData.lesson_order)
        .order("lesson_order", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (prev) {
        setPrevLesson(prev);
      }

      const { data: next } = await supabase
        .from("lessons")
        .select("*")
        .eq("unit_id", lessonData.unit_id)
        .gt("lesson_order", lessonData.lesson_order)
        .order("lesson_order", { ascending: true })
        .limit(1)
        .maybeSingle();

      if (next) {
        setNextLesson(next);
      }

      setLoading(false);
    };

    fetchLessonData();
  }, [id]);

  useEffect(() => {
    if (!student?.id || !id) return;

    const fetchProgress = async () => {
      const { data } = await supabase
        .from("student_progress")
        .select("*")
        .eq("student_id", student.id)
        .eq("lesson_id", Number(id))
        .maybeSingle();

      if (data) {
        const savedSeconds = data.video_progress || 0;
        setWatchedSeconds(savedSeconds);
        setIsCompleted(data.completed || false);
        lastSavedSecondsRef.current = savedSeconds;
      } else {
        setWatchedSeconds(0);
        setWatchPercent(0);
        setIsCompleted(false);
        lastSavedSecondsRef.current = 0;
      }
    };

    fetchProgress();
  }, [student, id]);

  useEffect(() => {
    if (!id) return;

    const fetchComments = async () => {
      const { data, error } = await supabase
        .from("lesson_comments")
        .select("*")
        .eq("lesson_id", Number(id))
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching comments:", error);
      } else {
        setComments(data || []);
      }
    };

    fetchComments();
  }, [id]);

  const saveVideoProgress = async (seconds: number) => {
    if (!student?.id || !id) return;

    setSaving(true);

    const { error } = await supabase.from("student_progress").upsert({
      student_id: student.id,
      lesson_id: Number(id),
      video_progress: seconds,
    });

    if (error) {
      console.error("Error saving progress:", error);
    }

    setSaving(false);
  };

  const handleComplete = async (finalSeconds?: number) => {
    if (!student?.id || !id || isCompleted) return;

    const secondsToSave = finalSeconds ?? watchedSeconds;

    setIsCompleted(true);

    const { error } = await supabase.from("student_progress").upsert({
      student_id: student.id,
      lesson_id: Number(id),
      completed: true,
      watched_at: new Date().toISOString(),
      video_progress: secondsToSave,
    });

    if (error) {
      console.error("Error completing lesson:", error);
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;

    if (watchedSeconds > 0 && watchedSeconds < video.duration) {
      video.currentTime = watchedSeconds;
    }

    const percent = Math.floor((video.currentTime / video.duration) * 100);
    setWatchPercent(percent);
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (!video.duration || isNaN(video.duration)) return;

    const currentSeconds = Math.floor(video.currentTime);
    const percent = Math.floor((video.currentTime / video.duration) * 100);

    setWatchedSeconds(currentSeconds);
    setWatchPercent(percent);

    if (currentSeconds - lastSavedSecondsRef.current >= 10) {
      lastSavedSecondsRef.current = currentSeconds;

      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        saveVideoProgress(currentSeconds);
      }, 500);
    }
  };

  const handlePause = () => {
    if (watchedSeconds > lastSavedSecondsRef.current) {
      lastSavedSecondsRef.current = watchedSeconds;
      saveVideoProgress(watchedSeconds);
    }
  };

  const handleEnded = async () => {
    if (!isCompleted) {
      await handleComplete(watchedSeconds);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student?.id || !id || !newComment.trim()) return;

    setSubmittingComment(true);

    const commentText = newComment.trim();

    const { data, error } = await supabase
      .from("lesson_comments")
      .insert({
        lesson_id: Number(id),
        student_id: student.id,
        student_name: student.name || "طالب",
        comment: commentText,
      })
      .select()
      .single();

    if (error) {
      console.error("Error adding comment:", error);
      alert("حدث خطأ في إرسال السؤال");
    } else if (data) {
      setNewComment("");
      setComments((prev) => [data, ...prev]);
    }

    setSubmittingComment(false);
  };

  useEffect(() => {
    if (watchPercent >= 90 && !isCompleted) {
      handleComplete(watchedSeconds);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchPercent, isCompleted]);

  useEffect(() => {
    const handleBeforeUnload = () => {
      if (watchedSeconds > lastSavedSecondsRef.current) {
        saveVideoProgress(watchedSeconds);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (watchedSeconds > lastSavedSecondsRef.current) {
        saveVideoProgress(watchedSeconds);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchedSeconds]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-bold">جاري تحميل الدرس...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4 font-bold">الدرس غير موجود</p>
          <Link href="/lessons" className="text-blue-600 hover:underline font-bold">
            العودة للدروس
          </Link>
        </div>
      </div>
    );
  }

  const unitTitle = unit?.title || lesson.unit;
  const displayGrade = formatGradeName(lesson.grade);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4" dir="rtl">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6 overflow-x-auto rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
          <ol className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-gray-500">
            <li>
              <Link href="/" className="transition hover:text-blue-600">
                الرئيسية
              </Link>
            </li>

            <li className="text-gray-300">/</li>

            <li>
              <Link href="/lessons" className="transition hover:text-blue-600">
                الدروس
              </Link>
            </li>

            {displayGrade && (
              <>
                <li className="text-gray-300">/</li>
                <li className="text-gray-600">{displayGrade}</li>
              </>
            )}

            {unitTitle && (
              <>
                <li className="text-gray-300">/</li>
                <li className="text-gray-600">{unitTitle}</li>
              </>
            )}

            <li className="text-gray-300">/</li>
            <li className="text-blue-700">{lesson.title}</li>
          </ol>
        </nav>

        {unitTitle && (
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full font-bold">
              📚 {unitTitle}
            </span>
          </div>
        )}

        <h1 className="text-3xl font-black text-gray-800 mb-2">{lesson.title}</h1>

        {lesson.description && (
          <p className="text-gray-600 mb-6 text-lg font-medium">{lesson.description}</p>
        )}

        <div className="mb-6 flex items-center gap-3 flex-wrap">
          {isCompleted ? (
            <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-bold shadow-sm">
              ✅ تم إكمال هذا الدرس
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-bold shadow-sm">
              ⏳ لم يتم الإكمال بعد
            </span>
          )}

          {watchedSeconds > 0 && lesson.video_url && (
            <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-bold shadow-sm">
              ▶️ آخر نقطة وصلت لها: {formatTime(watchedSeconds)}
            </span>
          )}

          {saving && (
            <span className="text-sm text-gray-400 font-medium animate-pulse">
              جاري حفظ تقدمك...
            </span>
          )}
        </div>

        {lesson.video_url ? (
          <div className="mb-8">
            <div className="bg-black rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <video
                ref={videoRef}
                controls
                className="w-full"
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onPause={handlePause}
                onEnded={handleEnded}
              >
                <source src={lesson.video_url} type="video/mp4" />
                المتصفح لا يدعم تشغيل الفيديو
              </video>
            </div>

            <div className="mt-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-bold text-gray-600">نسبة مشاهدة الفيديو</span>
                <span className="text-sm font-black text-blue-600">{watchPercent}%</span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-300 ${
                    watchPercent >= 90 ? "bg-green-500" : "bg-blue-600"
                  }`}
                  style={{ width: `${watchPercent}%` }}
                ></div>
              </div>

              <div className="mt-3 text-sm text-gray-500 font-medium">
                {watchedSeconds > 0
                  ? `سيتم استكمال الفيديو من ${formatTime(watchedSeconds)} عند الرجوع للدرس`
                  : "ابدأ المشاهدة وسيتم حفظ آخر نقطة تلقائيًا"}
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-8 bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 text-center">
            <p className="text-yellow-700 font-bold text-lg">
              🎥 لا يوجد فيديو مضاف لهذا الدرس حاليًا
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {lesson.file_url && (
            <a
              href={lesson.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-white border-2 border-gray-200 hover:border-blue-500 rounded-3xl p-5 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="bg-red-100 text-red-600 p-4 rounded-2xl text-2xl">📄</div>
              <div>
                <p className="font-black text-gray-800 text-lg">ملف PDF الشرح</p>
                <p className="text-sm text-gray-500 font-bold">اضغط لفتح وتحميل الملف</p>
              </div>
            </a>
          )}

          <Link
            href={`/quiz/${id}`}
            className="flex items-center gap-4 bg-white border-2 border-gray-200 hover:border-purple-500 rounded-3xl p-5 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl text-2xl">📝</div>
            <div>
              <p className="font-black text-gray-800 text-lg">اختبار الدرس</p>
              <p className="text-sm text-gray-500 font-bold">اضغط لبدء الاختبار الآن</p>
            </div>
          </Link>
        </div>

        {!isCompleted && (
          <div className="mb-8 text-center">
            <button
              onClick={() => handleComplete(watchedSeconds)}
              className="bg-green-600 hover:bg-green-700 text-white font-black py-4 px-10 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl text-lg hover:-translate-y-1"
            >
              ✅ إنهاء الدرس وتأكيد الفهم
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 border-t border-gray-200 pt-8 mb-8">
          <div>
            {prevLesson ? (
              <Link
                href={`/lesson/${prevLesson.id}`}
                className="flex items-center gap-3 bg-white border-2 border-gray-200 hover:border-blue-500 rounded-2xl p-4 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <span className="text-2xl">➡️</span>
                <div className="text-right">
                  <p className="text-xs text-gray-500 font-bold">الدرس السابق</p>
                  <p className="font-bold text-gray-800 text-sm mt-1 line-clamp-1">
                    {prevLesson.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div></div>
            )}
          </div>

          <div>
            {nextLesson ? (
              <Link
                href={`/lesson/${nextLesson.id}`}
                className="flex items-center gap-3 bg-white border-2 border-gray-200 hover:border-blue-500 rounded-2xl p-4 transition-all duration-200 shadow-sm hover:shadow-md justify-end"
              >
                <div className="text-left">
                  <p className="text-xs text-gray-500 font-bold">الدرس التالي</p>
                  <p className="font-bold text-gray-800 text-sm mt-1 line-clamp-1">
                    {nextLesson.title}
                  </p>
                </div>
                <span className="text-2xl">⬅️</span>
              </Link>
            ) : (
              <div></div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8 border border-gray-100">
          <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
            ❓ اسأل مستر محمد
            <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {comments.length} سؤال
            </span>
          </h2>

          {student && (
            <form onSubmit={handleSubmitComment} className="mb-8">
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  اكتب سؤالك هنا:
                </label>

                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="مثال: مش فاهم النقطة دي يا مستر..."
                  className="w-full p-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-none h-24 text-gray-700"
                  required
                />

                <div className="mt-3 text-left">
                  <button
                    type="submit"
                    disabled={submittingComment || !newComment.trim()}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-6 rounded-xl transition-all duration-200"
                  >
                    {submittingComment ? "جاري الإرسال..." : "📨 إرسال السؤال"}
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-2xl">
                <p className="text-lg">🤔 لا توجد أسئلة حتى الآن</p>
                <p className="text-sm mt-1">كن أول من يسأل!</p>
              </div>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-gray-50 rounded-2xl p-4 border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-blue-700 flex items-center gap-2">
                      👨‍🎓 {comment.student_name}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(comment.created_at).toLocaleDateString("ar-EG")}
                    </span>
                  </div>

                  <p className="text-gray-800 mb-3 leading-relaxed">{comment.comment}</p>

                  {comment.teacher_reply && (
                    <div className="bg-green-50 border-r-4 border-green-500 pr-4 py-2 mt-2 rounded-l-xl">
                      <p className="text-sm font-bold text-green-700 mb-1">
                        👨‍🏫 رد مستر محمد:
                      </p>
                      <p className="text-gray-700">{comment.teacher_reply}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="text-center">
          <Link href="/lessons" className="text-blue-600 hover:underline font-black text-lg">
            ← العودة لجميع الدروس
          </Link>
        </div>
      </div>
    </div>
  );
}