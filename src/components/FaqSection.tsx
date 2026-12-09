import { useState } from 'react'
import { Plus, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface FaqSectionProps {
  onOpenTrial: (plan?: string) => void
}

const faqs = [
  {
    num: '01',
    question: 'How does 1-on-1 coaching with André work?',
    answer:
      'We start with a free 1-on-1 Strategy Call to map out your goals, schedule, and starting point. From there, André builds a beginner-friendly workout split and realistic calorie plan tailored to your life.',
  },
  {
    num: '02',
    question: 'Why am I not losing weight even though I cook at home?',
    answer:
      'Hidden cooking oils, sauces, and unmeasured portions add up fast. Inside coaching, you learn simple calorie awareness and protein-first meal prep so you actually see fat-loss results without starving.',
  },
  {
    num: '03',
    question: 'Do I need to be in shape or experienced to start?',
    answer:
      'Not at all — you don’t have to be ready, you just have to start. Routines are designed for beginners too, with simple exercises like T-Bar rows, chest presses, and clear form cues.',
  },
  {
    num: '04',
    question: 'What happens if I fall off my routine for a few days?',
    answer:
      'Life happens. Instead of starting over from zero, André helps you reset your routine immediately with practical adjustments so one busy week never turns into quitting.',
  },
  {
    num: '05',
    question: 'Do I have to give up snacks or foods I enjoy?',
    answer:
      'No. You’ll learn how to fit high-protein swaps and everyday foods into your calorie budget so your plan is actually sustainable long term.',
  },
  {
    num: '06',
    question: 'How do I book my 1-on-1 Strategy Call?',
    answer:
      'Click "Book Strategy Call" anywhere on the page to pick a time on André’s Calendly or drop your details for a quick onboarding message.',
  },
]

export function FaqSection({ onOpenTrial }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx))
  }

  return (
    <section
      id="faq"
      className="px-4 sm:px-6 md:px-10 py-16 md:py-24 max-w-[1400px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Sticky Editorial Header + Cobalt Help Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 lg:sticky lg:top-24"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white border border-black/[0.07] shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#1148c4] animate-pulse" />
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0b0e14]/75">
              COMMON QUESTIONS
            </span>
          </div>

          <h2 className="font-display text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[0.98] tracking-[-0.04em] text-[#0b0e14]">
            Everything you
            <span className="block text-[#0b0e14]/35">need to know.</span>
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#6b7280] max-w-[400px]">
            Clear answers about 1-on-1 coaching with André Eduardo, beginner-friendly workouts, calorie &amp; meal prep guidance, and strategy calls.
          </p>

          {/* Compact Cobalt Notched Support Card */}
          <div className="mt-8 cobalt-badge-bg clip-notch-stat p-6 sm:p-7 text-white max-w-[360px] shadow-[0_18px_40px_rgba(17,72,196,0.22)]">
            <span className="block text-[10px] tracking-[0.16em] uppercase text-white/65 mb-3">
              STILL HAVE A QUESTION?
            </span>
            <p className="font-display text-lg font-medium leading-snug mb-5">
              Book a free 1-on-1 Strategy Call directly with André Eduardo.
            </p>
            <a
              href="https://calendly.com/irlbuild/one-on-one-strategy-call"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#0b0e14] hover:bg-white/90 text-xs font-semibold px-4 py-2.5 rounded-full transition-all active:scale-[0.98]"
            >
              <span>Book Strategy Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive Accordion Cards */}
        <div className="lg:col-span-7 flex flex-col gap-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx

            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: 0.06 * idx,
                  ease: EASE_OUT_EXPO,
                }}
                className={`rounded-[24px] border transition-colors duration-300 ${
                  isOpen
                    ? 'bg-white border-[#1148c4]/25 shadow-[0_14px_38px_rgba(17,72,196,0.08)]'
                    : 'bg-white/85 hover:bg-white border-black/[0.06] shadow-[0_6px_24px_rgba(10,18,38,0.03)]'
                }`}
              >
                <button
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 sm:px-8 py-6 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                    <span
                      className={`font-display text-sm sm:text-base font-medium transition-colors shrink-0 ${
                        isOpen ? 'text-[#1148c4]' : 'text-black/30'
                      }`}
                    >
                      {item.num}
                    </span>
                    <h3 className="font-display text-base sm:text-[18px] font-semibold tracking-[-0.015em] text-[#0b0e14]">
                      {item.question}
                    </h3>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#1148c4] text-white rotate-45'
                        : 'bg-[#f3f4f6] text-[#0b0e14]'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-6 sm:pl-[68px] text-[14px] leading-relaxed text-[#4b5563]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
