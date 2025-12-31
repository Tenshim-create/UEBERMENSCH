import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* Hero Section - Centered */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
        <div className="flex max-w-3xl flex-col items-center text-center">
          {/* Main Headline */}
          <h1
            className="mb-6 text-6xl font-bold tracking-[0.2em] md:text-8xl"
            style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.1), 0 0 40px rgba(255, 255, 255, 0.05)' }}
          >
            UEBERMENSCH
          </h1>

          {/* Subline */}
          <p className="mb-12 text-lg font-light text-white/70 md:text-xl">
            Unlock your source code. Optimize your existence.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row">
            {/* Primary Button - Explore the 64 Gates */}
            <Link
              href="/gates"
              className="group relative rounded border border-white/40 bg-zinc-950/50 px-8 py-4 text-base font-light transition-all hover:border-white/60 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <span className="relative">Explore the 64 Gates</span>
            </Link>

            {/* Secondary Button - Biohacking Protocol (Disabled) */}
            <button
              disabled
              className="cursor-not-allowed rounded border border-white/10 bg-transparent px-8 py-4 text-base font-light text-white/30 transition-all"
            >
              Biohacking Protocol (Coming Soon)
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="pb-8 text-center">
        <p className="text-xs font-light text-white/20">
          A Project
        </p>
      </footer>
    </div>
  );
}
