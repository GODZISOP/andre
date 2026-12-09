import { motion } from 'motion/react'
import { ArrowUpRight, Instagram, MapPin, Clock } from 'lucide-react'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

interface FooterProps {
  onOpenTrial: (plan?: string) => void
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Program', href: '#facilities' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Plans', href: '#membership' },
  { label: 'FAQ', href: '#faq' },
]

export function Footer({ onOpenTrial }: FooterProps) {
  return (
    <footer className="px-3 sm:px-6 md:px-10 pb-6 sm:pb-8 pt-6 max-w-[1400px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative overflow-hidden hero-cobalt-bg rounded-[28px] sm:rounded-[34px] md:rounded-[40px] px-6 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-8 text-white shadow-[0_24px_60px_rgba(6,20,64,0.28)]"
      >
        {/* Subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#3b82f6]/25 blur-[100px]"
        />

        {/* Top CTA Banner */}
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 pb-10 sm:pb-12 border-b border-white/15">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
          >
            <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/70 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa] animate-pulse" />
              FIRST REPS · ANDRE EDUARDO
            </span>
            <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[54px] font-light tracking-[-0.035em] mt-4 max-w-2xl leading-[1.04]">
              You don&apos;t have to be ready.{' '}
              <span className="italic font-normal text-white">Just start.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-3 w-full sm:w-auto"
          >
            <a
              href="https://calendly.com/irlbuild/one-on-one-strategy-call"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-[#0b0e14] hover:bg-white/90 font-semibold text-sm px-7 py-3.5 rounded-full transition-all active:scale-[0.98] shadow-lg"
            >
              <span>Book 1-on-1 Strategy Call</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              onClick={() => onOpenTrial('1-on-1 Coaching Inquiry')}
              className="w-full sm:w-auto inline-flex items-center justify-center bg-white/10 hover:bg-white/18 border border-white/20 text-white font-medium text-sm px-6 py-3.5 rounded-full transition-all cursor-pointer"
            >
              Get Custom Plan
            </button>
          </motion.div>
        </div>

        {/* Middle Responsive Multi-Column Info Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 py-10 border-b border-white/15">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="22" height="16" viewBox="0 0 28 20" fill="none" className="text-white">
                <path d="M1 3L11 17L14.5 11.5L9.5 3H1Z" fill="currentColor" />
                <path d="M13 3L16.8 9.5L20.5 3H13Z" fill="currentColor" opacity="0.85" />
                <path d="M22.5 3L17.5 11.5L20.5 16.5L27 3H22.5Z" fill="currentColor" opacity="0.55" />
              </svg>
              <span className="font-display font-semibold tracking-[0.14em] text-sm uppercase">
                FIRST REPS
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm mb-5">
              1-on-1 online fitness &amp; nutrition coaching by André Eduardo. Beginner-friendly workouts, simple meal prep, and real accountability.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://instagram.com/first_reps_fit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 rounded-full transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@first_reps_fit</span>
              </a>
              <a
                href="https://youtube.com/@firstrepsfit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 rounded-full transition-colors"
              >
                <span>YouTube</span>
              </a>
              <a
                href="https://tiktok.com/@firstrepsfit"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 px-3.5 py-2 rounded-full transition-colors"
              >
                <span>TikTok</span>
              </a>
            </div>
          </motion.div>

          {/* Navigation Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="lg:col-span-3"
          >
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">
              Explore
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 text-sm text-white/80">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Coaching & Availability Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT_EXPO }}
            className="lg:col-span-4 space-y-4 text-sm text-white/80"
          >
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50 mb-4">
              Coaching &amp; Calls
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-white">1-on-1 Online Worldwide</div>
                <div className="text-xs text-white/65">Train at your own gym or home with custom guidance</div>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#60a5fa] shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-white">Strategy Calls via Calendly</div>
                <div className="text-xs text-white/65">Pick a 1-on-1 slot directly to map your fitness goals</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright & Subtle Watermark */}
        <div className="relative z-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <span>© {new Date().getFullYear()} FIRST REPS by Andre Eduardo. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <a href="#membership" className="hover:text-white transition-colors">
              Plans
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
