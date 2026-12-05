import { Github, Linkedin } from "lucide-react"
import { profile } from "@/lib/content"
import { Section } from "@/components/section"

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <a
        href={`mailto:${profile.email}`}
        className="text-xl leading-snug font-semibold break-words text-accent underline decoration-border-strong decoration-from-font underline-offset-8 transition-colors hover:decoration-accent md:text-[1.375rem]"
      >
        {profile.email}
      </a>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-muted transition-colors hover:text-accent"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
        {profile.linkedin ? (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        ) : null}
        <span className="text-faint">
          {profile.neighbourhood}, {profile.place}
        </span>
      </div>
    </Section>
  )
}
