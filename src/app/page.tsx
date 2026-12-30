import { AboutSection } from "@/sections/About";
import { ContactSection } from "@/sections/Contact";
import { ExperienceSection } from "@/sections/Experience";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/Hero";
import { ProjectsSection } from "@/sections/Projects";
import { EarlierWorkSection } from "@/sections/EarlierWork";

export default function Home() {
  return (
    <div>
      <Header />
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <EarlierWorkSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
