import { experience } from "@/lib/content"
import { Section } from "@/components/section"

export function Experience() {
  return (
    <Section id="experience" label="Experience">
      <div className="divide-y divide-border-subtle">
        {experience.map((entry) => (
          <div key={entry.company} className="py-5 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg leading-snug font-semibold text-heading md:text-xl">
                <a
                  href={entry.url}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {entry.company}
                </a>
              </h3>
              <p className="spec-label">{entry.period}</p>
            </div>
            <p className="mt-1.5 text-[15px] text-muted">{entry.role}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
