import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden">
      {/* ── Background Image ── */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Misty mountain landscape"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-900/50 to-slate-950/90" />
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,23,0.6)_100%)]" />
      </div>

      {/* ── Decorative grain texture ── */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* ── Hero Content ── */}
      <section className="flex flex-1 flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Eyebrow badge */}
        <div
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
          style={{ animation: "fadeUp 0.6s ease both" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/60 animate-pulse" />
          <span className="text-xs font-medium tracking-widest text-white/60 uppercase">
            Now in public beta
          </span>
        </div>

        {/* Headline */}
        <h1
          className="max-w-4xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-white"
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            animation: "fadeUp 0.7s 0.1s ease both",
          }}
        >
          Build things
          <br />
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #6ee7b7 0%, #3b82f6 50%, #a78bfa 100%)",
            }}
          >
            worth remembering.
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="mt-6 max-w-xl text-base sm:text-lg text-white/55 leading-relaxed"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            animation: "fadeUp 0.7s 0.2s ease both",
          }}
        >
          Acme gives teams the tools to ship faster, collaborate deeper, and
          create products that leave a lasting mark on the world.
        </p>

        {/* CTA group */}
        <div
          className="mt-10 flex flex-col sm:flex-row items-center gap-3"
          style={{ animation: "fadeUp 0.7s 0.3s ease both" }}
        >
          <Link
            href="/get-started"
            className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-black/20 transition-all duration-200 hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/30 active:translate-y-0"
          >
            Get started — it's free
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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
          </Link>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white/80 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/25"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <circle
                cx="8"
                cy="8"
                r="6.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6 6.5C6.2 5.5 7 5 8 5c1.1 0 2 .7 2 1.7 0 1.3-1.5 1.5-1.5 2.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="8" cy="11.5" r="0.75" fill="currentColor" />
            </svg>
            Learn more
          </Link>
        </div>

        {/* Social proof */}
        <div
          className="mt-14 flex flex-col items-center gap-3"
          style={{ animation: "fadeUp 0.7s 0.4s ease both" }}
        >
          {/* Avatars */}
          <div className="flex -space-x-2">
            {[
              "https://i.pravatar.cc/40?img=1",
              "https://i.pravatar.cc/40?img=5",
              "https://i.pravatar.cc/40?img=12",
              "https://i.pravatar.cc/40?img=20",
              "https://i.pravatar.cc/40?img=33",
            ].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                aria-hidden="true"
                className="h-8 w-8 rounded-full border-2 border-slate-900 object-cover"
              />
            ))}
          </div>
          <p className="text-xs text-white/40 tracking-wide">
            Trusted by{" "}
            <span className="text-white/70 font-medium">12,000+</span> teams
            worldwide
          </p>
        </div>
      </section>

      {/* ── Bottom scroll hint ── */}
      <div
        className="flex justify-center pb-8"
        style={{ animation: "fadeUp 0.7s 0.6s ease both" }}
      >
        <div className="flex flex-col items-center gap-2 text-white/30">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <svg
            viewBox="0 0 16 24"
            fill="none"
            className="h-5 w-5 animate-bounce"
            aria-hidden="true"
          >
            <rect
              x="1"
              y="1"
              width="14"
              height="22"
              rx="7"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="8" cy="7" r="2" fill="currentColor">
              <animate
                attributeName="cy"
                values="7;14;7"
                dur="1.8s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="1;0;1"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600&display=swap');
 
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
