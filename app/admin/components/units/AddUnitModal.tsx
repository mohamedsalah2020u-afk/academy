type AddUnitModalProps = {
  open: boolean;
  onClose: () => void;
};

export default function AddUnitModal({
  open,
  onClose,
}: AddUnitModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0B1F3E] p-6 shadow-2xl">
        <h2 className="text-2xl font-black text-[#D4AF37]">
          إضافة وحدة جديدة
        </h2>

        <p className="mt-2 text-sm text-white/60">
          هذه خطوة اختبار لفتح وإغلاق النافذة بنجاح.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-bold text-white/80">
              عنوان الوحدة
            </label>
            <input
              type="text"
              placeholder="مثال: الوحدة الأولى"
              className="w-full rounded-xl border border-white/10 bg-[#10284D] px-4 py-3 text-white outline-none placeholder:text-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-white/80">
              الصف
            </label>
            <input
              type="text"
              placeholder="مثال: الصف الأول الإعدادي"
              className="w-full rounded-xl border border-white/10 bg-[#10284D] px-4 py-3 text-white outline-none placeholder:text-white/30"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-white/80">
              الترتيب
            </label>
            <input
              type="number"
              placeholder="1"
              className="w-full rounded-xl border border-white/10 bg-[#10284D] px-4 py-3 text-white outline-none placeholder:text-white/30"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2 font-bold text-white/80 transition hover:bg-white/5"
          >
            إلغاء
          </button>

          <button
            type="button"
            className="rounded-xl bg-[#D4AF37] px-5 py-2 font-black text-[#07182F]"
          >
            حفظ
          </button>
        </div>
      </div>
    </div>
  );
}