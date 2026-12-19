import React from "react";
import { CheckCircle2, X } from "lucide-react";

export default function BookingModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/60 p-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100" aria-label="إغلاق">
            <X className="h-5 w-5" />
          </button>
        </div>

        <h3 className="mt-5 text-2xl font-black">تم استلام طلب الحجز</h3>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          هذا تأكيد تجريبي على الواجهة الأمامية. رقم الحجز المرجعي:
        </p>
        <div className="mt-4 rounded-2xl bg-slate-950 px-5 py-4 text-center text-xl font-black tracking-wider text-cyan-300">
          {booking.ref}
        </div>
        <p className="mt-4 text-sm text-slate-500">
          الاسم: <strong className="text-slate-800">{booking.name}</strong>
        </p>
      </div>
    </div>
  );
}
