"use client"

import Image from "next/image"
import { Github, Linkedin, Mail } from "lucide-react"
import { nav, profile } from "@/lib/content"
import { useActiveSection } from "@/lib/use-active-section"
import { ThemeToggle } from "@/components/theme-toggle"

const sectionIds = nav.map((item) => item.id)

export function SidebarNav() {
  const active = useActiveSection(sectionIds)

  return (
    <nav className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col gap-6 self-start overflow-y-auto border-r border-border-strong bg-bg px-6 py-8 md:flex">
      <div className="flex flex-col gap-4">
        <a href="#top" className="group flex flex-col gap-4">
          <Image
            src={profile.portrait}
            alt={profile.name}
            width={100}
            height={100}
            priority
            className="w-full rounded-xl border-2 border-border-strong object-cover transition-colors duration-300 group-hover:border-accent"
          />
          <div>
            <p className="text-base leading-tight font-semibold text-heading">{profile.name}</p>
            <p className="mt-1.5 text-sm leading-snug text-muted">{profile.role}</p>
          </div>
        </a>

        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-1.5 text-xs text-faint transition-colors hover:text-accent"
        >
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{profile.email}</span>
        </a>
      </div>

      <div className="flex flex-col gap-2.5 border-t border-border-strong pt-5">
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-accent"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
        {profile.linkedin ? (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-accent"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        ) : null}
      </div>

      <div className="flex flex-col gap-1 border-t border-border-strong pt-5">
        {nav.map((item) => {
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`rounded-md border-l-2 px-3 py-2.5 text-sm transition-colors ${
                isActive
                  ? "border-accent bg-accent-soft/40 text-accent"
                  : "border-transparent text-muted hover:border-border-strong hover:text-heading"
              }`}
            >
              {item.label}
            </a>
          )
        })}
      </div>

      <div className="mt-auto border-t border-border-strong pt-5">
        <ThemeToggle />
      </div>
    </nav>
  )
}
