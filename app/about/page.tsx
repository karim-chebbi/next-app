import Image from "next/image";
import Link from "next/link";

const TEAM = [
  {
    name: "Sofia Reyes",
    role: "CEO & Co-founder",
    img: "https://i.pravatar.cc/200?img=47",
  },
  {
    name: "Marcus Chen",
    role: "CTO & Co-founder",
    img: "https://i.pravatar.cc/200?img=11",
  },
  {
    name: "Layla Hassan",
    role: "Head of Design",
    img: "https://i.pravatar.cc/200?img=45",
  },
  {
    name: "Tom Eriksen",
    role: "Head of Engineering",
    img: "https://i.pravatar.cc/200?img=13",
  },
];

const STATS = [
  { value: "12K+", label: "Teams worldwide" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4 yrs", label: "In the making" },
  { value: "40+", label: "Countries" },
];

const VALUES = [
  {
    icon: (
      <path
        d="M12 3v1m0 16v1M4.22 4.22l.71.71m12.02 12.02.71.71M3 12h1m16 0h1M4.22 19.78l.71-.71M18.93 5.93l.71-.71M12 7a5 5 0 100 10A5 5 0 0012 7z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    ),
    title: "Clarity first",
    desc: "We strip away complexity so teams can focus on what actually matters.",
  },
  {
    icon: (
      <path
        d="M17 20H7a2 2 0 01-2-2V9l5-6h7a2 2 0 012 2v13a2 2 0 01-2 2zM10 3v6H5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    title: "Ship with intent",
    desc: "Every feature we build has a clear purpose — no bloat, no noise.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M12 8v4l3 3"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    title: "Long-term thinking",
    desc: "We build for decades, not quarters. Sustainable, compounding growth.",
  },
];

export default function About() {
  return (
    <main className="bg-slate-950 text-white min-h-screen overflow-hidden">
      {/* ── Hero ── */}
      <section className="relative flex flex-col items-center justify-center text-center pt-40 pb-28 px-4 sm:px-6">
        {/* Soft glow behind text */}
        <div className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

        <span
          className="mb-5 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs tracking-widest uppercase text-white/50"
          style={{ animation: "fadeUp 0.6s ease both" }}
        >
          Our story
        </span>

        <h1
          className="max-w-3xl text-5xl sm:text-6xl md:text-7xl font-bold leading-tight tracking-tight"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            animation: "fadeUp 0.6s 0.1s ease both",
          }}
        >
          We believe great tools{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg,#6ee7b7 0%,#3b82f6 60%,#a78bfa 100%)",
            }}
          >
            change everything.
          </span>
        </h1>

        <p
          className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/50"
          style={{
            fontFamily: "'DM Sans',sans-serif",
            animation: "fadeUp 0.6s 0.2s ease both",
          }}
        >
          Acme was founded in 2021 by a small team tired of duct-taping together
          a dozen tools just to ship one feature. We set out to build the single
          workspace modern teams actually deserve.
        </p>
      </section>

      {/* ── Stats bar ── */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/5">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center py-10 px-6 gap-1"
            >
              <span
                className="text-4xl font-bold tracking-tight bg-clip-text text-transparent"
                style={{
                  fontFamily: "'Playfair Display',serif",
                  backgroundImage: "linear-gradient(135deg,#c7d2fe,#818cf8)",
                }}
              >
                {s.value}
              </span>
              <span className="text-xs text-white/40 uppercase tracking-widest">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Background image strip ── */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=75"
          alt="Team collaborating"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/30 to-slate-950" />
      </section>

      {/* ── Values ── */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-24">
        <h2
          className="mb-12 text-center text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ fontFamily: "'Playfair Display',serif" }}
        >
          What we stand for
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="group rounded-2xl border border-white/6 bg-white/[0.03] p-8 transition-all duration-300 hover:bg-white/[0.06] hover:border-white/10"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600/15 text-indigo-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  {v.icon}
                </svg>
              </div>
              <h3
                className="mb-2 text-lg font-semibold text-white"
                style={{ fontFamily: "'DM Sans',sans-serif" }}
              >
                {v.title}
              </h3>
              <p
                className="text-sm text-white/45 leading-relaxed"
                style={{ fontFamily: "'DM Sans',sans-serif" }}
              >
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Team ── */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-28">
        <h2
          className="mb-12 text-center text-3xl sm:text-4xl font-bold tracking-tight"
          style={{ fontFamily: "'Playfair Display',serif" }}
        >
          Meet the team
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group flex flex-col items-center text-center gap-3"
            >
              <div className="relative h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-2xl border border-white/10 shadow-lg shadow-black/30 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              </div>
              <div>
                <p
                  className="font-semibold text-white text-sm"
                  style={{ fontFamily: "'DM Sans',sans-serif" }}
                >
                  {member.name}
                </p>
                <p
                  className="text-xs text-white/40 mt-0.5"
                  style={{ fontFamily: "'DM Sans',sans-serif" }}
                >
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA banner ── */}
      <section className="border-t border-white/5 bg-white/[0.02] py-20 px-4 text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          style={{ fontFamily: "'Playfair Display',serif" }}
        >
          Ready to join us?
        </h2>
        <p
          className="text-white/45 mb-8 max-w-md mx-auto text-sm leading-relaxed"
          style={{ fontFamily: "'DM Sans',sans-serif" }}
        >
          We're always looking for passionate people. Drop us a line or just get
          started today.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/get-started"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all hover:bg-slate-100 hover:-translate-y-0.5"
          >
            Get started
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all"
          >
            Contact us
          </Link>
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
