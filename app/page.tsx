import HeroSection from '@/components/HeroSection'
import SystemShowcase from '@/components/SystemShowcase'
import WorkflowSection from '@/components/WorkflowSection'
import { ImpactSection, ClosingSection, Footer } from '@/components/ImpactAndFooter'
import CapstoneTeam from '@/components/CapstoneTeam'

export default function Home() {
  return (
    <main>
      <HeroSection />
<SystemShowcase />
<WorkflowSection />
<ImpactSection />
<CapstoneTeam />
<ClosingSection />
<Footer />
    </main>
  )
}
