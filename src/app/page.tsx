import Hero from "@/components/Hero";
import Archive from "@/components/Archive";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <Archive />
      <About />
      <Resume />
      <Contact />
    </div>
  );
}
