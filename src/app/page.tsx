import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { BackToTop } from '@/components/site/back-to-top'
import { HeroSection } from '@/components/sections/hero-section'
import { AboutSection } from '@/components/sections/about-section'
import { ProcessSection } from '@/components/sections/process-section'
import { SkillsSection } from '@/components/sections/skills-section'
import { ShowcaseSection } from '@/components/sections/showcase-section'
import { PlaygroundSection } from '@/components/sections/playground-section'
import { ProjectsSection } from '@/components/sections/projects-section'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ExperienceSection } from '@/components/sections/experience-section'
import { ContactSection } from '@/components/sections/contact-section'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <div className="section-divider mx-auto max-w-7xl" aria-hidden />
        <AboutSection />
        <ProcessSection />
        <div className="section-divider mx-auto max-w-7xl" aria-hidden />
        <SkillsSection />
        <ShowcaseSection />
        <div className="section-divider mx-auto max-w-7xl" aria-hidden />
        <PlaygroundSection />
        <ProjectsSection />
        <div className="section-divider mx-auto max-w-7xl" aria-hidden />
        <TestimonialsSection />
        <ExperienceSection />
        <div className="section-divider mx-auto max-w-7xl" aria-hidden />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
