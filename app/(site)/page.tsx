import Hero from "../components/Hero";
import Courses from "../components/Courses";
import Features from "../components/Features";
import Message from "../components/Message";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-[#07182F]">
      {/* Hero */}
      <Hero />

      {/* أول حاجة بعد الهيرو: المناهج */}
      <Courses />

      {/* ليه تختار الأكاديمية */}
      <Features />

      {/* رسالة الأستاذ */}
      <Message />

      {/* عن الأستاذ */}
      <About />

      {/* آراء الطلاب */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </main>
  );
}