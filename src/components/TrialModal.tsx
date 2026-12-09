import { useState, type FormEvent } from 'react'
import { X, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

interface TrialModalProps {
  isOpen: boolean
  selectedPlan: string
  onClose: () => void
}

export function TrialModal({ isOpen, selectedPlan, onClose }: TrialModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [goal, setGoal] = useState('Strength & Hypertrophy')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleResetAndClose = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={handleResetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-[30px] bg-white p-7 sm:p-8 shadow-2xl border border-black/5"
            onClick={(e) => e.stopPropagation()}
          >
        <button
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-[#0b0e14] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#1148c4]/10 text-[#1148c4] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#0b0e14] mb-2">
              You&apos;re on the list
            </h3>
            <p className="text-sm text-[#6b7280] leading-relaxed mb-6">
              Thanks, <span className="font-medium text-[#0b0e14]">{name || 'athlete'}</span>. Andre&apos;s team will reach out within 24 hours to lock in your{' '}
              <span className="font-medium text-[#1148c4]">{selectedPlan}</span> onboarding.
            </p>
            <button
              onClick={handleResetAndClose}
              className="w-full py-3.5 rounded-full bg-[#0b0e14] text-white text-sm font-semibold hover:bg-[#1148c4] transition-colors cursor-pointer"
            >
              Back to First Reps
            </button>
          </div>
        ) : (
          <>
            <span className="inline-block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1148c4] mb-2">
              {selectedPlan}
            </span>
            <h3 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-[#0b0e14] mb-1.5">
              Start 1-on-1 Coaching With André
            </h3>
            <p className="text-[13px] text-[#6b7280] mb-4">
              Drop your details below or{' '}
              <a
                href="https://calendly.com/irlbuild/one-on-one-strategy-call"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#1148c4] hover:underline"
              >
                book your Strategy Call directly on Calendly →
              </a>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-2xl border border-black/10 bg-[#f8f9fb] px-4 py-3 text-sm text-[#0b0e14] outline-none focus:border-[#1148c4] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full rounded-2xl border border-black/10 bg-[#f8f9fb] px-4 py-3 text-sm text-[#0b0e14] outline-none focus:border-[#1148c4] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Primary Training Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full rounded-2xl border border-black/10 bg-[#f8f9fb] px-4 py-3 text-sm text-[#0b0e14] outline-none focus:border-[#1148c4] transition-colors"
                >
                  <option>Strength &amp; Hypertrophy</option>
                  <option>Body Recomposition &amp; Lean Muscle</option>
                  <option>Conditioning &amp; Athletic Performance</option>
                  <option>1-on-1 Online Coaching</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-2 rounded-full cobalt-badge-bg text-white text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer shadow-lg"
              >
                Claim Your Spot
              </button>
            </form>
          </>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
