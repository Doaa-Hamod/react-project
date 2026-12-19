import { MessageCircle, PhoneCall } from "lucide-react";
import React, { useRef, useState } from "react";
import About from "./components/About";
import BookingForm from "./components/BookingForm";
import BookingModal from "./components/BookingModal";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";

export default function App() {
  const [selectedService, setSelectedService] = useState("");
  const [booking, setBooking] = useState(null);
  const bookingRef = useRef(null);

  function scrollToBooking(serviceId = "") {
    if (serviceId) setSelectedService(serviceId);
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <Header onBook={() => scrollToBooking()} />
      <main>
        <Hero onBook={() => scrollToBooking()} />
        <About />
        <Services onInquire={(serviceId) => scrollToBooking(serviceId)} />
        <Gallery />
        <div ref={bookingRef}>
          <BookingForm
            selectedService={selectedService}
            onSubmitted={(data) => setBooking(data)}
          />
        </div>
        <Testimonials />
        <FAQ />
      </main>
      <Footer />

      <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-2">
        <a
          href="https://wa.me/967776390553"
          className="grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:-translate-y-1"
          aria-label="التواصل عبر واتساب"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href="tel:+967736730838"
          className="grid h-12 w-12 place-items-center rounded-full bg-teal-700 text-white shadow-lg transition hover:-translate-y-1"
          aria-label="الاتصال بالعيادة"
        >
          <PhoneCall className="h-5 w-5" />
        </a>
      </div>

      <BookingModal booking={booking} onClose={() => setBooking(null)} />
    </div>
  );
}
