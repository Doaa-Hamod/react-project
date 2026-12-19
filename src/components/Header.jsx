import React, { useEffect, useState } from "react";
import { Menu, Moon, Phone, Sun, HeartPulse, X } from "lucide-react";

const links = [
  ["الرئيسية", "home"],
  ["عن العيادة", "about"],
  ["الخدمات", "services"],
  ["صور العيادة", "gallery"],
  ["الحجز", "booking"],
  ["الآراء", "testimonials"],
  ["الأسئلة", "faq"],
  ["التواصل", "contact"],
];

export default function Header({ onBook }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [darkSim, setDarkSim] = useState(false);

  // useEffect: ينفذ كودًا عند تغير حالة المكون أو بعد ظهوره.
  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + 140;
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop) setActive(id);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const hour = new Date().getHours();
  const isOpen = hour >= 9 && hour < 19;

  return (
    <>
      <div className="bg-slate-950 text-white">
        <div className="container-page flex flex-col gap-2 py-2 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" />
              للطوارئ والاستفسار: 736 730 838
            </span>
            <span>ساعات العمل: 9:00 ص - 7:00 م</span>
          </div>
          <span
            className={`w-fit rounded-full px-3 py-1 font-bold ${
              isOpen
                ? "bg-emerald-400/20 text-emerald-300"
                : "bg-rose-400/20 text-rose-300"
            }`}
          >
            {isOpen ? "مفتوح الآن" : "مغلق الآن"}
          </span>
        </div>
      </div>

      <header className="glass sticky top-0 z-50 border-b border-white/70 shadow-sm">
        <div className="container-page flex h-20 items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3" aria-label="العودة للرئيسية">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-500 text-white shadow-lg shadow-teal-200">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div>
              <p className="font-extrabold text-slate-900">د. عبير إقبال</p>
              <p className="text-xs text-slate-500">لطب وجراحة الأسنان</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-xl px-3 py-2 text-sm font-bold transition ${
                  active === id
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkSim((v) => !v)}
              className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700"
              aria-label="محاكاة تبديل المظهر"
              title="محاكاة تبديل المظهر"
            >
              {darkSim ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={onBook}
              className="focus-ring hidden rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:-translate-y-0.5 hover:bg-amber-400 sm:inline-flex"
            >
              احجز موعدك
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="focus-ring grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white lg:hidden"
              aria-expanded={open}
              aria-label="فتح القائمة"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="container-page border-t border-slate-100 py-3 lg:hidden">
            <div className="grid gap-1">
              {links.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
