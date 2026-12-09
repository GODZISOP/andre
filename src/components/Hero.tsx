import { motion } from 'motion/react'
import { Navbar } from './Navbar'

interface HeroProps {
  onOpenTrial: (plan?: string) => void
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function Hero({ onOpenTrial }: HeroProps) {
  return (
    <section className="relative w-full min-h-[88vh] lg:min-h-[92vh] hero-cobalt-bg overflow-hidden flex flex-col justify-between text-white">
      {/* Subtle ambient light radial */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(36, 108, 255, 0.32) 0%, rgba(7, 30, 88, 0) 70%)',
        }}
      />

      <Navbar onOpenTrial={onOpenTrial} />

      {/* Main Hero Visual Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-4 md:px-10 pt-2 pb-10">
        {/* Giant Background Display Headline — Animates FIRST */}
        <div className="relative w-full max-w-[1440px] mx-auto flex flex-col items-center justify-center">
          <motion.h1
            aria-label="BUILD FASTER"
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.04, ease: EASE_OUT_EXPO }}
            className="font-display font-light tracking-[-0.04em] uppercase text-white/95 text-center leading-[0.86] select-none w-full text-[15.5vw] lg:text-[13.5vw] xl:text-[196px] whitespace-nowrap z-10 pointer-events-none translate-y-6 md:translate-y-10"
          >
            BUILD FASTER
          </motion.h1>

          {/* Center Athlete Transparent Cutout (Andre Eduardo) — Animates SECOND */}
          <div className="relative z-20 -mt-[10vw] sm:-mt-[13vw] lg:-mt-[175px] xl:-mt-[195px] w-full max-w-[1040px] mx-auto flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 38, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.78, delay: 0.32, ease: EASE_OUT_EXPO }}
              className="relative w-full flex items-center justify-center"
            >
              {/* Soft grounded studio floor shadow under dumbbell & shoes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[3%] left-1/2 -translate-x-1/2 w-[78%] h-10 rounded-full blur-2xl bg-[#020c29]/75"
              />
              <img
                src="/images/hero-andre-cutout.png"
                alt="Andre Eduardo performing a one-arm dumbbell renegade row"
                className="relative z-10 w-full max-w-[960px] h-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(3,14,48,0.45)]"
              />
            </motion.div>

            {/* Mid-height micro-spec strip — Staggers in ONE BY ONE */}
            <div className="hidden md:flex items-center justify-between w-full max-w-[1320px] absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 pointer-events-none z-30">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.66, ease: EASE_OUT_EXPO }}
                className="text-[11px] leading-[1.35] font-medium text-white/75 tracking-wide"
              >
                <div>1-on-1</div>
                <div className="text-white">Coaching</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.78, ease: EASE_OUT_EXPO }}
                className="text-[11px] leading-[1.35] font-medium text-white/75 tracking-wide -ml-40 lg:-ml-56"
              >
                <div>Workouts &amp;</div>
                <div className="text-white">Meal Prep</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9, ease: EASE_OUT_EXPO }}
                className="text-[11px] leading-[1.35] font-medium text-white/75 tracking-wide text-right"
              >
                <div>Free Strategy</div>
                <div className="text-white">Call</div>
              </motion.div>
            </div>

            {/* Compact Spec Strip for Mobile & Small Tablets */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.72, ease: EASE_OUT_EXPO }}
              className="flex md:hidden items-center justify-center gap-5 mt-4 text-[11px] text-white/80"
            >
              <span><strong className="text-white">1-on-1</strong> Coaching</span>
              <span className="text-white/30">•</span>
              <span>Workouts &amp; <strong className="text-white">Macros</strong></span>
              <span className="text-white/30">•</span>
              <span>Strategy <strong className="text-white">Call</strong></span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Editorial Tagline + Floating 6K+ Stats Card — Staggers in LAST */}
      <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-8 md:pb-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.92, ease: EASE_OUT_EXPO }}
          className="hidden md:block md:w-[270px] text-[12px] text-white/60"
        >
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            1-on-1 Online Coaching · @first_reps_fit
          </span>
        </motion.div>

        {/* Center Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.0, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <p className="font-display text-2xl sm:text-3xl md:text-[34px] font-light leading-[1.12] tracking-[-0.02em] text-white/85">
            You don&apos;t have to be ready.
            <br />
            <span className="text-white font-normal">You just have to </span>
            <span className="italic font-normal text-white">start.</span>
          </p>
        </motion.div>

        {/* Bottom-Right Frosted Stats Card */}
        <motion.button
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 1.12, ease: EASE_OUT_EXPO }}
          whileHover={{ y: -3 }}
          onClick={() => onOpenTrial('1-on-1 Strategy Call')}
          className="group flex items-stretch gap-3 p-2.5 pl-4 rounded-[22px] bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 transition-colors duration-300 text-left w-full max-w-[290px] cursor-pointer shadow-xl"
        >
          <div className="flex flex-col justify-between py-1 pr-2 flex-1">
            <div className="font-display text-3xl font-light tracking-[-0.03em] text-white leading-none">
              6K+
            </div>
            <div className="mt-4">
              <div className="flex items-center -space-x-2 mb-1.5">
                <span className="w-6 h-6 rounded-full border border-white/40 bg-[#1a4ec2] inline-flex items-center justify-center text-[9px] font-semibold">
                  AE
                </span>
                <span className="w-6 h-6 rounded-full border border-white/40 bg-[#0d338a] inline-flex items-center justify-center text-[9px] font-semibold">
                  JR
                </span>
                <span className="w-6 h-6 rounded-full border border-white/40 bg-[#2563eb] inline-flex items-center justify-center text-[9px] font-semibold">
                  MK
                </span>
              </div>
              <p className="text-[10px] leading-tight text-white/70">
                1-on-1 strategy calls &amp; logged reps
              </p>
            </div>
          </div>
          <div className="w-[96px] h-[108px] rounded-[15px] overflow-hidden bg-[#060910] shrink-0">
            <img
              src="/images/coach-andre-3.jpg"
              alt="Andre Eduardo"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </motion.button>
      </div>
    </section>
  )
}
