import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Education } from "@/components/education"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { ScrollTop } from "@/components/scroll-top"
import { SidebarNav } from "@/components/sidebar-nav"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Toolkit } from "@/components/toolkit"
import { Work } from "@/components/work"

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-accent"
      >
        Skip to content
      </a>

      <SiteHeader />

      <div className="mx-auto flex min-h-screen w-full max-w-[34rem] bg-bg md:max-w-[72%]">
        <SidebarNav />

        <main id="main" className="min-w-0 flex-1 px-5 pt-20 pb-12 md:px-12 md:pt-12">
          <Hero />

          <div className="divide-y divide-border-subtle">
            <About />
            <Work />
            <Experience />
            <Education />
            <Toolkit />
            <Contact />
          </div>

          <SiteFooter />
        </main>
      </div>

      <ScrollTop />
    </>
  )
}
