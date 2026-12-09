import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const coachSlides = [
  {
    name: 'André Eduardo',
    specialty: 'Beginner Strength & Form',
    image: '/images/coach-andre-1.jpg',
    bio: 'Simple push, pull, back & chest splits built for real progress.',
    line1Muted: 'Skilled ',
    line1Bold: 'Quality-',
    line2Bold: 'Focused ',
    line2Muted: 'Coaching',
  },
  {
    name: 'André Eduardo',
    specialty: 'Nutrition & Meal Prep',
    image: '/images/coach-andre-2.jpg',
    bio: 'Honest calorie awareness, protein targets & easy meal prep.',
    line1Muted: 'Simple ',
    line1Bold: 'Calorie-',
    line2Bold: 'Smart ',
    line2Muted: 'Nutrition',
  },
  {
    name: 'André Eduardo',
    specialty: '1-on-1 Strategy & Mindset',
    image: '/images/coach-andre-3.jpg',
    bio: 'No excuses — weekly check-ins & routine resets that stick.',
    line1Muted: 'Custom ',
    line1Bold: 'Habit-',
    line2Bold: 'Driven ',
    line2Muted: 'Results',
  },
]

const textSlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 110 : -110,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -110 : 110,
  }),
}

const cardSlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? 220 : -220,
    rotate: dir > 0 ? 13 : 1,
    scale: 0.94,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotate: 7,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir > 0 ? -220 : 220,
    rotate: dir > 0 ? 1 : 13,
    scale: 0.94,
  }),
}

export function CoachShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const handlePrev = () => {
    setDirection(-1)
    setActiveIndex((prev) => (prev === 0 ? coachSlides.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection(1)
    setActiveIndex((prev) => (prev === coachSlides.length - 1 ? 0 : prev + 1))
  }

  const goToSlide = (idx: number) => {
    if (idx === activeIndex) return
    setDirection(idx > activeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const current = coachSlides[activeIndex]

  return (
    <section
      id="coaching"
      className="relative px-4 sm:px-6 md:px-10 py-14 md:py-24 max-w-[1400px] mx-auto overflow-hidden"
    >
      {/* Top Row: Notched 100% Royal Blue Badge + #01 Results Card — Staggered */}
      <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-12 md:mb-6">
        {/* Left 100% Stat Badge */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE_OUT_EXPO }}
          className="cobalt-badge-bg clip-notch-stat w-[230px] sm:w-[250px] p-6 pt-5 pb-6 text-white shadow-[0_18px_40px_rgba(14,67,184,0.22)]"
        >
          <span className="block text-[10px] tracking-[0.16em] uppercase text-white/60 mb-7">
            COACHING
          </span>
          <div className="font-display text-5xl font-light tracking-[-0.04em] leading-none mb-3">
            100%
          </div>
          <p className="text-[12px] leading-snug text-white/80 max-w-[155px]">
            Personal 1-on-1 coaching, nutrition &amp; accountability
          </p>
        </motion.div>

        {/* Right #01 Results Card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_EXPO }}
          className="bg-white/85 backdrop-blur-sm border border-black/[0.05] rounded-[28px] p-6 sm:p-8 max-w-[520px] w-full flex items-start gap-6 sm:gap-8 shadow-[0_10px_35px_rgba(10,18,38,0.04)]"
        >
          <span className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#0b0e14] shrink-0">
            #01
          </span>
          <div>
            <h3 className="font-display text-lg sm:text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#0b0e14] mb-2.5">
              Results You Can Actually Measure
            </h3>
            <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#4b5563]">
              Train with André Eduardo — easy-to-follow beginner workouts, realistic calorie &amp; meal prep coaching, and 1-on-1 strategy calls.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Center Stage: Overlapping Giant Editorial Typography + Tilted Notched Portrait Card */}
      <div className="relative py-12 md:py-20 flex flex-col items-center justify-center">
        {/* Giant Background Display Text — Slides horizontally with the active coach card */}
        <div className="w-full overflow-hidden">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`text-${activeIndex}`}
              custom={direction}
              variants={textSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
              aria-hidden="true"
              className="w-full text-center select-none pointer-events-none leading-[0.94] tracking-[-0.045em] font-display font-normal"
            >
              <div className="text-[11.5vw] sm:text-[10vw] lg:text-[118px] xl:text-[134px] text-[#0b0e14]">
                <span className="text-[#0b0e14]/55">{current.line1Muted}</span>
                <span>{current.line1Bold}</span>
              </div>
              <div className="text-[11.5vw] sm:text-[10vw] lg:text-[118px] xl:text-[134px]">
                <span className="text-[#0b0e14]">{current.line2Bold}</span>
                <span className="text-[#0b0e14]/40">{current.line2Muted}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Tilted Notched Portrait Card — Slides out left & new card slides in from right */}
        <div className="relative z-20 -mt-[19vw] sm:-mt-[190px] lg:-mt-[245px] mb-8">
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`card-${activeIndex}`}
              custom={direction}
              variants={cardSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              whileHover={{ rotate: 2, scale: 1.02 }}
              transition={{ duration: 0.46, ease: EASE_OUT_EXPO }}
              className="w-[245px] sm:w-[325px] md:w-[360px] aspect-[3/4] drop-shadow-[0_28px_50px_rgba(7,15,35,0.28)]"
            >
              <div className="relative w-full h-full clip-notch-coach bg-[#0b101b] overflow-hidden">
                <img
                  src={current.image}
                  alt={`${current.name} — ${current.specialty}`}
                  className="w-full h-full object-cover object-top"
                />

                {/* Subtle bottom gradient for badge legibility */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

                {/* Bottom-left frosted name tag */}
                <div className="absolute left-4 bottom-12 bg-black/45 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2 text-white">
                  <div className="font-display text-xs sm:text-[13px] font-semibold leading-tight">
                    {current.name}
                  </div>
                  <div className="text-[10px] text-white/75 mt-0.5">{current.specialty}</div>
                </div>

                {/* Pagination dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                  {coachSlides.map((slide, idx) => (
                    <button
                      key={slide.specialty}
                      onClick={() => goToSlide(idx)}
                      aria-label={`View ${slide.specialty}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Prev / Next Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT_EXPO }}
          className="flex items-center justify-center gap-4 mt-2"
        >
          <button
            onClick={handlePrev}
            aria-label="Previous coaching focus"
            className="w-12 h-12 rounded-full bg-white border border-black/10 hover:border-black/25 text-[#0b0e14] flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-medium text-[#6b7280] flex-1 max-w-[220px] text-center">
            {current.bio}
          </span>
          <button
            onClick={handleNext}
            aria-label="Next coaching focus"
            className="w-12 h-12 rounded-full bg-[#0b0e14] hover:bg-[#1148c4] text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
