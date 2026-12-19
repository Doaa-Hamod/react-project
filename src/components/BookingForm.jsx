import { CalendarDays, CheckCircle2, Mail, Phone, UserRound } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { services, timeSlots } from "../data/clinicData";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "",
  doctor: "د. عبير إقبال",
  date: "",
  time: "",
};

export default function BookingForm({ selectedService, onSubmitted }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  // Props: selectedService تصل من App إلى هذا المكون لتعبئة الخدمة تلقائيًا.
  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const minDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  function update(e) {
    const { name, value } = e.target;
    // useState: نخزن بيانات النموذج ونعيد رسم الواجهة عند أي تغيير.
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 3) next.name = "اكتبي الاسم الكامل.";
    if (!/^(\+?\d[\d\s-]{7,14})$/.test(form.phone.trim())) next.phone = "أدخلي رقم هاتف صحيح.";
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) next.email = "البريد الإلكتروني غير صحيح.";
    if (!form.service) next.service = "اختاري الخدمة.";
    if (!form.date) next.date = "اختاري التاريخ.";
    if (!form.time) next.time = "اختاري الوقت.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    const ref = `AE-${Date.now().toString().slice(-6)}`;
    onSubmitted({ ...form, ref });
    setForm(initialForm);
    setErrors({});
  }

  const fieldClass = (name) =>
    `focus-ring mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm ${
      errors[name] ? "border-rose-400" : "border-slate-200"
    }`;

  return (
    <section id="booking" className="py-20 sm:py-24">
      <div className="container-page grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <div className="rounded-[2rem] bg-gradient-to-br from-teal-800 to-cyan-600 p-8 text-white">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">حجز إلكتروني</span>
          <h2 className="mt-5 text-3xl font-black leading-tight">احجزي موعدك بخطوات واضحة</h2>
          <p className="mt-4 leading-8 text-teal-50">
            النموذج يعمل بالكامل على الواجهة الأمامية لأغراض المشروع الأكاديمي، ويطبق التحقق
            من المدخلات ويولد رقم مرجعي للحجز.
          </p>

          <div className="mt-8 grid gap-4">
            {[
              ["1", "اكتبي بيانات المريض"],
              ["2", "اختاري الخدمة والتاريخ"],
              ["3", "اختاري الوقت ثم أكدي الحجز"],
            ].map(([num, text]) => (
              <div key={num} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-white font-black text-teal-700">
                  {num}
                </span>
                <span className="font-bold">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submit} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8" noValidate>
          <div className="grid gap-5 md:grid-cols-2">
            <label className="text-sm font-extrabold text-slate-700">
              الاسم الكامل
              <div className="relative">
                <UserRound className="pointer-events-none absolute right-3 top-5 h-4 w-4 text-slate-400" />
                <input
                  className={`${fieldClass("name")} pr-10`}
                  name="name"
                  value={form.name}
                  onChange={update}
                  placeholder="مثال: سارة محمد"
                />
              </div>
              {errors.name && <span className="mt-1 block text-xs text-rose-600">{errors.name}</span>}
            </label>

            <label className="text-sm font-extrabold text-slate-700">
              رقم الهاتف
              <div className="relative">
                <Phone className="pointer-events-none absolute right-3 top-5 h-4 w-4 text-slate-400" />
                <input
                  className={`${fieldClass("phone")} pr-10`}
                  name="phone"
                  value={form.phone}
                  onChange={update}
                  placeholder="777000000"
                  inputMode="tel"
                />
              </div>
              {errors.phone && <span className="mt-1 block text-xs text-rose-600">{errors.phone}</span>}
            </label>

            <label className="text-sm font-extrabold text-slate-700 md:col-span-2">
              البريد الإلكتروني (اختياري)
              <div className="relative">
                <Mail className="pointer-events-none absolute right-3 top-5 h-4 w-4 text-slate-400" />
                <input
                  className={`${fieldClass("email")} pr-10`}
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={update}
                  placeholder="name@example.com"
                />
              </div>
              {errors.email && <span className="mt-1 block text-xs text-rose-600">{errors.email}</span>}
            </label>

            <label className="text-sm font-extrabold text-slate-700">
              الخدمة
              <select className={fieldClass("service")} name="service" value={form.service} onChange={update}>
                <option value="">اختاري الخدمة</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortTitle}
                  </option>
                ))}
              </select>
              {errors.service && <span className="mt-1 block text-xs text-rose-600">{errors.service}</span>}
            </label>

            <label className="text-sm font-extrabold text-slate-700">
              الطبيب/القسم
              <select className={fieldClass("doctor")} name="doctor" value={form.doctor} onChange={update}>
                <option>د. عبير إقبال</option>
                <option>قسم طب أسنان الأطفال</option>
                <option>قسم التقويم</option>
              </select>
            </label>

            <label className="text-sm font-extrabold text-slate-700">
              التاريخ
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute right-3 top-5 h-4 w-4 text-slate-400" />
                <input
                  className={`${fieldClass("date")} pr-10`}
                  name="date"
                  type="date"
                  min={minDate}
                  value={form.date}
                  onChange={update}
                />
              </div>
              {errors.date && <span className="mt-1 block text-xs text-rose-600">{errors.date}</span>}
            </label>

            <label className="text-sm font-extrabold text-slate-700">
              الوقت
              <select className={fieldClass("time")} name="time" value={form.time} onChange={update}>
                <option value="">اختاري الوقت</option>
                {timeSlots.map((slot) => (
                  <option key={slot}>{slot}</option>
                ))}
              </select>
              {errors.time && <span className="mt-1 block text-xs text-rose-600">{errors.time}</span>}
            </label>
          </div>

          <button
            type="submit"
            className="focus-ring mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-6 py-4 font-black text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-400"
          >
            <CheckCircle2 className="h-5 w-5" />
            تأكيد طلب الحجز
          </button>
        </form>
      </div>
    </section>
  );
}
