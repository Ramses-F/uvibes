import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Logos from "./components/Logos";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main className="bg-white text-gray-900">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Stats />
      <Logos />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}