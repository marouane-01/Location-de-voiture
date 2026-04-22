import { CtaBanner } from '../components/CtaBanner'
import { FleetSection } from '../components/FleetSection'
import { Hero } from '../components/Hero'
import { ProcessSection } from '../components/ProcessSection'
import { Testimonials } from '../components/Testimonials'
import { ValueProps } from '../components/ValueProps'

export function HomePage() {
  return (
    <main>
      <Hero />
      <FleetSection />
      <ValueProps />
      <ProcessSection />
      <Testimonials />
      <CtaBanner />
    </main>
  )
}
