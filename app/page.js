import ContactCta from "@/components/ContactCta";
import Hero from "@/components/Hero";
import JournalPreview from "@/components/JournalPreview";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import TechStrip from "@/components/TechStrip";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechStrip />
      <Projects />
      <Skills />
      <JournalPreview />
      <ContactCta />
    </main>
  );
}
