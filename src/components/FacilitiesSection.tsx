import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1]

const facilities = [
  {
    title: 'Machine Floor',
    description: 'Treadmills, cable stations and plate-loaded machines built for serious strength progression.',
    image: '/images/facility-strength.jpg',
    tag: '01 · Strength',
  },
  {
    title: 'Conditioning Zone',
    description: 'A high-output studio with spin bikes, rowers and air bikes for metabolic conditioning.',
    image: '/images/facility-conditioning.jpg',
    tag: '02 · Conditioning',
  },
  {
    title: 'Recovery Lab',
    description: 'Cold plunge, infrared sauna and dedicated mobility turf so you bounce back faster.',
    image: '/images/facility-recovery.jpg',
    tag: '03 · Recovery',
  },
]

export function FacilitiesSection() {
  const sliderRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: 'prev' | 'next') => {
    if (!sliderRef.current) return
    const amount = dir === 'next' ? 420 : -420
    sliderRef.current.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section
      id="facilities"
      className="px-4 sm:px-6 md:px-10 py-14 md:py-24 max-w-[1400px] mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        {/* Left Column: Heading + Description + Arrows */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="lg:col-span-4 flex flex-col justify-between lg:pr-6"
        >
          <div>
            <h2 className="font-display text-[38px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.03] tracking-[-0.035em] text-[#0b0e14]">
              Take A Tour Of
              <br />
              Our Facilities
            </h2>
            <p className="mt-5 text-[14px] leading-relaxed text-[#6b7280] max-w-[330px]">
              Open 24/7 with a free-weight floor, a turf sled track and a full recovery lab — everything you need to train without limits.
            </p>
          </div>

          <div className="flex items-center gap-3 mt-8 lg:mt-12">
            <button
              onClick={() => scrollByCard('prev')}
              aria-label="Scroll facilities left"
              className="w-12 h-12 rounded-full bg-white border border-black/10 hover:border-black/25 text-[#0b0e14] flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollByCard('next')}
              aria-label="Scroll facilities right"
              className="w-12 h-12 rounded-full bg-[#0b0e14] hover:bg-[#1148c4] text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Right Column: Horizontal Notched-Corner Facility Cards — Staggered One by One */}
        <div className="lg:col-span-8">
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-2 px-2"
          >
            {facilities.map((facility, idx) => (
              <motion.article
                key={facility.title}
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.12 + idx * 0.15,
                  ease: EASE_OUT_EXPO,
                }}
                className="snap-start shrink-0 w-[80vw] sm:w-[370px] md:w-[400px] group"
              >
                <div className="relative aspect-[3/4] clip-notch-tr bg-[#070b14] overflow-hidden shadow-[0_18px_40px_rgba(6,15,40,0.12)]">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Ambient bottom gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#040a1d]/90 via-[#040a1d]/35 to-transparent" />

                  {/* Frosted Bottom Caption Card */}
                  <div className="absolute inset-x-4 bottom-4 rounded-[18px] bg-white/12 backdrop-blur-md border border-white/15 px-5 py-4 text-white">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em]">
                        {facility.title}
                      </h3>
                      <span className="text-[10px] uppercase tracking-wider text-white/65">
                        {facility.tag}
                      </span>
                    </div>
                    <p className="text-[12px] leading-relaxed text-white/80">
                      {facility.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
