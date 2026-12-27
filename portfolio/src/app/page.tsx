import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hackathons } from "@/components/Hackathons";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Section } from "@/components/Section";
import { Marquee, Stack } from "@/components/Stack";

export default function Home() {
  return (
    <main id="top" className="mx-auto w-full max-w-5xl flex-1 overflow-x-clip px-5">
      <Hero />
      <Marquee />
      <Section id="about" number="01" title="About me">
        <About />
      </Section>
      <Section id="stack" number="02" title="Tech stack">
        <Stack />
      </Section>
      <Section id="work" number="03" title="Projects">
        <Projects />
      </Section>
      <Section id="hackathons" number="04" title="Hackathons">
        <Hackathons />
      </Section>
      <Section id="contact" number="05" title="Get in touch">
        <Contact />
      </Section>
    </main>
  );
}
