import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'

const headlineWords =
  'Personal 1-on-1 fitness and nutrition coaching built for real life, where workouts stay simple and you just have to start.'.split(
    ' '
  )

const pillars = [
  {
    num: '01',
    title: 'Beginner-friendly strength plans',
    desc: 'Clear, structured routines like easy back and chest splits with exact sets, reps, and form guidance — zero gym intimidation.',
  },
  {
    num: '02',
    title: 'Calories & meal prep without guessing',
    desc: 'Learn why hidden calories stall weight loss, build simple high-protein meals, and hit your goals without cutting out foods you enjoy.',
  },
  {
    num: '03',
    title: 'A routine for when you fall off',
    desc: 'Weekly 1-on-1 accountability and habit resets so one busy week or missed workout never turns into quitting.',
  },
]

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = 0.04 + (index / total) * 0.46
  const end = start + 0.12
  const color = useTransform(progress, [start, end], ['#c9ced8', '#0b0e14'])

  return (
    <motion.span style={{ color }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  )
}

function ScrollPillar({
  item,
  index,
  progress,
}: {
  item: (typeof pillars)[number]
  index: number
  progress: MotionValue<number>
}) {
  const start = 0.28 + index * 0.2
  const peak = start + 0.1
  const settle = start + 0.22
  const opacity = useTransform(progress, [start, peak], [0.22, 1])
  const y = useTransform(progress, [start, peak], [24, 0])
  const numColor = useTransform(progress, [start, peak], ['#d1d5db', '#1148c4'])
  // Active box number scales up noticeably as the scroll line reaches it, then settles smoothly
  const numScale = useTransform(
    progress,
    [start, peak, settle, settle + 0.12],
    [0.9, 1.32, 1.32, index === pillars.length - 1 ? 1.25 : 1]
  )
  const dotScale = useTransform(progress, [start, peak, settle], [0.6, 1.35, 1])
  const dotBg = useTransform(progress, [start, peak], ['#d1d5db', '#1148c4'])

  return (
    <motion.div
      style={{ opacity, y }}
      className="relative py-6 sm:py-7 grid grid-cols-12 gap-4 items-start"
    >
      <div className="col-span-3 sm:col-span-2 flex items-center gap-2.5 sm:gap-3 pt-0.5">
        <motion.span
          style={{ scale: dotScale, backgroundColor: dotBg }}
          className="relative z-10 w-2.5 h-2.5 rounded-full ring-4 ring-white shrink-0"
        />
        <motion.span
          style={{
            color: numColor,
            scale: numScale,
            transformOrigin: 'left center',
          }}
          className="inline-block font-display text-xl sm:text-[30px] font-medium leading-none"
        >
          {item.num}
        </motion.span>
      </div>
      <div className="col-span-9 sm:col-span-10">
        <h3 className="font-display text-base sm:text-[17px] font-semibold text-[#0b0e14] mb-1.5">
          {item.title}
        </h3>
        <p className="text-[13px] sm:text-[14px] leading-relaxed text-[#6b7280] max-w-[500px]">
          {item.desc}
        </p>
      </div>
    </motion.div>
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.92', 'end 0.45'],
  })

  // Smooth spring damping so fast wheel scrolls glide slowly & cinematically
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    restDelta: 0.001,
  })

  // Image starts smaller at the bottom and grows smoothly into normal size as you scroll
  const imageScale = useTransform(smoothProgress, [0, 0.68], [0.74, 1])
  const imageY = useTransform(smoothProgress, [0, 0.68], [44, 0])
  const imageOpacity = useTransform(smoothProgress, [0, 0.35], [0.65, 1])

  // Vertical connecting line linking 01 -> 02 -> 03 as you scroll
  const connectorScaleY = useTransform(smoothProgress, [0.3, 0.88], [0, 1])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="px-4 sm:px-6 md:px-10 py-10 md:py-16 max-w-[1400px] mx-auto"
    >
      <div className="bg-white rounded-[32px] md:rounded-[40px] p-5 sm:p-8 md:p-10 lg:p-12 shadow-[0_8px_40px_rgba(10,18,38,0.04)] border border-black/[0.04]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Studio Portrait — grows from bottom to normal size on scroll */}
          <div className="lg:col-span-5 flex items-end">
            <motion.div
              style={{
                scale: imageScale,
                y: imageY,
                opacity: imageOpacity,
                transformOrigin: 'bottom center',
              }}
              className="w-full relative rounded-[24px] overflow-hidden bg-[#072978] min-h-[340px] sm:min-h-[440px] lg:min-h-[560px]"
            >
              <img
                src="/images/about-treadmill.jpg"
                alt="Andre Eduardo sprinting in cobalt blue studio lighting"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#04143b]/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] font-medium tracking-wider uppercase text-white/80">
                <span>1-on-1 Online Coaching</span>
                <span>@first_reps_fit</span>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Copy (Grey -> Dark word-by-word) + Scroll-Linked 01/02/03 Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1 md:py-3">
            <h2 className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.12] tracking-[-0.03em] max-w-[680px]">
              {headlineWords.map((word, index) => (
                <ScrollWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={headlineWords.length}
                  progress={smoothProgress}
                />
              ))}
            </h2>

            <div className="relative mt-10 lg:mt-14 divide-y divide-black/[0.08] border-t border-black/[0.08]">
              {/* Vertical connecting track + scroll-drawn royal blue line between 01 -> 02 -> 03 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[4px] top-10 bottom-14 w-[2px] bg-black/[0.08] rounded-full overflow-hidden"
              >
                <motion.div
                  style={{ scaleY: connectorScaleY, transformOrigin: 'top center' }}
                  className="w-full h-full bg-gradient-to-b from-[#1148c4] via-[#1d5be0] to-[#3b82f6]"
                />
              </div>

              {pillars.map((item, idx) => (
                <ScrollPillar
                  key={item.num}
                  item={item}
                  index={idx}
                  progress={smoothProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
