import React, { useEffect, useState } from "react";
import { Camera, Maximize2, ShieldCheck, X } from "lucide-react";

import signIndoor from "../assets/clinic/clinic-sign-indoor.jpg";
import signNight from "../assets/clinic/clinic-sign-night.jpg";
import reception from "../assets/clinic/reception.jpg";
import sterilizer from "../assets/clinic/sterilizer.jpg";
import xray from "../assets/clinic/dental-xray.jpg";
import toolsBox from "../assets/clinic/dental-tools-box.jpg";
import instruments from "../assets/clinic/sterile-instruments.jpg";
import treatmentRoom from "../assets/clinic/treatment-room.jpg";
import endo from "../assets/clinic/endo-device.jpg";
import scaler from "../assets/clinic/scaler-device.jpg";

const photos = [
  { src: treatmentRoom, title: "غرفة العلاج", tag: "العيادة" },
  { src: reception, title: "الاستقبال", tag: "العيادة" },
  { src: signNight, title: "لوحة العيادة", tag: "الهوية" },
  { src: sterilizer, title: "جهاز التعقيم", tag: "التعقيم" },
  { src: xray, title: "جهاز الأشعة السنية", tag: "التقنيات" },
  { src: endo, title: "جهاز علاج العصب", tag: "التقنيات" },
  { src: scaler, title: "جهاز تنظيف الأسنان", tag: "التقنيات" },
  { src: instruments, title: "أدوات معقمة ومغلفة", tag: "التعقيم" },
  { src: toolsBox, title: "أدوات وتجهيزات الأسنان", tag: "التجهيزات" },
  { src: signIndoor, title: "هوية العيادة", tag: "الهوية" },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const close = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-extrabold text-teal-700">
              <Camera className="h-4 w-4" /> صور حقيقية من العيادة
            </span>
            <h2 className="section-title mt-5">جولة داخل عيادة د. عبير إقبال</h2>
            <p className="section-subtitle">
              تعرّفي على بيئة العيادة وبعض الأجهزة والتجهيزات المستخدمة. اضغطي على أي صورة لعرضها بحجم أكبر.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700">
            <ShieldCheck className="h-5 w-5" /> اهتمام بالنظافة وتنظيم الأدوات
          </div>
        </div>

        <div className="mt-10 grid auto-rows-[210px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((photo, index) => (
            <button
              key={photo.title}
              onClick={() => setSelected(photo)}
              className={`group relative overflow-hidden rounded-3xl bg-slate-100 text-right ${
                index === 0 ? "col-span-2 row-span-2" : ""
              } ${index === 1 ? "col-span-2 md:col-span-1 md:row-span-2" : ""}`}
              aria-label={`عرض صورة ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/5 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                <div>
                  <span className="text-[11px] font-bold text-cyan-200">{photo.tag}</span>
                  <p className="mt-1 font-black">{photo.title}</p>
                </div>
                <Maximize2 className="h-5 w-5 shrink-0 opacity-80" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[120] grid place-items-center bg-slate-950/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <button
            className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-slate-900"
            onClick={() => setSelected(null)}
            aria-label="إغلاق الصورة"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.src}
              alt={selected.title}
              className="max-h-[82vh] w-auto max-w-full rounded-3xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-center font-bold text-white">{selected.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
