import { useState } from 'react'
import { motion } from 'motion/react'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface PricingSectionProps {
  onSelectPlan: (plan: string) => void
}

const plans = [
  {
    id: 'basic',
    tier: 'STARTER',
    monthly: 39,
    yearly: 31,
    featured: false,
    cta: 'Choose Starter',
    perks: [
      'Beginner-friendly gym workout split',
      'Personal calorie & protein targets',
      'Simple high-protein meal prep guide',
      'Weekly progress check-in',
    ],
  },
  {
    id: 'pro',
    tier: '1-ON-1 COACHING',
    monthly: 69,
    yearly: 55,
    featured: true,
    cta: 'Start 1-on-1 Coaching',
    perks: [
      'Custom training & fat-loss plan',
      'Realistic calorie & macro coaching',
      'Weekly form check video reviews',
      'Direct 1-on-1 messaging with André',
    ],
  },
  {
    id: 'elite',
    tier: 'ELITE STRATEGY',
    monthly: 119,
    yearly: 95,
    featured: false,
    cta: 'Choose Elite',
    perks: [
      'Everything in 1-on-1 Coaching',
      'Bi-weekly 1-on-1 Strategy Calls',
      'Daily routine & habit accountability',
      'Dining-out & travel meal swaps',
    ],
  },
]

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly')

  return (
    <section
      id="membership"
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 max-w-[1400px] mx-auto"
    >
      {/* Header Row: Giant Title + Monthly/Yearly Pill Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
      >
        <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[68px] font-normal leading-[1.0] tracking-[-0.04em] text-[#0b0e14]">
          Pick A Plan, Start Today
        </h2>

        {/* Billing Toggle */}
        <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-black/[0.06] shadow-sm self-start md:self-auto">
          <button
            onClick={() => setBilling('monthly')}
            className={`px-6 py-2.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
              billing === 'monthly'
                ? 'bg-[#0b0e14] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#0b0e14]'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBilling('yearly')}
            className={`px-6 py-2.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              billing === 'yearly'
                ? 'bg-[#0b0e14] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#0b0e14]'
            }`}
          >
            <span>Yearly</span>
            <span
              className={`text-[11px] font-bold ${
                billing === 'yearly' ? 'text-[#60a5fa]' : 'text-[#1248c7]'
              }`}
            >
              -20%
            </span>
          </button>
        </div>
      </motion.div>

      {/* 3-Column Plan Grid — Cards Animate One by One */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-7 items-stretch">
        {plans.map((plan, idx) => {
          const price = billing === 'monthly' ? plan.monthly : plan.yearly
          const cardDelay = 0.1 + idx * 0.15

          if (plan.featured) {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: cardDelay, ease: EASE_OUT_EXPO }}
                className="relative flex flex-col"
              >
                {/* Floating Royal-Blue MOST POPULAR Pill nestled in the top-right notch */}
                <div className="absolute top-1 right-1 z-20 cobalt-badge-bg text-white text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase px-5 py-3 rounded-full shadow-[0_8px_24px_rgba(17,72,196,0.35)]">
                  MOST POPULAR
                </div>

                {/* Black Notched Card */}
                <div className="clip-notch-pro bg-[#06080d] text-white flex flex-col justify-between p-7 sm:p-10 min-h-[450px] sm:min-h-[520px] flex-1 shadow-[0_24px_55px_rgba(5,10,25,0.22)]">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-white/55 mb-7">
                      {plan.tier}
                    </span>
                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="font-display text-[52px] sm:text-[64px] lg:text-[72px] font-normal tracking-[-0.04em] leading-none">
                        ${price}
                      </span>
                      <span className="text-sm text-white/55">/mo</span>
                    </div>
                    <p className="text-[13px] text-white/50">
                      {billing === 'monthly'
                        ? 'Per month, cancel anytime'
                        : 'Billed annually, cancel anytime'}
                    </p>

                    <hr className="my-8 border-white/12" />

                    <ul className="space-y-4 text-[14px] sm:text-[15px] text-white/85">
                      {plan.perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() =>
                      onSelectPlan(`${plan.tier} (${billing === 'monthly' ? `$${price}/mo` : `$${price}/mo yearly`})`)
                    }
                    className="mt-10 w-full py-4 rounded-full bg-white/90 hover:bg-white text-[#06080d] font-semibold text-[14px] transition-all active:scale-[0.98] cursor-pointer"
                  >
                    {plan.cta}
                  </button>
                </div>
              </motion.div>
            )
          }

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: cardDelay, ease: EASE_OUT_EXPO }}
              className="bg-white rounded-[32px] border border-black/[0.05] shadow-[0_12px_35px_rgba(10,18,38,0.04)] flex flex-col justify-between p-7 sm:p-10 min-h-[450px] sm:min-h-[520px]"
            >
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#6b7280] mb-7">
                  {plan.tier}
                </span>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="font-display text-[52px] sm:text-[64px] lg:text-[72px] font-normal tracking-[-0.04em] leading-none text-[#0b0e14]">
                    ${price}
                  </span>
                  <span className="text-sm text-[#6b7280]">/mo</span>
                </div>
                <p className="text-[13px] text-[#9ca3af]">
                  {billing === 'monthly'
                    ? 'Per month, cancel anytime'
                    : 'Billed annually, cancel anytime'}
                </p>

                <hr className="my-8 border-black/[0.08]" />

                <ul className="space-y-4 text-[14px] sm:text-[15px] text-[#1f2937]">
                  {plan.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() =>
                  onSelectPlan(`${plan.tier} (${billing === 'monthly' ? `$${price}/mo` : `$${price}/mo yearly`})`)
                }
                className="mt-10 w-full py-4 rounded-full bg-[#f3f4f6] hover:bg-[#0b0e14] text-[#0b0e14] hover:text-white border border-black/15 font-semibold text-[14px] transition-all active:scale-[0.98] cursor-pointer"
              >
                {plan.cta}
              </button>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
