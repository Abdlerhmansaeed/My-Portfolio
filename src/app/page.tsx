import { Hero } from "@/components/hero";
import { WorkShowcase } from "@/components/work-showcase";
import { Capabilities } from "@/components/capabilities";
import { ExperienceLog } from "@/components/experience-log";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="mt-16 space-y-24 sm:mt-24 sm:space-y-32">
          <WorkShowcase />
          <Capabilities />
          <ExperienceLog />
          <Testimonials />
          <Contact />
        </div>
      </div>
    </>
  );
}
