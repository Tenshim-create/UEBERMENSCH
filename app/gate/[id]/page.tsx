import type { Metadata } from "next";
import { gates } from "@/content/human-design-gates";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const gateId = parseInt(id, 10);
  const gate = gates.find((g) => g.id === gateId);

  if (!gate) {
    return {
      title: "Gate Not Found",
    };
  }

  return {
    title: `Gate ${gate.id}: ${gate.name}`,
    description: gate.headline,
  };
}

export default async function GatePage({ params }: PageProps) {
  const { id } = await params;
  const gateId = parseInt(id, 10);
  const gate = gates.find((g) => g.id === gateId);

  if (!gate) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-zinc-400">
        <div className="text-center">
          <div className="text-6xl font-light mb-4">404</div>
          <div className="text-xl">Not Found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 py-16 md:px-12 md:py-24">
        {/* Header with ID and Name */}
        <div className="mb-16 text-center">
          <div 
            className="mb-6 text-6xl font-light tracking-tight text-white md:text-7xl"
            style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.1), 0 0 40px rgba(255, 255, 255, 0.05)' }}
          >
            {gate.id}
          </div>
          <h1 
            className="mb-4 text-4xl font-light tracking-wide text-white md:text-5xl"
            style={{ textShadow: '0 0 15px rgba(255, 255, 255, 0.08)' }}
          >
            {gate.name}
          </h1>
          <p 
            className="text-lg font-light text-white/80 md:text-xl"
            style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.05)' }}
          >
            {gate.headline}
          </p>
        </div>

        {/* Description */}
        <div className="mb-12 rounded border border-zinc-800 bg-zinc-950/50 p-8">
          <p className="leading-relaxed text-zinc-300 md:text-lg">
            {gate.description}
          </p>
        </div>

        {/* Affirmation as Quote */}
        <div className="mb-12 border-l border-zinc-700 pl-8">
          <p className="italic leading-relaxed text-zinc-200 md:text-xl">
            "{gate.affirmation}"
          </p>
        </div>

        {/* Shadow and Gift Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Shadow Card */}
          <div className="group relative rounded border border-zinc-800 bg-zinc-950/50 p-8 transition-all hover:border-zinc-700">
            <div className="relative">
              <h2 className="mb-4 text-xl font-medium tracking-wide text-white">
                Shadow
              </h2>
              <p className="leading-relaxed text-zinc-400">{gate.shadow}</p>
            </div>
          </div>

          {/* Gift Card */}
          <div className="group relative rounded border border-zinc-800 bg-zinc-950/50 p-8 transition-all hover:border-zinc-600 hover:shadow-[0_0_20px_rgba(255,255,255,0.03)]">
            <div className="relative">
              <h2 className="mb-4 text-xl font-medium tracking-wide text-white">
                Gift
              </h2>
              <p className="leading-relaxed text-zinc-300">{gate.gift}</p>
            </div>
          </div>
        </div>

        {/* Center Information */}
        <div className="mt-12 text-center">
          <p className="text-sm font-light uppercase tracking-wider text-zinc-500">
            Center
          </p>
          <p className="mt-2 text-lg text-zinc-300">{gate.center}</p>
        </div>
      </div>
    </div>
  );
}

