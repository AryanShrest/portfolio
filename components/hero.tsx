import { ArrowDown } from "lucide-react"
import { profile } from "@/lib/content"
import { Reveal } from "@/components/reveal"

export function Hero() {
  return (
    <header className="border-b border-border-subtle py-12">
      <Reveal>
        <p className="mono-meta">{profile.coordinates} · {profile.place.toUpperCase()}</p>
      </Reveal>

      <Reveal delay={60}>
        <h1 className="mt-5 text-[1.875rem] leading-[1.15] font-semibold tracking-tight text-heading sm:text-4xl md:text-[2.5rem]">
          {profile.name}
        </h1>
      </Reveal>

      <Reveal delay={120}>
        <p className="mt-4 text-base text-muted sm:text-lg">{profile.tagline}</p>
      </Reveal>

      <Reveal delay={180}>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-heading px-5 py-2.5 text-[15px] font-medium text-bg transition-opacity hover:opacity-85"
          >
            See my work
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </header>
  )
}
