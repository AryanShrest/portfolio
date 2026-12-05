import type { ReactNode } from "react"
import { Reveal } from "@/components/reveal"

export function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 py-12">
      <Reveal>
        <h2 className="section-label">{label}</h2>
      </Reveal>
      <div className="mt-6">
        <Reveal delay={70}>{children}</Reveal>
      </div>
    </section>
  )
}
