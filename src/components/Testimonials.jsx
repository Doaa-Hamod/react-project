import { BadgeCheck, Star } from "lucide-react";
import React, { useState } from "react";
import { testimonials } from "../data/clinicData";

export default function Testimonials() {
  const [after, setAfter] = useState(58);

  return (
    <section id="testimonials" className="bg-slate-950 py-20 text-white sm:py-24">
      <div className="container-page">
        <h2 className="text-3xl font-black sm:text-4xl">آراء المرضى ونتائج الابتسامة</h2>
        <p className="mt-3 max-w-2xl leading-7 text-slate-400">
          بيانات تجريبية لأغراض تصميم المشروع، ويمكن استبدالها بآراء وصور مصرح باستخدامها.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">“{item.text}”</p>
              <div className="mt-5 flex items-center gap-2 font-extrabold">
                {item.name}
                {item.verified && <BadgeCheck className="h-4 w-4 text-cyan-300" />}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-8 rounded-[2rem] bg-white p-6 text-slate-900 lg:grid-cols-[.9fr_1.1fr] sm:p-8">
          <div>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
              Before / After UI Concept
            </span>
            <h3 className="mt-4 text-2xl font-black">مقارنة تفاعلية قبل وبعد</h3>
            <p className="mt-3 leading-7 text-slate-600">
              حرّكي المؤشر لمحاكاة Slider بصري. في النسخة النهائية يمكنك استبدال الخلفيتين
              بصورتين حقيقيتين بعد الحصول على إذن الاستخدام.
            </p>
            <input
              className="mt-6 w-full accent-teal-700"
              type="range"
              min="10"
              max="90"
              value={after}
              onChange={(e) => setAfter(Number(e.target.value))}
              aria-label="تحريك مقارنة قبل وبعد"
            />
          </div>

          <div className="relative min-h-64 overflow-hidden rounded-3xl bg-slate-200">
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-slate-300 to-slate-100 text-center">
              <div>
                <p className="text-5xl">😁</p>
                <p className="mt-3 font-black text-slate-600">قبل العلاج</p>
              </div>
            </div>
            <div
              className="absolute inset-y-0 left-0 overflow-hidden bg-gradient-to-br from-cyan-100 to-white"
              style={{ width: `${after}%` }}
            >
              <div className="grid h-full min-w-[560px] place-items-center text-center">
                <div>
                  <p className="text-5xl">✨😁</p>
                  <p className="mt-3 font-black text-teal-700">بعد العلاج</p>
                </div>
              </div>
            </div>
            <div
              className="absolute inset-y-0 w-1 bg-white shadow-xl"
              style={{ left: `${after}%` }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
