import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { HeroSection } from '../components/landing/HeroSection'
import { FoodDiscoveryPreview } from '../components/landing/FoodDiscoveryPreview'
import { AiAssistantSection } from '../components/landing/AiAssistantSection'
import { GroupPlannerSection } from '../components/landing/GroupPlannerSection'
import { VendorIntelligenceSection } from '../components/landing/VendorIntelligenceSection'
import { MultiSectorSection } from '../components/landing/MultiSectorSection'
import { HowItWorksSection } from '../components/landing/HowItWorksSection'

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FoodDiscoveryPreview />
        <AiAssistantSection />
        <GroupPlannerSection />
        <VendorIntelligenceSection />
        <MultiSectorSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  )
}
