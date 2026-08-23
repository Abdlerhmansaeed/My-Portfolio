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
import { Smartphone, Layers, Zap, Gauge, Rocket, Blocks, ArrowUpRight } from "lucide-react";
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
import { AppImages } from "../data/images";
import {
  blogPosts,
  contactInfo,
  experiences,
  heroContent,
  highlights,
  projects,
  services,
  skills,
  stats,
  testimonials,
  type ProjectCategory,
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
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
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
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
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
    return projects.filter((p) => p.category === filter);
  }, [filter]);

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
    <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-5 pb-20 pt-10 sm:px-10">
      <TopNav />

      <Hero />

      <section id="about" className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur-lg sm:grid-cols-[1.1fr_0.9fr] sm:px-12 lg:gap-16">
        <motion.div {...sectionFade} className="space-y-6">
          <SectionHeading
            eyebrow="About"
            title="Flutter-first product builder"
            description="Who I am, how I work, and what excites me about mobile experiences."
          />
          <div className="space-y-5 text-base leading-relaxed text-neutral-300 sm:text-lg sm:leading-[1.8] lg:max-w-3xl">
            <p>
              Flutter developer with 2.5 years of hands-on experience building robust, scalable apps using Flutter, Dart, and Clean Architecture. I focus on state management with Cubit/Bloc/Provider, Firebase integrations, and reliable API layers.
            </p>
            <p>
              I care about maintainability and delivery: repository patterns, modular features, unit/widget testing, and CI/CD to keep releases predictable. My work spans booking systems, fitness platforms, e-commerce, and live tracking.
            </p>
            <p>
              Based in Cairo and open to Flutter roles and freelance work. Let’s collaborate on mobile experiences that ship fast and stay stable in production.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:max-w-3xl">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-center shadow-sm backdrop-blur"
              >
                <div className="text-3xl font-bold text-white">{item.value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-neutral-400">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          {...sectionFade}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative h-full"
        >
          <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/80 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.04),transparent_30%)]" />
            <div className="relative z-10 space-y-6">
              {/* Header Status Bar */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                      Availability
                    </span>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                    GMT+2 (Cairo)
                  </span>
                </div>
                <div className="mt-2 text-lg font-semibold leading-snug text-white sm:text-xl">
                  {contactInfo.availability}
                </div>
              </div>

              {/* Grid of Highlight Categories */}
              <div className="grid grid-cols-1 gap-3 text-sm text-neutral-300 sm:grid-cols-2">
                {highlights.map((h) => (
                  <div
                    key={h.title}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <div>
                      <div className="mb-3.5 space-y-1.5 border-b border-white/10 pb-3">
                        <h4 className="text-xs font-semibold leading-snug text-white">
                          {h.title}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                          <span>{h.level}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-xs text-neutral-200">
                        {h.items.map((item) => (
                          <span
                            key={item}
                            className="inline-flex h-7 items-center rounded-lg border border-white/10 bg-white/5 px-2.5 text-[11px] font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Quote Banner */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white shadow-inner">
                  ✨
                </div>
                <p>
                  Open to collaborations, audits, and launch-ready builds. Let’s design, ship, and iterate together.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="skills" className="space-y-10">
        <SectionHeading
          eyebrow="Skills"
          title="Focused on mobile craft"
          description="Tools and practices I use to build reliable, delightful Flutter products."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((block, idx) => (
            <motion.div
              key={block.category}
              {...sectionFade}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className="gradient-border rounded-3xl bg-white/5 p-7 backdrop-blur-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="text-xl font-semibold text-white">{block.category}</div>
                <div className="h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.12)]" />
              </div>
              <div className="space-y-5">
                {block.items.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-neutral-300">
                      <span>{skill.name}</span>
                      <span className="font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-white"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="space-y-10">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Shipping cross-platform apps, design systems, and supporting tools for teams."
        />
        <div className="flex flex-wrap gap-3">
          {["All"].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as ProjectCategory | "All")}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                filter === category
                  ? "btn-white-solid border-white shadow-lg"
                  : "border-white/10 bg-white/5 text-neutral-400 hover:border-white/40 hover:text-white",
              )}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              {...sectionFade}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl backdrop-blur"
            >
              <div
                onClick={() => setSelectedProject(project)}
                className={cn(
                  "relative h-48 w-full cursor-pointer overflow-hidden bg-neutral-900/90 border-b border-white/10",
                  gradientClasses[idx % gradientClasses.length],
                )}
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-contain p-5 transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.25),transparent_35%),radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.18),transparent_30%)] transition duration-500 group-hover:scale-105" />
                )}
                {project.screenshots && project.screenshots.length > 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100 backdrop-blur-xs">
                    <span className="rounded-full bg-white/20 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                      View Screenshots ({project.screenshots.length}) 🖼️
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-neutral-400">
                  <span>{project.category}</span>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-white hover:underline text-xs font-medium"
                  >
                    Details & Gallery ↗
                  </button>
                </div>
                <div className="space-y-2">
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-lg font-semibold text-white cursor-pointer hover:text-neutral-300 transition"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-400">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-neutral-300">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 px-3 py-1 backdrop-blur"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  {project.links && project.links.length > 0 ? (
                    project.links.map((l) => (
                      <Link
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/15"
                      >
                        <span>{l.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
                      </Link>
                    ))
                  ) : (
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-neutral-300"
                    >
                      <span>View details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="services" className="space-y-10">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          description="End-to-end Flutter builds, design sprints, integration work, and coaching."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              {...sectionFade}
              transition={{ duration: 0.55, delay: idx * 0.03 }}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                {service.icon && serviceIcons[service.icon] ? (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-white shadow-inner backdrop-blur-md">
                    {React.createElement(serviceIcons[service.icon], {
                      className: "h-5 w-5 text-neutral-200",
                    })}
                  </div>
                ) : (
                  <div className="h-11 w-11 shrink-0 rounded-2xl border border-white/10 bg-white/10" />
                )}
              </div>
              <p className="text-sm leading-relaxed text-neutral-400">{service.description}</p>
              <div className="mt-auto text-sm font-semibold text-white">Contact for quote</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="experience" className="space-y-10">
        <SectionHeading
          eyebrow="Experience"
          title="Timeline"
          description="Product-led Flutter roles plus education that shape how I deliver."
        />
        <div className="relative space-y-8 border-l border-white/10 pl-8">
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-white via-neutral-500 to-transparent" />
          {experiences.map((item, idx) => (
            <motion.div
              key={`${item.company}-${item.role}`}
              {...sectionFade}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="absolute -left-[37px] top-6 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_0_10px_rgba(255,255,255,0.1)]" />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm uppercase tracking-[0.2em] text-neutral-400">{item.company}</div>
                  <h3 className="text-xl font-semibold text-white">{item.role}</h3>
                </div>
                <span className="text-sm text-neutral-400">{item.period}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{item.summary}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="testimonials" className="space-y-10">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          description="Notes from partners who shipped with me."
        />
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="!pb-12"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <motion.div
                {...sectionFade}
                transition={{ duration: 0.55, delay: idx * 0.04 }}
                className="h-full rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-white/20 to-white/5 text-base font-bold text-white shadow-inner">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-white">{t.name}</div>
                    <div className="text-sm text-neutral-400">{t.title}</div>
                  </div>
                </div>
                <p className="text-base leading-relaxed text-neutral-300">“{t.quote}”</p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section id="blog" className="space-y-10">
        <SectionHeading
          eyebrow="Articles"
          title="Writing about Flutter"
          description="Notes on architecture, motion design, and launch strategies."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <motion.article
              key={post.title}
              {...sectionFade}
              transition={{ duration: 0.55, delay: idx * 0.03 }}
              className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
            >
              <div className="text-xs uppercase tracking-[0.2em] text-neutral-400">
                {post.date} • {post.readTime}
              </div>
              <h3 className="text-xl font-semibold text-white">{post.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-400">{post.excerpt}</p>
              <div className="mt-auto text-sm font-semibold text-white">Read more</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="space-y-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s work together"
          description="Tell me about your product goals and timelines. I respond within one business day."
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            {...sectionFade}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <label className="text-sm text-neutral-400">Name *</label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-white/50"
                  placeholder="Jane Doe"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-neutral-400">{errors.name.message}</p>
                )}
              </div>
              <div className="space-y-1">
                <label className="text-sm text-neutral-400">Email *</label>
                <input
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-white/50"
                  placeholder="you@example.com"
                  type="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs text-neutral-400">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm text-neutral-400">Subject</label>
              <input
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-white/50"
                placeholder="App redesign, MVP, or consultation"
                {...register("subject")}
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm text-neutral-400">Message *</label>
              <textarea
                rows={5}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-white/50"
                placeholder="Share context, goals, and timelines"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-xs text-neutral-400">{errors.message.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="btn-white-solid inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-xl transition hover:scale-[1.01] disabled:opacity-70 sm:w-auto"
            >
              {formStatus === "sending" ? "Sending..." : "Send message"}
            </button>
            {formStatus === "sent" && (
              <p className="text-sm text-white">Thanks! I'll reply shortly.</p>
            )}
            {formStatus === "error" && (
              <p className="text-sm text-neutral-400">Something went wrong. Try again?</p>
            )}
          </motion.form>
          <motion.div
            {...sectionFade}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg backdrop-blur"
          >
            <div className="text-xl font-semibold text-white">Contact info</div>
            <div className="space-y-4 text-sm text-neutral-300">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <span>Email</span>
                <Link className="text-white" href={`mailto:${contactInfo.email}`}>
                  {contactInfo.email}
                </Link>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <span>Phone</span>
                <Link className="text-white" href={`tel:${contactInfo.phone}`}>
                  {contactInfo.phone}
                </Link>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <span>Location</span>
                <span className="text-white">{contactInfo.location}</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm leading-relaxed text-neutral-400">
                Available for product builds, audits, and long-term partnerships. Let’s tailor the engagement to your roadmap.
              </div>
            </div>
          </motion.div>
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
              ) : (
                <Link
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-white-solid inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-lg transition hover:scale-[1.02]"
                >
                  <span>View details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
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

function TopNav() {
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#fitness-showcase", label: "Showcase" },
    { href: "#services", label: "Services" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-4 z-50">
      <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/70 px-4 py-3 shadow-lg backdrop-blur dark:bg-black/80">
        <Link href="#hero" className="flex items-center gap-2 text-sm font-semibold text-white">
          <span className="btn-white-solid inline-flex h-9 w-9 items-center justify-center rounded-full shadow-lg font-bold">A</span>
          <span>Abdelrhman</span>
        </Link>
        <nav className="hidden items-center gap-4 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm text-neutral-400 transition hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="#projects"
            className="btn-white-solid hidden rounded-full px-4 py-2 text-sm font-semibold shadow-md transition hover:scale-[1.02] sm:inline-flex"
          >
            View work
          </Link>
          {/* <ThemeToggle /> */}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-8 pb-14 pt-14 shadow-xl backdrop-blur sm:px-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.04),transparent_25%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.03),transparent_22%)]" />
      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
            <span>Mobile Applications Specialist</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {heroContent.name} • {heroContent.role}
            </h1>
            <div className="text-xl text-neutral-400">
              <ReactTyped
                strings={heroContent.typed}
                typeSpeed={50}
                backSpeed={30}
                loop
              />
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-400">{heroContent.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {heroContent.ctas.map((cta) => (
              <Link
                key={cta.label}
                href={cta.href}
                className={cn(
                  "rounded-full px-6 py-3.5 text-sm font-semibold transition",
                  cta.primary
                    ? "btn-white-solid rounded-full px-6 py-3.5 text-sm font-semibold shadow-xl hover:scale-[1.02]"
                    : "border border-white/15 bg-white/5 text-white hover:border-white/40",
                )}
              >
                {cta.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-400">
            {heroContent.socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:border-white/40 hover:text-white"
              >
                {social.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/70 p-8 shadow-2xl backdrop-blur">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -right-4 bottom-0 h-28 w-28 rounded-full bg-white/5 blur-3xl" />
            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-neutral-400">
                <span>Case Highlights</span>
                <span className="text-white">On mobile</span>
              </div>
              <div className="grid gap-4">
                {[
                  "Performance budgets with Flutter DevTools",
                  "Design systems mapped to Material 3",
                  "Release train + staged rollouts",
                ].map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-neutral-300"
                  >
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-white" />
                    <span>{item}</span>
                    <span className="ml-auto text-xs text-neutral-500">0{idx + 1}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-neutral-300">
                Let’s turn your roadmap into a polished, performant mobile experience with Flutter.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-4 rounded-3xl border border-white/10 bg-white/5 px-6 py-6 text-sm text-neutral-400 backdrop-blur sm:px-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-base font-semibold text-white">Abdelrhman • Flutter Developer</div>
          <div className="text-xs text-neutral-500">Building expressive, production-ready mobile apps.</div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-neutral-400">
          <Link href="#about" className="hover:text-white">
            About
          </Link>
          <Link href="#projects" className="hover:text-white">
            Projects
          </Link>
          <Link href="#contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
