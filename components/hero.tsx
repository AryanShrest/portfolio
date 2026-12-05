import Image from "next/image"
import { ArrowDown } from "lucide-react"
import { profile, work } from "@/lib/content"
import { apkFor } from "@/lib/apk"
import { Reveal } from "@/components/reveal"

export function Hero() {
  const gharbato = work.find((project) => project.title === "GharBato")
  const gharbatoApk = gharbato ? apkFor(gharbato) : undefined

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

          {gharbato ? (
            <a
              href={gharbatoApk ?? gharbato.repo}
              target={gharbatoApk ? undefined : "_blank"}
              rel="noreferrer"
              download={gharbatoApk ? "gharbato.apk" : undefined}
              className="inline-flex items-center gap-2.5 rounded-full border border-border-strong px-5 py-2.5 text-[15px] font-medium text-heading transition-colors hover:border-accent"
            >
              <Image
                src="/work/gharbato-mark.png"
                alt=""
                width={64}
                height={70}
                className="h-4 w-auto"
              />
              Get GharBato
            </a>
          ) : null}
        </div>
      </Reveal>
    </header>
  )
}
