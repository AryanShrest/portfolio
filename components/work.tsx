import Image from "next/image"
import { ArrowUpRight, Download, Github, ImageIcon } from "lucide-react"
import { profile, work } from "@/lib/content"
import { Section } from "@/components/section"

export function Work() {
  return (
    <Section id="work" label="Selected Work">
      <div className="divide-y divide-border-subtle">
        {work.map((project) => (
          <article key={project.n} className="flex flex-col gap-6 py-9 first:pt-0 last:pb-0 md:flex-row md:gap-9">
            <div className="min-w-0 flex-1">
              <h3 className="text-xl leading-snug font-semibold text-heading md:text-[1.4rem]">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mono-meta mt-2">{project.kind}</p>

              <p className="mt-4 leading-relaxed text-body">{project.summary}</p>

              <dl className="mt-6 space-y-2">
                <div className="flex gap-6">
                  <dt className="spec-label w-24 shrink-0">Stack</dt>
                  <dd className="spec-value">{project.stack.join(" · ")}</dd>
                </div>
                <div className="flex gap-6">
                  <dt className="spec-label w-24 shrink-0">Area</dt>
                  <dd className="spec-value">{project.kind}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center gap-6">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="spec-label flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                ) : null}
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="spec-label flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    Site
                  </a>
                ) : null}
                {!project.repo && !project.demo ? (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="spec-label flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repositories
                  </a>
                ) : null}
                {project.download ? (
                  <a
                    href={project.download}
                    rel="noreferrer"
                    download="gharbato.apk"
                    className="spec-label flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Android APK
                  </a>
                ) : null}
              </div>

              {project.builtWith ? (
                <p className="mt-5 text-[15px] text-muted">
                  Built with{" "}
                  {project.builtWith.map((person, i) => (
                    <span key={person.url}>
                      {i > 0 ? " and " : null}
                      <a
                        href={person.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-accent underline decoration-border-strong underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {person.name}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>

            <div className="shrink-0 md:w-[18rem]">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  width={640}
                  height={320}
                  sizes="(max-width: 768px) 100vw, 288px"
                  className="aspect-[2/1] w-full rounded-lg border border-border-strong bg-surface object-cover"
                />
              ) : (
                <div className="flex aspect-[2/1] w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border-strong bg-surface text-faint">
                  <ImageIcon className="h-4 w-4" />
                  <span className="spec-label">Screenshot</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
