import { profile } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle py-10 text-sm text-muted">
      &copy; {new Date().getFullYear()} {profile.name}
    </footer>
  )
}
