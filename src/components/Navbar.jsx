import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Grid3X3 } from 'lucide-react'
import NavLink from './UI/NavLink'

const MotionDiv = motion.div
const MotionSection = motion.section
const flokaLogo = 'https://floka.casethemes.net/wp-content/uploads/2025/05/Logo.png'
const portfolioMenu = [
  'Portfolio Grid',
  'Portfolio Carousel',
  'Portfolio Masonry',
  'Portfolio Showcase',
  'Portfolio Details',
]

function Navbar({ links, actionSlot }) {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)

  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )

    sections.forEach((section) => observer.observe(section))

    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [links])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/6 bg-[rgba(250,248,243,0.96)] px-3 py-3.5 backdrop-blur-md sm:px-5 sm:py-4 lg:px-7 xl:px-10">
      <MotionDiv
        animate={{
          opacity: scrolled ? 0.96 : 1,
        }}
        transition={{ duration: 0.35 }}
        className="mx-auto flex max-w-[1920px] items-center justify-between text-[#121212]"
      >
        <a href="#hero" className="flex shrink-0 items-center gap-3">
          <img
            src={flokaLogo}
            alt="Floka"
            className="h-7 w-auto object-contain sm:h-8"
            loading="eager"
            referrerPolicy="no-referrer"
          />
        </a>

        <nav className="hidden items-center gap-7 2xl:gap-12 xl:flex">
          {links.map((link) => {
            if (link.label === 'Portfolio') {
              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenMenu('portfolio')}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <NavLink href={`#${link.id}`} label={link.label} active={active === link.id} />

                  <AnimatePresence>
                    {openMenu === 'portfolio' ? (
                      <MotionSection
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 mt-6 w-[min(23rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-[1.5rem] border border-black/6 bg-white p-0 text-[#121212] shadow-[0_18px_50px_rgba(17,17,17,0.12)]"
                      >
                        <div className="py-6">
                          {portfolioMenu.map((item) => (
                            <a
                              key={item}
                              href="#portfolio"
                              className="flex items-center justify-between px-6 py-4 text-[1rem] tracking-[-0.03em] text-black transition hover:bg-black/[0.03] sm:px-8 sm:py-5 sm:text-[1.1rem]"
                            >
                              <span>{item}</span>
                              {item === 'Portfolio Details' ? <ChevronRight size={20} strokeWidth={1.8} /> : null}
                            </a>
                          ))}
                        </div>
                      </MotionSection>
                    ) : null}
                  </AnimatePresence>
                </div>
              )
            }

            return (
              <NavLink
                key={link.id}
                href={`#${link.id}`}
                label={link.label}
                active={active === link.id}
              />
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href="#contact" className="hidden text-[0.95rem] text-black/78 2xl:block">
            info@floka.com
          </a>
          <div className="hidden h-6 w-px bg-black/10 2xl:block" />
          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center text-[#121212] transition hover:opacity-70 2xl:inline-flex"
            aria-label="Open utilities"
          >
            <Grid3X3 size={18} strokeWidth={1.7} />
          </button>
          {actionSlot}
        </div>
      </MotionDiv>
    </header>
  )
}

export default Navbar
