"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted && theme === "dark"

  return (
    <button
      type="button"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`relative h-7 w-[58px] shrink-0 rounded-full border border-border-strong bg-surface transition-colors hover:border-accent ${className}`}
    >
      <span
        className="absolute top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-accent-soft text-accent transition-[left] duration-300 ease-out"
        style={{ left: isDark ? "30px" : "2px" }}
      >
        {mounted ? isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" /> : null}
      </span>
    </button>
  )
}
