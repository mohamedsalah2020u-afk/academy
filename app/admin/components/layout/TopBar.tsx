"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  Clock,
  Search,
} from "lucide-react";

type Props = {
  waitingComments: number;
};

export default function TopBar({
  waitingComments,
}: Props) {
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("student");

    if (saved) {
      const user = JSON.parse(saved);
      setName(user.name);
    }
  }, []);

  const today = new Date().toLocaleDateString("ar-EG", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const time = new Date().toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-[#10284D] p-6 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-2xl font-black text-[#D4AF37]">
          👋 أهلاً {name}
        </h2>

        <p className="mt-2 text-white/60">
          نتمنى لك يومًا سعيدًا.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 rounded-xl bg-[#07182F] px-4 py-2">
          <CalendarDays size={18} />
          <span>{today}</span>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#07182F] px-4 py-2">
          <Clock size={18} />
          <span>{time}</span>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50"
          />

          <input
            placeholder="بحث..."
            className="rounded-xl bg-[#07182F] py-2 pr-10 pl-4 outline-none"
          />
        </div>

        <div className="relative rounded-xl bg-[#07182F] p-3">
          <Bell size={20} />

          {waitingComments > 0 && (
            <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
              {waitingComments}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}