"use client";

import Image from "next/image";
import { useState } from "react";

const CONTACT_INFO = [
  {
    icon: (
      <path
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    label: "Email",
    value: "hello@acme.so",
    href: "mailto:hello@acme.so",
  },
  {
    icon: (
      <path
        d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    label: "Office",
    value: "185 Berry St, San Francisco, CA",
    href: "https://maps.google.com",
  },
  {
    icon: (
      <path
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    label: "Phone",
    value: "+1 (415) 555-0198",
    href: "tel:+14155550198",
  },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("success");
  };

  return (
    <main className="bg-slate-950 text-white min-h-screen overflow-hidden">
      {/* ── Hero with background image ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-40 pb-32 px-4 sm:px-6 overflow-hidden">
        {/* BG image */}
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=75"
            alt="Modern office space"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950" />
        </div>

        <span
          className="mb-5 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs tracking-widest uppercase text-white/50 backdrop-blur-sm"
          style={{ animation: "fadeUp 0.6s ease both" }}
        >
          Get in touch
        </span>

        <h1
          className="max-w-2xl text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            animation: "fadeUp 0.6s 0.1s ease both",
          }}
        >
          We'd love to{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg,#6ee7b7 0%,#3b82f6 60%,#a78bfa 100%)",
            }}
          >
            hear from you.
          </span>
        </h1>

        <p
          className="mt-6 max-w-lg text-base sm:text-lg text-white/50 leading-relaxed"
          style={{
            fontFamily: "'DM Sans',sans-serif",
            animation: "fadeUp 0.6s 0.2s ease both",
          }}
        >
          Whether it's a question, a partnership idea, or just a hello — our
          inbox is always open and we reply within 24 hours.
        </p>
      </section>

      {/* ── Main content: info + form ── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-28 -mt-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left: Contact info cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {CONTACT_INFO.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-2xl border border-white/6 bg-white/[0.03] p-6 transition-all duration-300 hover:bg-white/[0.07] hover:border-white/12"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600/15 text-indigo-400 transition-colors group-hover:bg-indigo-600/25">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <p
                    className="text-xs text-white/35 uppercase tracking-widest mb-0.5"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-medium text-white/80 group-hover:text-white transition-colors"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="rounded-2xl border border-white/6 bg-white/[0.03] p-6">
              <p
                className="text-xs text-white/35 uppercase tracking-widest mb-4"
                style={{ fontFamily: "'DM Sans',sans-serif" }}
              >
                Follow us
              </p>
              <div className="flex gap-3">
                {["Twitter / X", "LinkedIn", "GitHub"].map((net) => (
                  <a
                    key={net}
                    href="#"
                    className="rounded-lg border border-white/8 bg-white/5 px-3 py-1.5 text-xs text-white/50 transition-all hover:bg-white/10 hover:text-white"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    {net}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:col-span-3 rounded-2xl border border-white/6 bg-white/[0.03] p-8 sm:p-10">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center h-full min-h-72 text-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-8 w-8 text-emerald-400"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  className="text-2xl font-bold"
                  style={{ fontFamily: "'Playfair Display',serif" }}
                >
                  Message sent!
                </h3>
                <p
                  className="text-white/45 text-sm max-w-xs"
                  style={{ fontFamily: "'DM Sans',sans-serif" }}
                >
                  Thanks for reaching out. We'll get back to you within 24
                  hours.
                </p>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="mt-2 rounded-lg border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                noValidate
              >
                <h2
                  className="text-2xl font-bold tracking-tight mb-1"
                  style={{ fontFamily: "'Playfair Display',serif" }}
                >
                  Send a message
                </h2>

                {/* Name + Email row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs text-white/40 uppercase tracking-widest"
                      style={{ fontFamily: "'DM Sans',sans-serif" }}
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Sofia Reyes"
                      className="rounded-xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all focus:border-indigo-500/60 focus:bg-white/8 focus:ring-2 focus:ring-indigo-500/20"
                      style={{ fontFamily: "'DM Sans',sans-serif" }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs text-white/40 uppercase tracking-widest"
                      style={{ fontFamily: "'DM Sans',sans-serif" }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="sofia@company.com"
                      className="rounded-xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all focus:border-indigo-500/60 focus:bg-white/8 focus:ring-2 focus:ring-indigo-500/20"
                      style={{ fontFamily: "'DM Sans',sans-serif" }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-xs text-white/40 uppercase tracking-widest"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="rounded-xl border border-white/8 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition-all focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 appearance-none cursor-pointer"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    <option value="" disabled>
                      Select a topic…
                    </option>
                    <option value="general">General enquiry</option>
                    <option value="sales">Sales & pricing</option>
                    <option value="support">Technical support</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs text-white/40 uppercase tracking-widest"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what's on your mind…"
                    className="resize-none rounded-xl border border-white/8 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/20 outline-none transition-all focus:border-indigo-500/60 focus:bg-white/8 focus:ring-2 focus:ring-indigo-500/20"
                    style={{ fontFamily: "'DM Sans',sans-serif" }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition-all duration-200 hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-900/50 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
                  style={{ fontFamily: "'DM Sans',sans-serif" }}
                >
                  {status === "loading" ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeOpacity="0.25"
                        />
                        <path
                          d="M22 12a10 10 0 00-10-10"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 8h10M9 4l4 4-4 4"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </main>
  );
}
