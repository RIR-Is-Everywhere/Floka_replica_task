import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { gsap } from 'gsap'

const MotionDiv = motion.div
const profileImage =
  'https://floka.casethemes.net/wp-content/uploads/2025/06/home-1-img-slide-300x300.jpg'

function HeroContent() {
  const cardRef = useRef(null)
  const textRef = useRef(null)

  useLayoutEffect(() => {
    const items = [cardRef.current, textRef.current].filter(Boolean)
    if (items.length === 0) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, x: 52, y: 0 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.2,
        },
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative mx-auto max-w-[1920px] px-4 pb-4 pt-18 sm:px-5 sm:pt-20 lg:px-6 lg:pt-22">
      <div className="relative min-h-[calc(100vh-7.5rem)] overflow-hidden rounded-[2rem] border border-[#c5dce3] bg-[#0c1117] sm:rounded-[2.3rem] lg:min-h-[860px]">
        <div className="absolute inset-0 overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/Hero%20Video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,16,0.22),rgba(7,10,15,0.58)_100%)]" />
        </div>

        <div className="relative flex min-h-[calc(100vh-7.5rem)] flex-col justify-between px-6 py-6 sm:px-8 sm:py-8 lg:min-h-[860px] lg:px-12 lg:py-12">
          <div className="flex-1" />

          <div className="relative z-10 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[700px] pb-2 lg:pb-4">
              <p className="text-[clamp(5rem,24vw,18rem)] font-medium leading-[0.84] tracking-[-0.09em] text-white">
                Floka
              </p>
              <p className="ml-[1.38em] mt-[-0.06em] text-[clamp(2.7rem,6.5vw,5.2rem)] font-medium leading-[0.9] tracking-[-0.08em] text-white/28">
                Studio
              </p>
            </div>

            <div className="w-full max-w-[560px] lg:max-w-[470px] xl:max-w-[520px]">
              <MotionDiv
                ref={cardRef}
                initial={{ opacity: 0, x: 52, y: 0 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="rounded-[1.85rem] bg-[rgba(248,244,240,0.98)] p-3.5 text-[#111111] shadow-[0_24px_60px_rgba(31,64,80,0.14)]">
                  <div className="flex items-center gap-4 rounded-[1.4rem]">
                    <div className="h-[112px] w-[172px] shrink-0 overflow-hidden rounded-[1.1rem] bg-black sm:h-[118px] sm:w-[178px] lg:h-[118px] lg:w-[162px] xl:h-[126px] xl:w-[184px]">
                      <img
                        src={profileImage}
                        alt="Almond D. Nelsi"
                        className="h-full w-full object-cover"
                        loading="eager"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[0.82rem] uppercase tracking-[0.02em] text-[#c1b6aa] sm:text-[0.9rem]">
                        HEAD OF IDEA
                      </p>
                      <h1 className="title-hover mt-1 font-sans text-[1.9rem] font-semibold leading-[0.94] tracking-[-0.055em] text-black sm:text-[2.02rem] xl:text-[2.16rem]">
                        Almond D. Nelsi
                      </h1>

                      <a
                        href="#contact"
                        className="mt-4 inline-flex items-center gap-4 text-[0.96rem] font-semibold uppercase tracking-[0.01em] text-black"
                      >
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                          <Plus size={18} strokeWidth={2.2} />
                        </span>
                        LET&apos;S TALK
                      </a>
                    </div>
                  </div>
                </div>
              </MotionDiv>

              <MotionDiv
                ref={textRef}
                initial={{ opacity: 0, x: 52, y: 0 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 max-w-[520px]"
              >
                <p className="text-[clamp(1.9rem,1.5vw,1.15rem)] font-semibold leading-[1.08] tracking-[-0.055em] text-white">
                  No cookie-cutter websites. No fluff.
                </p>
                <p className="mt-1.5 max-w-[520px] text-[clamp(1.1rem,1.35vw,1.30rem)] font-medium leading-[1.42] tracking-[-0.02em] text-white/52">
                  Just real tools and smart strategies to grow your business and elevate your brand.
                </p>
              </MotionDiv>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default HeroContent
