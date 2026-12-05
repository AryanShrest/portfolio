"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { nav, profile } from "@/lib/content"
import { useActiveSection } from "@/lib/use-active-section"
import { ThemeToggle } from "@/components/theme-toggle"

const sectionIds = nav.map((item) => item.id)

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-strong bg-bg md:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src={profile.portrait}
            alt={profile.name}
            width={40}
            height={40}
            className="rounded-lg border border-border-strong object-cover"
          />
          <span className="text-[15px] font-semibold text-heading">{profile.name}</span>
        </a>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-7 w-7 items-center justify-center text-muted transition-colors hover:text-accent"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <span className="flex w-5 flex-col gap-[4px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border-strong bg-bg px-4 py-3">
          <div className="flex flex-col gap-1">
            {nav.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-md border-l-2 px-3 py-2 text-xs transition-colors ${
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
        </div>
      ) : null}
    </header>
  )
}
