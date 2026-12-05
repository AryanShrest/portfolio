import { about, intro } from "@/lib/content"
import { Section } from "@/components/section"

export function About() {
  return (
    <Section id="about" label="About">
      <p className="text-[17px] leading-relaxed text-body">{intro}</p>
      <div className="mt-6 space-y-5 leading-relaxed text-body">
        {about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
