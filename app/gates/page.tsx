import Link from "next/link";
import { gates } from "@/content/human-design-gates";

export default function GatesPage() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-24">
        {/* Headline */}
        <h1 
          className="mb-16 text-center text-4xl font-light tracking-wide text-white md:text-5xl"
          style={{ textShadow: '0 0 15px rgba(255, 255, 255, 0.08)' }}
        >
          The Architecture of the Self
        </h1>

        {/* Gates Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {gates.map((gate) => {
            const paddedId = gate.id.toString().padStart(2, "0");
            return (
              <Link
                key={gate.id}
                href={`/gate/${gate.id}`}
                className="group relative flex h-32 flex-col rounded border border-white/10 bg-zinc-950/50 p-6 transition-all hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              >
                {/* ID - Top Left */}
                <div className="text-xs font-light tracking-wider text-white/40">
                  {paddedId}
                </div>
                
                {/* Name - Center (vertically centered) */}
                <div className="flex flex-1 items-center justify-center">
                  <div className="text-center text-base font-light text-white">
                    {gate.name}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

