import { headers } from "next/headers"
import { GridPattern } from "@/components/ui/grid-pattern"
import { Particles } from "@/components/ui/particles"
import { HyperText } from "@/components/ui/hyper-text"
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text"
import { cn } from "@/lib/utils"

function parseSubdomain(host: string | null): string | null {
  if (!host) return null
  const bare = host.split(":")[0]
  const parts = bare.split(".")
  if (parts.length >= 3 && bare.endsWith("rishaan.cc")) {
    return parts.slice(0, parts.length - 2).join(".")
  }
  return null
}

export default async function NotFound() {
  const hdrs = await headers()
  const host = hdrs.get("host")
  const subdomain = parseSubdomain(host)

  const now = new Date()
  const timestamp = now.toISOString().replace("T", " ").slice(0, 19) + " UTC"

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-zinc-950">
      <GridPattern
        width={28}
        height={28}
        className={cn(
          "stroke-zinc-800/60 fill-transparent",
          "[mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,white_0%,transparent_100%)]"
        )}
      />

      <Particles
        className="absolute inset-0"
        quantity={60}
        color="#a1a1aa"
        size={0.5}
        staticity={40}
        ease={60}
      />

      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #6366f1 0%, transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-start gap-8 px-8 sm:px-12 max-w-lg w-full">
        <AnimatedShinyText
          className="font-mono text-xs tracking-widest uppercase text-zinc-500"
          shimmerWidth={120}
        >
          rishaan.cc / 404
        </AnimatedShinyText>

        <div className="flex flex-col gap-4">
          <HyperText
            as="h1"
            duration={600}
            className="text-7xl sm:text-8xl font-bold tracking-tight text-zinc-100 py-0 leading-none"
            characterSet={["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]}
          >
            404
          </HyperText>

          <div className="flex flex-col gap-1">
            <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-100 leading-tight tracking-tight">
              {subdomain ? (
                <>
                  <span className="text-indigo-400">{subdomain}</span> doesn&apos;t
                  <br />
                  exist yet.
                </>
              ) : (
                <>
                  hey, this one
                  <br />
                  doesn&apos;t exist yet.
                </>
              )}
            </h2>
          </div>

          <p className="text-zinc-400 text-base leading-relaxed max-w-sm">
            {subdomain
              ? `you found a subdomain i haven't shipped. might be coming soon, might just be an idea — hard to say.`
              : `you landed on a subdomain i haven't built out. either it's coming soon, or you made a typo — no judgment either way.`}
          </p>
        </div>

        {/* Terminal trace block */}
        <div className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-zinc-800">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
            <span className="ml-2 font-mono text-xs text-zinc-500">request trace</span>
          </div>
          <div className="px-4 py-3 font-mono text-xs space-y-1">
            <p>
              <span className="text-zinc-500">{timestamp}</span>
            </p>
            <p>
              <span className="text-indigo-400">GET</span>{" "}
              <span className="text-zinc-300">
                {subdomain ? `${subdomain}.rishaan.cc` : host ?? "unknown"}
              </span>
            </p>
            <p>
              <span className="text-zinc-500">→ resolving DNS</span>{" "}
              <span className="text-yellow-400">no record found</span>
            </p>
            <p>
              <span className="text-zinc-500">→ checking routes</span>{" "}
              <span className="text-red-400">no match</span>
            </p>
            <p>
              <span className="text-zinc-500">← </span>
              <span className="text-red-400 font-semibold">404</span>{" "}
              <span className="text-zinc-400">
                {subdomain
                  ? `"${subdomain}" hasn't been deployed`
                  : "subdomain not configured"}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <a
            href="https://rishaan.cc"
            className="group inline-flex items-center gap-2 rounded-full bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-900 transition-all duration-150 hover:bg-white hover:shadow-lg hover:shadow-indigo-500/10"
          >
            take me home
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            >
              <path
                d="M1 7h12M8 3l5 4-5 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <span className="text-zinc-600 text-sm">
            or just close the tab, that&apos;s fine too
          </span>
        </div>
      </div>
    </div>
  )
}
