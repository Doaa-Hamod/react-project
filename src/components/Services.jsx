import { Clock3, MessageCircleMore } from "lucide-react";
import React, { useMemo, useState } from "react";
import { services } from "../data/clinicData";

export default function Services({ onInquire }) {
  const categories = ["الكل", ...new Set(services.map((s) => s.category))];
  const [filter, setFilter] = useState("الكل");

  const filtered = useMemo(
    () => (filter === "الكل" ? services : services.filter((s) => s.category === filter)),
    [filter]
  );

  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="section-title">خدمات الأسنان</h2>
            <p className="section-subtitle">
              شبكة تفاعلية قابلة للفلترة، وكل زر استفسار يرسل الخدمة المختارة مباشرة إلى نموذج الحجز.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="تصفية الخدمات">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`focus-ring rounded-full px-4 py-2 text-sm font-bold transition ${
                  filter === cat
                    ? "bg-teal-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-200 hover:text-teal-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="group flex min-h-[330px] flex-col rounded-[1.7rem] border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:bg-white hover:shadow-soft"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm transition group-hover:bg-teal-700 group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-extrabold text-cyan-700">
                    {service.category}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-black">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{service.description}</p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-slate-500">
                  <Clock3 className="h-4 w-4" />
                  {service.duration}
                </div>

                <button
                  onClick={() => onInquire(service.id)}
                  className="focus-ring mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-teal-700"
                >
                  <MessageCircleMore className="h-4 w-4" />
                  استفسر واحجز
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
