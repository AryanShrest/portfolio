import { toolkit } from "@/lib/content"
import { Section } from "@/components/section"

export function Toolkit() {
  return (
    <Section id="toolkit" label="Toolkit">
      <dl className="space-y-3">
        {toolkit.map((group) => (
          <div key={group.group} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
            <dt className="spec-label w-28 shrink-0 sm:pt-[2px]">{group.group}</dt>
            <dd className="spec-value leading-relaxed">{group.items.join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
