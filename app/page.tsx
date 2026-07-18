import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogConsole from "@/components/LogConsole";
import Experience from "@/components/Experience";
import SkillsRow from "@/components/SkillsRow";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <LogConsole />
      <Experience />
      <SkillsRow />
      <Education />
      <Contact />
    </main>
  );
}
