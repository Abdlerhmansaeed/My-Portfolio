  "use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ReactTyped } from "react-typed";
import { z } from "zod";
import {
  Smartphone,
  Layers,
  Zap,
  Gauge,
  Rocket,
  Blocks,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  FileText,
  Sparkles,
} from "lucide-react";
import React from "react";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone,
  Layers,
  Zap,
  Gauge,
  Rocket,
  Blocks,
};

import { SectionHeading } from "../components/section-heading";
import { ThemeToggle } from "../components/theme-toggle";
import { ImageLightbox } from "../components/image-lightbox";
import { HeroShowcase } from "../components/hero-showcase";
import { AboutBento } from "../components/about-bento";
import { SkillsGrid } from "../components/skills-grid";
import { ProjectCard } from "../components/project-card";
import { ServicesGrid } from "../components/services-grid";
import { ExperienceTimeline } from "../components/experience-timeline";
import { TestimonialsSlider } from "../components/testimonials-slider";
import { ArticlesGrid } from "../components/articles-grid";
import { ContactInfoCard } from "../components/contact-panel";
import { Footer } from "../components/footer";
import { FloatingNavbar } from "../components/floating-navbar";
import { AppImages } from "../data/images";
import {
  blogPosts,
  contactInfo,
  experiences,
  heroContent,
  highlights,
  projects,
  projectCategories,
  services,
  skills,
  stats,
  testimonials,
  type ProjectCategory,
  type ProjectItem,
} from "../data/content";
import { cn } from "../lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().max(120).optional(),
  message: z.string().min(10, "Tell me about your project"),
});

type ContactForm = z.infer<typeof contactSchema>;

const sectionFade = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-20%" },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const },
};

const gradientClasses = [
  "from-white/10 via-neutral-400/10 to-white/5",
  "from-neutral-300/10 via-white/10 to-neutral-400/5",
  "from-white/8 via-neutral-500/10 to-white/10",
  "from-neutral-400/10 via-white/8 to-neutral-300/10",
];

