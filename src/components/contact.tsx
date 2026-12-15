"use client";

import { useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { site } from "@/data/content";
import { ContactChannels } from "./contact-channels";
import { Reveal } from "./motion-provider";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().max(120).optional(),
  message: z.string().min(10, "A sentence or two is enough to start."),
});

type ContactForm = z.infer<typeof contactSchema>;
type Status = "idle" | "sending" | "sent" | "mail" | "error";

const inputClass =
  "mt-2 w-full rounded-xl border border-rule bg-paper px-3.5 py-3 text-sm text-ink placeholder:text-muted/80 transition-colors duration-200 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const hasFormService = Boolean(process.env.NEXT_PUBLIC_FORMSPREE_ID);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

    if (!formspreeId) {
      const subject =
        data.subject?.trim() || `Project enquiry from ${data.name}`;
      const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mail");
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error("Failed to send");
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="section-dark relative overflow-hidden rounded-[2rem] px-5 py-10 sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_72%)]" />
              <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.32),transparent_66%)]" />
              <div className="absolute -bottom-32 right-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(71,120,245,0.16),transparent_66%)]" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-14">
              <div>
                <p className="meta font-semibold text-[#9db8ff]">Contact</p>
                <h2 className="mt-4 max-w-[14ch] text-balance text-[2.1rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-[3.35rem]">
                  Let&apos;s Build Something Amazing Together.
                </h2>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[#c3cade] sm:text-base">
                  Tell me what you are building and where it is stuck. I reply
                  within one working day.
                </p>

                <div className="mt-8">
                  <ContactChannels />
                </div>
              </div>

              <div className="section-light rounded-[1.75rem] bg-panel p-5 text-ink shadow-[0_34px_80px_-38px_rgba(0,0,0,0.7)] sm:p-7 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-[-0.02em] text-ink">
                      Send a message
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Share a few details and I&apos;ll get back to you.
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                    <Send aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="meta">
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={inputClass}
                        placeholder="Your name"
                        {...register("name")}
                      />
                      {errors.name && (
                        <p
                          id="name-error"
                          className="mt-1.5 text-xs font-medium text-warm"
                        >
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="meta">
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        className={inputClass}
                        placeholder="you@company.com"
                        {...register("email")}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 text-xs font-medium text-warm"
                        >
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="meta">
                      Subject{" "}
                      <span className="normal-case tracking-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="subject"
                      type="text"
                      className={inputClass}
                      placeholder="App build, audit, role or something else"
                      {...register("subject")}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="meta">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      aria-invalid={errors.message ? "true" : "false"}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className={`${inputClass} resize-y leading-relaxed`}
                      placeholder="What are you building, and what needs to happen next?"
                      {...register("message")}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-xs font-medium text-warm"
                      >
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_32px_-14px_rgba(71,120,245,0.95)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong active:translate-y-0 disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending" : "Send message"}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                    {!hasFormService && (
                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        This opens your email app. Nothing is sent until you
                        press send there.
                      </p>
                    )}
                  </div>

                  <div aria-live="polite" role="status" className="min-h-5">
                    {status === "sent" && (
                      <p className="text-sm font-semibold text-live">
                        Message sent. I will reply within one working day.
                      </p>
                    )}
                    {status === "mail" && (
                      <p className="text-sm leading-relaxed text-ink">
                        Your email app should have opened with the message
                        ready. Nothing is sent until you press send there.
                      </p>
                    )}
                    {status === "error" && (
                      <p className="text-sm leading-relaxed text-warm">
                        The message could not be sent. Email{" "}
                        <a
                          href={`mailto:${site.email}`}
                          className="underline underline-offset-4"
                        >
                          {site.email}
                        </a>{" "}
                        directly.
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
