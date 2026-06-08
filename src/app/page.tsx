import Hero from "@/components/Hero";
import Header from "@/components/Layout/Header/Header";
import Archive from "@/components/Archive";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div>
      <Header />
      {/* <Hero /> */}
      <Archive />
      <About />
      <Resume />
      <Contact />
    </div>
  );
}
