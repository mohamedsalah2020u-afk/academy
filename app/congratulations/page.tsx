"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { supabase } from "@/app/lib/supabase";

export default function CongratulationsPage() {
  const [studentName, setStudentName] = useState("الطالب");
  const [todayDate, setTodayDate] = useState("");
  const [canDownload, setCanDownload] = useState(false);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [totalLessons, setTotalLessons] = useState(0);
  const [loading, setLoading] = useState(true);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("student");
    if (saved) {
      const data = JSON.parse(saved);
      setStudentName(data.name || "الطالب");
    }
    const today = new Date();
    setTodayDate(today.toLocaleDateString("ar-EG"));
  }, []);

  useEffect(() => {
    async function checkCompletion() {
      const saved = localStorage.getItem("student");
      if (!saved) { setLoading(false); return; }
      const student = JSON.parse(saved);

      const { count: total } = await supabase
        .from("lessons")
        .select("*", { count: "exact", head: true });

      const { count: completed } = await supabase
        .from("student_progress")
        .select("*", { count: "exact", head: true })
        .eq("student_id", student.id)
        .eq("completed", true);

      const totalCount = total || 0;
      const completedCount = completed || 0;

      setTotalLessons(totalCount);
      setCompletedLessons(completedCount);
      setCanDownload(completedCount >= totalCount && totalCount > 0);
      setLoading(false);
    }
    checkCompletion();
  }, []);

  const downloadCertificate = async () => {
    if (!certificateRef.current) return;
    const canvas = await html2canvas(certificateRef.current, {
      scale: 2,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`شهادة_${studentName}.pdf`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-2xl font-bold text-blue-700">جاري التحميل...</p>
      </div>
    );
  }

  return (    <main
      dir="rtl"
      className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 flex items-center justify-center p-6 py-12"
    >
      <div className="max-w-4xl w-full">

        {canDownload ? (
          <>
            <div
              ref={certificateRef}
              className="bg-white rounded-[40px] shadow-2xl p-12 text-center border-8 border-double border-yellow-500"
            >
              <div className="text-6xl mb-4">🏆</div>

              <h2 className="text-2xl font-black text-blue-700 mb-2">
                أكاديمية مستر محمد يوسف
              </h2>

              <p className="text-sm text-gray-500 mb-8">
                التاريخ والدراسات الاجتماعية
              </p>

              <div className="border-t-2 border-b-2 border-yellow-400 py-6 my-6">

                <h1 className="text-5xl font-black text-green-700 mb-4">
                  شهادة إتمام
                </h1>

                <p className="text-xl text-gray-700 mb-4">
                  تشهد الأكاديمية بأن الطالب
                </p>

                <h3 className="text-4xl font-black text-blue-900 my-4">
                  {studentName}
                </h3>

                <p className="text-xl text-gray-700 leading-loose">
                  قد أتم دراسة المنهج بنجاح،
                  <br />
                  ونسأل الله أن ينفعه بما تعلم،
                  <br />
                  ويجعله حجةً له لا عليه.
                </p>

              </div>

              <div className="mt-8 flex justify-between items-end px-8">

                <div className="text-center">
                  <p className="text-gray-600 text-sm">التاريخ</p>
                  <p className="font-bold text-lg mt-1">
                    {todayDate}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-3xl mb-2">👨‍🏫</p>

                  <p className="font-black text-blue-700">
                    مستر محمد يوسف
                  </p>

                  <div className="border-t-2 border-gray-400 mt-2 w-40 mx-auto"></div>

                  <p className="text-xs text-gray-500 mt-1">
                    التوقيع
                  </p>
                </div>

              </div>

              <div className="mt-8 bg-blue-50 rounded-2xl p-4">

                <p className="text-green-700 font-bold">
                  « ومن سلك طريقًا يلتمس فيه علمًا سهل الله له به طريقًا إلى الجنة »
                </p>

              </div>

            </div>

            <div className="mt-8 flex flex-col md:flex-row gap-5 justify-center">

              <button
                onClick={downloadCertificate}
                className="bg-green-600 hover:bg-green-700 text-white font-black text-xl px-8 py-4 rounded-2xl transition shadow-lg"
              >
                🏆 تحميل الشهادة
              </button>

              <Link
                href="/student/dashboard"
                className="bg-blue-700 hover:bg-blue-800 text-white font-black text-xl px-8 py-4 rounded-2xl text-center"
              >
                📚 العودة للوحة الطالب
              </Link>

            </div>
          </>
        ) : (
          <div className="bg-white rounded-[40px] shadow-2xl p-12 text-center">

            <div className="text-7xl mb-6">
              🎯
            </div>

            <h1 className="text-5xl font-black text-blue-700 mb-8">
              أنت قريب جدًا من الشهادة
            </h1>

            <p className="text-2xl text-gray-700 leading-loose">
              ✅ أنهيت {completedLessons} من {totalLessons} درس
            </p>

            <p className="text-2xl text-orange-600 font-black mt-6">
              📚 متبقي لك {totalLessons - completedLessons} درس فقط
            </p>

            <div className="w-full bg-gray-200 rounded-full h-6 mt-10 overflow-hidden">

              <div
                className="bg-green-600 h-6 rounded-full"
                style={{
                  width: `${Math.round(
                    (completedLessons / totalLessons) * 100
                  )}%`,
                }}
              />

            </div>

            <p className="mt-8 text-xl text-gray-700 leading-loose">
              استمر يا {studentName}...
              <br />
              أنت على وشك إنهاء المنهج،
              وعندها ستتمكن من تحميل شهادة الإتمام. 🌹
            </p>

            <div className="mt-10">

              <Link
                href="/lessons"
                className="bg-blue-700 hover:bg-blue-800 text-white font-black text-xl px-8 py-4 rounded-2xl inline-block"
              >
                📚 أكمل الدروس
              </Link>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}