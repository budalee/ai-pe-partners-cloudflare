import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { InvestmentProblem } from '@/components/investment-problem'
import { StrategySection } from '@/components/strategy-section'
import { OperatingModel } from '@/components/operating-model'
import { CapitalMetrics } from '@/components/capital-metrics'
import { StructureDiagram } from '@/components/structure-diagram'
import { GovernanceArchitecture } from '@/components/governance-architecture'
import { RiskFramework } from '@/components/risk-framework'
import { VendorDiscipline } from '@/components/vendor-discipline'
import { InvestmentThesis } from '@/components/investment-thesis'
import { InvestorCta } from '@/components/investor-cta'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <InvestmentProblem />
        <StrategySection />
        <OperatingModel />
        <CapitalMetrics />
        <StructureDiagram />
        <GovernanceArchitecture />
        <RiskFramework />
        <VendorDiscipline />
        <InvestmentThesis />
        <InvestorCta />
      </main>
      <SiteFooter />
    </>
  )
}
