import React from "react";
import { Award, CheckCircle2, GraduationCap } from "lucide-react";
import { values } from "../data/clinicData";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <article className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-soft sm:p-9">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-teal-200">
              عن الطبيبة والعيادة
            </span>
            <h2 className="mt-5 text-3xl font-black">د. عبير إقبال</h2>
            <p className="mt-4 leading-8 text-slate-300">
              طبيبة أسنان تهتم ببناء خطة علاج واضحة، شرح الخيارات للمريض، والمتابعة
              الدقيقة مع التركيز على الراحة وجودة النتائج.
            </p>

            <div className="mt-7 grid gap-3">
              <div className="flex gap-3 rounded-2xl bg-white/5 p-4">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <div>
                  <p className="font-extrabold">تأهيل أكاديمي مهني</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    طب وجراحة الأسنان مع تطوير مستمر للمهارات السريرية.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 rounded-2xl bg-white/5 p-4">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                <div>
                  <p className="font-extrabold">رعاية تتمحور حول المريض</p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    تشخيص، توعية، خيارات علاجية، ومتابعة بعد الإجراء.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 flex gap-2 text-sm leading-7 text-slate-300">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />
              ملاحظة أكاديمية: يمكن استبدال بيانات المؤهلات هنا بالمؤهلات الحقيقية قبل التسليم النهائي.
            </p>
          </article>

          <div>
            <h2 className="section-title">قيم أساسية في تجربة العلاج</h2>
            <p className="section-subtitle">
              صُمم هذا الجزء كـ Atomic Cards قابلة لإعادة الاستخدام، وتستقبل البيانات عبر Props.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-soft"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
