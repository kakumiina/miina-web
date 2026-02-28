import Hero from "@/components/Hero";
import About from "@/components/About";
import Modes from "@/components/Modes";
import Framework from "@/components/Framework";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f]">
      <Hero />
      <About />
      <Modes />
      <Framework />
      <Story />
      <Footer />
    </main>
  );
}
