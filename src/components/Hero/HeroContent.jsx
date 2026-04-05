import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

const MotionDiv = motion.div
const profileImage =
  'https://floka.casethemes.net/wp-content/uploads/2025/06/home-1-img-slide-300x300.jpg'

function HeroContent() {
  return (
    <div className="relative mx-auto max-w-[1920px] px-3 pb-3 pt-17 sm:px-5 sm:pb-4 sm:pt-20 lg:px-6 lg:pt-22">
      <div className="relative min-h-[calc(100svh-6.75rem)] overflow-hidden rounded-[1.35rem] border border-[#cfdde2] bg-[#0f1419] sm:rounded-[2rem] lg:min-h-[720px] xl:min-h-[860px] lg:rounded-[2.3rem]">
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,12,16,0.14),rgba(7,10,15,0.46)_100%)]" />
        </div>

        <div className="relative flex min-h-[calc(100svh-6.75rem)] flex-col justify-end px-4 py-5 sm:px-7 sm:py-7 lg:min-h-[720px] lg:justify-between lg:px-10 lg:py-10 xl:min-h-[860px] xl:px-12 xl:py-12">
          <div className="flex-1" />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-[700px] pb-1 sm:pb-2 lg:max-w-[42rem] lg:pb-4">
              <p className="text-[clamp(3.5rem,20vw,18rem)] font-medium leading-[0.84] tracking-[-0.09em] text-white">
                Floka
              </p>
              <p className="ml-[0.95em] mt-[-0.06em] text-[clamp(1.9rem,7vw,5.2rem)] font-medium leading-[0.9] tracking-[-0.08em] text-white/28 sm:ml-[1.08em] lg:ml-[1.2em]">
                Studio
              </p>
            </div>

            <div className="w-full max-w-[34rem] lg:max-w-[27rem] xl:max-w-[32.5rem]">
              <MotionDiv
                initial={{ opacity: 0, y: 52 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <div className="rounded-[1.4rem] bg-[rgba(250,247,243,0.98)] p-3 text-[#111111] shadow-[0_18px_40px_rgba(31,64,80,0.12)] sm:rounded-[1.85rem] sm:p-3.5">
                  <div className="flex flex-col gap-3 rounded-[1.2rem] sm:gap-4 md:flex-row md:items-center sm:rounded-[1.4rem]">
                    <div className="h-[180px] w-full shrink-0 overflow-hidden rounded-[1.1rem] bg-black sm:h-[220px] md:h-[118px] md:w-[178px] lg:h-[108px] lg:w-[148px] xl:h-[126px] xl:w-[184px]">
                      <img
                        src={profileImage}
                        alt="Almond D. Nelsi"
                        className="h-full w-full object-cover"
                        loading="eager"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[0.78rem] uppercase tracking-[0.08em] text-[#c1b6aa] sm:text-[0.9rem]">
                        HEAD OF IDEA
                      </p>
                      <h1 className="title-hover mt-1 text-balance font-sans text-[1.55rem] font-semibold leading-[0.94] tracking-[-0.055em] text-black sm:text-[1.85rem] xl:text-[2.16rem]">
                        Almond D. Nelsi
                      </h1>

                      <a
                        href="#contact"
                        className="mt-4 inline-flex items-center gap-3 text-[0.88rem] font-semibold uppercase tracking-[0.08em] text-black sm:gap-4 sm:text-[0.96rem]"
                      >
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white sm:h-11 sm:w-11">
                          <Plus size={18} strokeWidth={2.2} />
                        </span>
                        LET&apos;S TALK
                      </a>
                    </div>
                  </div>
                </div>
              </MotionDiv>

              <MotionDiv
                initial={{ opacity: 0, y: 52 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-1 max-w-[32rem] sm:mt-2"
              >
                <p className="text-[clamp(1.32rem,4.7vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.055em] text-white">
                  No cookie-cutter websites. No fluff.
                </p>
                <p className="mt-2 max-w-[32rem] text-[clamp(1rem,3.8vw,1.3rem)] font-medium leading-[1.5] tracking-[-0.02em] text-white/60">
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
