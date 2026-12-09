import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { NotchedSvgDefs } from './components/NotchedSvgDefs'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { CoachShowcase } from './components/CoachShowcase'
import { FacilitiesSection } from './components/FacilitiesSection'
import { TestimonialMarquee } from './components/TestimonialMarquee'
import { PricingSection } from './components/PricingSection'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { TrialModal } from './components/TrialModal'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('Free 7-Day Trial')

  const openModal = (plan = 'Free 7-Day Trial') => {
    setSelectedPlan(plan)
    setModalOpen(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f4f5f7] text-[#0b0e14]">
        <NotchedSvgDefs />
        <Hero onOpenTrial={openModal} />
        <main>
          <AboutSection />
          <CoachShowcase />
          <FacilitiesSection />
          <TestimonialMarquee />
          <PricingSection onSelectPlan={openModal} />
          <FaqSection onOpenTrial={openModal} />
        </main>
        <Footer onOpenTrial={openModal} />
        <TrialModal
          isOpen={modalOpen}
          selectedPlan={selectedPlan}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}
