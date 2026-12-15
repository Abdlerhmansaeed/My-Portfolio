import { Hero } from "@/components/hero";
import { StatsBand } from "@/components/stats-band";
import { FeaturedProjects } from "@/components/featured-projects";
import { MoreProjects } from "@/components/more-projects";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ExperienceSection } from "@/components/experience-section";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBand />
      <FeaturedProjects />
      <MoreProjects />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <Contact />
    </>
  );
}
