import { ArrowUp } from "lucide-react"
import { profile } from "@/lib/content"

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="eyebrow">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="eyebrow opacity-70">Set in Newsreader &amp; IBM Plex Mono · Built with Next.js</p>
        <a href="#top" className="eyebrow group inline-flex items-center gap-2 transition-colors hover:text-primary">
          Back to top
          <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}
