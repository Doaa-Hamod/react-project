import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import { faqs } from "../data/clinicData";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="container-page max-w-4xl">
        <h2 className="section-title text-center">أسئلة شائعة</h2>
        <p className="section-subtitle mx-auto text-center">
          Accordion تفاعلي لإظهار وإخفاء الإجابات باستخدام State.
        </p>

        <div className="mt-10 grid gap-3">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <article key={item.question} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <button
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-right"
                  aria-expanded={open}
                >
                  <span className="font-extrabold">{item.question}</span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${open ? "rotate-180 text-teal-700" : ""}`} />
                </button>
                {open && <p className="border-t border-slate-100 px-5 py-5 text-sm leading-7 text-slate-600">{item.answer}</p>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
