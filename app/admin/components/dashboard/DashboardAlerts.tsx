"use client";

import Link from "next/link";

type DashboardAlertsProps = {
  waitingComments: number;
};

export default function DashboardAlerts({
  waitingComments,
}: DashboardAlertsProps) {
  if (waitingComments === 0) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-yellow-400/30 bg-yellow-500/10 p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-black text-yellow-300">
            🔔 لديك {waitingComments} سؤال يحتاج إلى رد
          </h2>

          <p className="mt-2 text-white/70">
            يفضل الرد على أسئلة الطلاب في أقرب وقت.
          </p>
        </div>

        <Link
          href="/manage-comments"
          className="rounded-xl bg-yellow-400 px-6 py-3 text-center font-black text-[#07182F] transition hover:bg-yellow-300"
        >
          فتح التعليقات
        </Link>
      </div>
    </div>
  );
}