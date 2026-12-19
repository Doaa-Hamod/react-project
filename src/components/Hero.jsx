import React from "react";
import { ArrowLeft, CalendarCheck2, Camera, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import treatmentRoom from "../assets/clinic/treatment-room.jpg";
import signNight from "../assets/clinic/clinic-sign-night.jpg";

const stats = [
  ["9 ص", "بداية الدوام"],
  ["7 م", "نهاية الدوام"],
  ["2", "أرقام للتواصل"],
];

export default function Hero({ onBook }) {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      <div className="absolute -right-20 top-12 h-72 w-72 rounded-full bg-teal-100/70 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-100/60 blur-3xl" />

      <div className="container-page relative grid min-h-[720px] items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
        <div className="animate-fadeUp">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-700">
            <Sparkles className="h-4 w-4" />
            عناية متقدمة لابتسامة أجمل
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.25] text-slate-950 sm:text-5xl lg:text-6xl">
            رعاية أسنان متقدمة
            <span className="block bg-gradient-to-l from-teal-700 to-cyan-500 bg-clip-text text-transparent">
              وتقويم وجراحة بثقة
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            عيادة د. عبير إقبال لطب وجراحة وتقويم الأسنان في صنعاء، مع اهتمام بالتشخيص،
            تنظيم خطوات العلاج، وراحة المريض.
          </p>

          <div className="mt-5 flex items-start gap-2 text-sm font-bold leading-7 text-slate-600">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal-700" />
            صنعاء - بعد جسر السنينة باتجاه مذبح - عند صيدلية الوسط الحديث - قبل جامعة اليمن
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={onBook}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-700 px-6 py-4 font-extrabold text-white shadow-xl shadow-teal-200 transition hover:-translate-y-1 hover:bg-teal-800"
            >
              <CalendarCheck2 className="h-5 w-5" /> احجز موعدًا
            </button>
            <a
              href="#gallery"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-4 font-extrabold text-slate-800 transition hover:-translate-y-1 hover:border-teal-200 hover:text-teal-700"
            >
              <Camera className="h-5 w-5" /> شاهد العيادة
              <ArrowLeft className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                <div className="text-2xl font-black text-teal-700 sm:text-3xl">{value}</div>
                <div className="mt-1 text-xs font-bold text-slate-500 sm:text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-8 rounded-[2.5rem] bg-gradient-to-br from-teal-200 to-cyan-100 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-slate-100 shadow-soft">
            <img
              src={treatmentRoom}
              alt="غرفة العلاج في عيادة د. عبير إقبال"
              className="h-[500px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-cyan-100">من داخل العيادة</p>
                  <h2 className="mt-1 text-2xl font-black">بيئة علاجية مجهزة</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-200">صور حقيقية من عيادة د. عبير إقبال.</p>
                </div>
                <img
                  src={signNight}
                  alt="لوحة عيادة د. عبير إقبال"
                  className="h-20 w-20 rounded-2xl border-2 border-white/70 object-cover shadow-lg"
                />
              </div>
            </div>
            <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-black text-teal-800 backdrop-blur">
              <ShieldCheck className="h-4 w-4" /> تجهيزات فعلية
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
