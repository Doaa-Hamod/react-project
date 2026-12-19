import React from "react";
import { MapPin, MessageCircle, Phone, HeartPulse } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white">
      <div className="container-page grid gap-8 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-600">
              <HeartPulse className="h-6 w-6" />
            </div>
            <div>
              <p className="font-black">عيادة د. عبير إقبال</p>
              <p className="text-xs text-slate-400">لطب وجراحة الأسنان</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-400">
            واجهة أكاديمية احترافية مبنية باستخدام React وTailwind CSS ومصممة بأسلوب RTL.
          </p>
        </div>

        <div>
          <h3 className="font-black">روابط سريعة</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-400">
            <a href="#about" className="hover:text-cyan-300">عن العيادة</a>
            <a href="#services" className="hover:text-cyan-300">الخدمات</a>
            <a href="#booking" className="hover:text-cyan-300">الحجز</a>
            <a href="#faq" className="hover:text-cyan-300">الأسئلة الشائعة</a>
          </div>
        </div>

        <div>
          <h3 className="font-black">التواصل</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <a href="tel:+967776390553" className="flex items-center gap-2 hover:text-cyan-300">
              <Phone className="h-4 w-4" /> 776 390 553
            </a>
            <a href="https://wa.me/967777000000" className="flex items-center gap-2 hover:text-cyan-300">
              <MessageCircle className="h-4 w-4" /> واتساب مباشر
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0" /> صنعاء - بعد جسر السنينة باتجاه مذبح - صيدلية الوسط الحديث - قبل جامعة اليمن
            </p>
          </div>
        </div>

        <div>
          <h3 className="font-black">الموقع والخدمات الاجتماعية</h3>
          <div className="mt-4 grid h-28 place-items-center rounded-2xl border border-white/10 bg-white/5 text-center text-xs text-slate-400">
            الموقع: صنعاء - مذبح
          </div>
          <div className="mt-4 flex gap-2">
            <a aria-label="Instagram" href="#" className="grid h-9 min-w-9 place-items-center rounded-xl bg-white/10 px-2 text-[10px] font-black hover:bg-teal-600">
              IG
            </a>
            <a aria-label="Facebook" href="#" className="grid h-9 min-w-9 place-items-center rounded-xl bg-white/10 px-2 text-[10px] font-black hover:bg-teal-600">
              FB
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>© 2026 عيادة الدكتورة عبير إقبال. جميع الحقوق محفوظة.</p>
          <p>Academic Web Design & Development Project — React + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