export default function Home() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    initialIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    initialIndex: 0,
    title: "",
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.domain === filter);
  }, [filter]);

  const visibleProjects = useMemo(() => {
    if (filter !== "All" || showAllProjects) {
      return filteredProjects;
    }
    return filteredProjects.slice(0, 4);
  }, [filteredProjects, filter, showAllProjects]);

  const onSubmit = async (data: ContactForm) => {
    setFormStatus("sending");
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "your-form-id";

    if (formspreeId === "your-form-id") {
      await new Promise((resolve) => setTimeout(resolve, 900));
      setFormStatus("sent");
      reset();
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed to send");
      setFormStatus("sent");
      reset();
    } catch (error) {
      console.error(error);
      setFormStatus("error");
    }
  };

  return (
    <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-14 sm:gap-20 px-3.5 pb-16 pt-3 sm:px-10 sm:pb-20 sm:pt-6">
      <FloatingNavbar />

      <Hero />

      <section id="about" className="space-y-6 sm:space-y-10">
        <SectionHeading
          eyebrow="About Me"
          title="Flutter-first product builder"
          description="Who I am, my core engineering philosophy, and what drives my craft."
        />
        <AboutBento />
      </section>

      <section id="skills" className="space-y-10">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Focused on mobile craft"
          description="Tools, architectures, and practices I use to build reliable, delightful Flutter products."
        />
        <SkillsGrid />
      </section>

      <section id="projects" className="space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Portfolio"
            title="Selected Projects"
            description="Production mobile apps, scalable architectures, and cross-platform ecosystems."
          />
          <div className="text-xs font-mono text-neutral-400">
            Showing <span className="text-white font-semibold">{visibleProjects.length}</span> of {filteredProjects.length} projects
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div className="flex flex-wrap gap-2.5">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setFilter(category);
                setShowAllProjects(false);
              }}
              className={cn(
                "rounded-full border px-4 py-2 text-xs sm:text-sm font-medium transition duration-200",
                filter === category
                  ? "btn-white-solid border-white shadow-lg scale-[1.02]"
                  : "border-white/10 bg-white/5 text-neutral-400 hover:border-white/30 hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Standardized Project Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.title}
              project={project}
              idx={idx}
              onSelectProject={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Show More / Show Less Toggle Button */}
        {filter === "All" && filteredProjects.length > 4 && (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowAllProjects(!showAllProjects)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-900/90 px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-2xl backdrop-blur-md transition duration-300 hover:scale-105 hover:border-white/40 hover:bg-neutral-800"
            >
              <span>{showAllProjects ? "Show Less Projects" : `Show All Projects (+${filteredProjects.length - 4})`}</span>
              <span className="transition duration-300 group-hover:translate-y-0.5">
                {showAllProjects ? "▲" : "▼"}
              </span>
            </button>
          </div>
        )}
      </section>

      <section id="services" className="space-y-10">
        <SectionHeading
          eyebrow="Services & Expertise"
          title="Engineering & Consultation"
          description="End-to-end Flutter builds, architecture audits, performance tuning, and store releases."
        />
        <ServicesGrid />
      </section>

      <section id="experience" className="space-y-10">
        <SectionHeading
          eyebrow="Career Journey"
          title="Experience & Education"
          description="Commercial Flutter engineering roles and computer science foundations that shape my delivery."
        />
        <ExperienceTimeline />
      </section>

      <section id="testimonials" className="space-y-10">
        <SectionHeading
          eyebrow="Social Proof"
          title="What Leaders & Clients Say"
          description="Direct endorsements from project leads, founders, and engineering managers."
        />
        <TestimonialsSlider />
      </section>

      <section id="blog" className="space-y-10">
        <SectionHeading
          eyebrow="Technical Writing"
          title="Architectural Articles"
          description="In-depth guides on Clean Architecture, reactive state, and high-performance Flutter systems."
        />
        <ArticlesGrid />
      </section>

      <section id="contact" className="space-y-10">
        <SectionHeading
          eyebrow="Contact & Collaboration"
          title="Let’s build something exceptional"
          description="Available for high-impact Flutter roles, contract architecture, and mobile consulting."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            {...sectionFade}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-3xl border border-white/10 bg-neutral-950/70 p-7 sm:p-8 shadow-xl backdrop-blur-xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300">Your Name *</label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none ring-0 transition focus:border-white/40 focus:bg-white/10"
                  placeholder="e.g. John Smith"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-rose-400">{errors.name.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-300">Your Email *</label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none ring-0 transition focus:border-white/40 focus:bg-white/10"
                  placeholder="you@company.com"
                  type="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-rose-400">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-300">Subject</label>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none ring-0 transition focus:border-white/40 focus:bg-white/10"
                placeholder="Flutter App Build / Consultation / Job Opportunity"
                {...register("subject")}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-300">Message *</label>
              <textarea
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-500 outline-none ring-0 transition focus:border-white/40 focus:bg-white/10"
                placeholder="Tell me about your product goals, technical stack, or project timelines..."
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-rose-400">{errors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="btn-white-solid inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs sm:text-sm font-semibold shadow-xl transition hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
            >
              {formStatus === "sending" ? "Sending message..." : "Send message 🚀"}
            </button>
            {formStatus === "sent" && (
              <p className="text-sm font-semibold text-emerald-400">Message sent successfully! I will reply within 24 hours.</p>
            )}
            {formStatus === "error" && (
              <p className="text-sm font-semibold text-rose-400">Something went wrong. Please try again or email directly.</p>
            )}
          </motion.form>

          <ContactInfoCard />
        </div>
      </section>

      <Footer />

      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-xl"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-white/20 bg-neutral-900/95 p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-semibold text-white">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                ✕
              </button>
            </div>

            {/* Screenshots Swiper Gallery */}
            {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-neutral-400">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                    Product Showcase & Screenshots ({selectedProject.screenshots.length})
                  </span>
                  <span className="text-neutral-400 font-medium">Click to expand 🔍</span>
                </div>
                <Swiper
                  modules={[Navigation, Pagination]}
                  spaceBetween={16}
                  slidesPerView={1}
                  navigation
                  pagination={{ clickable: true }}
                  breakpoints={{
                    640: { slidesPerView: selectedProject.screenshots.length > 1 ? 1.4 : 1 },
                  }}
                  className="!pb-12"
                >
                  {selectedProject.screenshots.map((img, idx) => (
                    <SwiperSlide key={img}>
                      <div
                        onClick={() =>
                          setLightboxState({
                            isOpen: true,
                            images: selectedProject.screenshots || [],
                            initialIndex: idx,
                            title: selectedProject.title,
                          })
                        }
                        className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl bg-neutral-950/80 border border-white/10 transition duration-300 hover:border-white/40 hover:shadow-2xl"
                      >
                        <Image
                          src={img}
                          alt={`${selectedProject.title} screenshot ${idx + 1}`}
                          fill
                          className="object-contain p-2 transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition duration-300 group-hover:opacity-100 backdrop-blur-xs">
                          <span className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md transition group-hover:scale-105">
                            <span>Expand Fullscreen</span>
                            <span>🔍</span>
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}

            {/* Description & Tags */}
            <div className="space-y-4">
              <p className="text-base leading-relaxed text-neutral-300">
                {selectedProject.description}
              </p>
              <div className="flex flex-wrap gap-2 text-xs text-neutral-300">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-neutral-300 backdrop-blur"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Store / GitHub Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {selectedProject.links && selectedProject.links.length > 0 ? (
                selectedProject.links.map((l) => (
                  <Link
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-white-solid inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-lg transition hover:scale-[1.02]"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                ))
              ) : selectedProject.link && selectedProject.link !== "#" ? (
                <Link
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-white-solid inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-lg transition hover:scale-[1.02]"
                >
                  <span>{selectedProject.badge === "Open Source" ? "GitHub Repo" : "View Project"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : (
                <span className="text-xs text-neutral-400 font-medium">Enterprise Production Project</span>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {lightboxState.isOpen && lightboxState.images && lightboxState.images.length > 0 && (
        <ImageLightbox
          isOpen={lightboxState.isOpen}
          images={lightboxState.images}
          initialIndex={lightboxState.initialIndex}
          title={lightboxState.title}
          onClose={() =>
            setLightboxState((prev) => ({
              ...prev,
              isOpen: false,
            }))
          }
        />
      )}
    </div>
  );
}

function Hero() {
  const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    GitHub: Github,
    LinkedIn: Linkedin,
    Email: Mail,
    Phone: Phone,
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/70 p-5 sm:px-12 sm:pb-16 sm:pt-16 shadow-xl backdrop-blur"
    >
      <div className="hidden md:block absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.04),transparent_30%)]" />
      <div className="relative z-10 grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 sm:space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Mobile Applications Specialist</span>
          </div>
          
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {heroContent.name}
              <span className="block text-lg sm:text-3xl font-medium text-neutral-400 mt-1 sm:mt-2">
                Flutter & Clean Architecture Engineer
              </span>
            </h1>
            
            <div className="text-base sm:text-xl font-mono text-emerald-400 min-h-[26px] sm:min-h-[28px]">
              <ReactTyped
                strings={heroContent.typed}
                typeSpeed={45}
                backSpeed={25}
                loop
              />
            </div>
            
            <p className="max-w-2xl text-xs sm:text-lg leading-relaxed text-neutral-300">
              {heroContent.intro}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
            {heroContent.ctas.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={cn(
                  "inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold transition shadow-md",
                  cta.primary
                    ? "btn-white-solid hover:scale-[1.03]"
                    : "border border-white/15 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                )}
              >
                <span>{cta.label}</span>
                {cta.primary ? (
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                ) : cta.label.includes("Resume") ? (
                  <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-neutral-400" />
                ) : (
                  <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-neutral-400" />
                )}
              </Link>
            ))}
          </div>

          {/* Social Icons Bar */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-2 border-t border-white/10">
            {heroContent.socials.map((social) => {
              const Icon = socialIcons[social.label] || ArrowUpRight;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-neutral-300 transition duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5 text-neutral-400 transition group-hover:text-white" />
                  <span>{social.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive Flutter Showcase */}
        <div className="relative w-full">
          <HeroShowcase />
        </div>
      </div>
    </section>
  );
}
