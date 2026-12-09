import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

interface NavbarProps {
  onOpenTrial: (plan?: string) => void
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Coaching', href: '#coaching' },
  { label: 'Program', href: '#facilities' },
  { label: 'Plans', href: '#membership' },
]

export function Navbar({ onOpenTrial }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-30 w-full px-6 md:px-12 pt-6 pb-4"
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <svg
            width="24"
            height="18"
            viewBox="0 0 28 20"
            fill="none"
            className="text-white transition-transform duration-300 group-hover:scale-105"
          >
            <path d="M1 3L11 17L14.5 11.5L9.5 3H1Z" fill="currentColor" />
            <path d="M13 3L16.8 9.5L20.5 3H13Z" fill="currentColor" opacity="0.85" />
            <path d="M22.5 3L17.5 11.5L20.5 16.5L27 3H22.5Z" fill="currentColor" opacity="0.55" />
          </svg>
          <span className="font-display font-semibold tracking-[0.14em] text-white text-sm md:text-[15px] uppercase">
            FIRST REPS
          </span>
          <span className="hidden sm:inline-block text-[11px] tracking-[0.08em] uppercase text-white/55 border-l border-white/20 pl-2.5">
            Andre Eduardo
          </span>
        </a>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium text-white/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenTrial('1-on-1 Strategy Call')}
            className="bg-white text-[#0b0e14] hover:bg-white/90 active:scale-[0.98] transition-all text-[13px] font-semibold px-5 py-2.5 rounded-full cursor-pointer shadow-sm"
          >
            Strategy Call
          </button>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Dropdown / Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-6 right-6 md:left-auto md:right-12 top-20 z-50 md:w-72 rounded-3xl bg-[#071a4a]/95 backdrop-blur-xl border border-white/15 p-6 shadow-2xl text-white"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base font-medium text-white/85 hover:text-white py-1.5 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2 text-xs text-white/60">
                <span>1-on-1 Online Coaching · Worldwide</span>
                <a
                  href="https://calendly.com/irlbuild/one-on-one-strategy-call"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/90 hover:underline"
                >
                  Book Calendly Strategy Call →
                </a>
                <a
                  href="https://instagram.com/first_reps_fit"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/75 hover:underline"
                >
                  @first_reps_fit
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
