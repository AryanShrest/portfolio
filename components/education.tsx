import { education } from "@/lib/content"
import { Section } from "@/components/section"

export function Education() {
  return (
    <Section id="education" label="Education">
      <div className="divide-y divide-border-subtle">
        {education.map((entry) => (
          <div key={entry.qualification} className="py-5 first:pt-0 last:pb-0">
            <h3 className="text-lg leading-snug font-semibold text-heading md:text-xl">
              {entry.qualification}
            </h3>
            <p className="mt-1.5 text-[15px] text-muted">{entry.institution}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
