import CommandPalette from "@/components/CommandPalette";
import Effects from "@/components/Effects";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Projects from "@/components/Projects";
import { About, Contact, Experience, Footer, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <Effects />
    </>
  );
}
