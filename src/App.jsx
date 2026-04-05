import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BadgeCheck,
  ChevronDown,
  Globe2,
  Menu,
  MessageCircle,
  Minus,
  MapPin,
  MoveRight,
  Play,
  Plus,
  Sparkles,
  X,
} from 'lucide-react'
import Navbar from './components/Navbar'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/UI/CustomCursor'
import Button from './components/UI/Button'
import Card from './components/UI/Card'
import NavLink from './components/UI/NavLink'
import HeroContent from './components/Hero/HeroContent'
import ScrollHorizontalCards from './components/ScrollHorizontalCards'

const MotionDiv = motion.div
const MotionSpan = motion.span
const flokaLogo = 'https://floka.casethemes.net/wp-content/uploads/2025/05/Logo.png'
const heroImage = 'https://floka.casethemes.net/wp-content/uploads/2025/05/home1-accordion-img1-480x308.webp'

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'approach', label: 'Pages' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'feedback', label: 'Blog' },
]

const socialLinks = [
  { label: 'Dribbble', icon: BadgeCheck },
  { label: 'Behance', icon: Sparkles },
  { label: 'LinkedIn', icon: Globe2 },
  { label: 'X', icon: MoveRight },
]

const portfolioItems = [
  {
    title: 'Aldan Branding',
    year: '2025',
    tags: ['branding', 'ux'],
    accent: 'from-[#5d4c3d] via-[#111111] to-[#050505]',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    tall: true,
  },
  {
    title: 'Modo Systems',
    year: '2025',
    tags: ['branding', 'module', 'product', 'ux', 'website'],
    accent: 'from-[#0b1d2c] via-[#111111] to-[#050505]',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    tall: false,
  },
  {
    title: 'Nexa Product',
    year: '2025',
    tags: ['branding', 'product', 'ux'],
    accent: 'from-[#1a3128] via-[#121212] to-[#050505]',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    tall: false,
  },
  {
    title: 'Arlo Interface',
    year: '2025',
    tags: ['branding', 'module', 'product', 'ux'],
    accent: 'from-[#252237] via-[#111111] to-[#050505]',
    image:
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    tall: true,
  },
]

const expertiseItems = [
  {
    title: 'User Interface & Experience Design',
    description:
      'From brand strategy to immersive digital experiences, we design systems that feel confident, fast, and unmistakably premium.',
    tags: ['branding', 'magazine', 'product'],
    accent: 'from-[#4e4538] via-[#111111] to-[#060606]',
  },
  {
    title: 'Web Development',
    description:
      'Performance-minded builds with layered motion, tactile interactions, and scalable structures for launch-ready marketing sites.',
    tags: ['branding', 'module', 'product', 'ux'],
    accent: 'from-[#1c2e3f] via-[#101010] to-[#060606]',
  },
  {
    title: 'Search Engine Optimization',
    description:
      'Clean information architecture, high-intent landing pages, and technically sound frontends built to support long-term discoverability.',
    tags: ['branding', 'product', 'ux'],
    accent: 'from-[#203326] via-[#101010] to-[#060606]',
  },
  {
    title: 'Low-Code Development',
    description:
      'Rapid internal tools and campaign systems where speed matters but the visual layer still needs sophistication and control.',
    tags: ['branding', 'ux'],
    accent: 'from-[#241c2f] via-[#101010] to-[#060606]',
  },
]

const reviewWords = [
  {
    text: '10/10 well recommanded',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img2-min-450x450.png',
  },
  {
    text: 'Super speedy website designer',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img1-min-450x450.png',
  },
  {
    text: 'Great in UI/UX',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img3-min-450x450.png',
  },
  {
    text: 'Best design communicator',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img4-min-450x450.png',
  },
]

const feedbackCards = [
  {
    name: 'Nicolas K. Ellington',
    role: 'IT Specialist',
    quote:
      'As we continued to use their tool and found more use cases, our feature requests quickly found their way into their backlog.',
  },
  {
    name: 'Julian T. Beaumont',
    role: 'IT Specialist',
    quote:
      'The team translated abstract direction into a clear design system that felt expensive without becoming heavy.',
  },
  {
    name: 'Felipe D. Hawthorne',
    role: 'IT Specialist',
    quote:
      'They gave the site a polished rhythm, and every interaction felt considered instead of decorative.',
  },
]

const awardItems = [
  { title: 'Best designer awards', company: 'Awwwards', year: '2025' },
  { title: 'Peaky UI designer', company: 'Google', year: '2024' },
  { title: 'Great in UX', company: 'Apple', year: '2023' },
  { title: 'Best website pick', company: 'Microsoft', year: '2022' },
  { title: 'Nelson UI & UX designer', company: 'Samsung', year: '2021' },
]

const teamMembers = [
  {
    name: 'Nicolas K. Ellington',
    role: 'Founder',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img1-min-450x450.png',
  },
  {
    name: 'Carlos E. Ashcroft',
    role: 'CEO',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img2-min-450x450.png',
  },
  {
    name: 'Leonardo F. Ashton',
    role: 'UX Designer',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img3-min-450x450.png',
  },
  {
    name: 'Ricardo P. Winslow',
    role: 'UI Designer',
    image:
      'https://floka.casethemes.net/wp-content/uploads/2025/06/home1-team-img4-min-450x450.png',
  },
]

const faqItems = [
  {
    question: 'What is artificial intelligence (AI)?',
    answer:
      'AI refers to systems that can analyze information, learn from patterns, and support decisions or automation across digital products and workflows.',
  },
  {
    question: 'How does AI improve business efficiency?',
    answer:
      'AI can reduce repetitive tasks, speed up reporting, personalize user experiences, and help teams make faster, more confident decisions.',
  },
  {
    question: 'How long does AI implementation take?',
    answer:
      'Explore how we transform ideas into extraordinary digital experiences. Each case study is a testament to our design thinking, strategic approach, and creative execution.',
  },
  {
    question: 'What industries can benefit from AI?',
    answer:
      'Retail, healthcare, finance, education, logistics, and marketing teams all benefit from AI through automation, prediction, and better customer experiences.',
  },
  {
    question: 'What are the costs of AI solutions?',
    answer:
      'Costs depend on scope, data complexity, and integration needs, but we usually start with focused pilots to validate value before expanding.',
  },
]

const blogPosts = [
  {
    category: 'Web3',
    date: 'Nov 07, 2025',
    title: 'Seamless user interfaces, crafted with intent.',
    image:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    dark: true,
  },
  {
    category: 'Web3',
    date: 'Nov 07, 2025',
    title: 'Creative web platforms, designed for growth.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    dark: false,
  },
  {
    category: 'Web3',
    date: 'Nov 07, 2025',
    title: 'Immersive virtual journeys, built with precision',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    dark: true,
  },
]

const brandLogos = [
  { name: 'Logoipsum', accent: '#2540ff', mark: 'hex' },
  { name: 'LOGOIPSUM', accent: '#87e800', mark: 'bolt' },
  { name: 'Logoipsum', accent: '#b56db7', mark: 'shield' },
  { name: 'Logoipsum', accent: '#4b9dff', mark: 'ring' },
  { name: 'logo ipsum', accent: '#83cf23', mark: 'butterfly' },
  { name: 'Logoipsum', accent: '#ff406b', mark: 'angle' },
  { name: 'Logoipsum', accent: '#ff2020', mark: 'peak' },
]

function BrandLogo({ name, accent, mark }) {
  const baseText =
    name === 'LOGOIPSUM'
      ? 'text-[1.6rem] font-black uppercase italic tracking-[-0.07em]'
      : 'text-[1.58rem] font-extrabold tracking-[-0.06em]'

  return (
    <div className="flex items-center justify-center gap-3 text-[#111111]">
      <span
        className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center text-[color:var(--logo-accent)]"
        style={{ '--logo-accent': accent }}
      >
        {mark === 'hex' ? (
          <span className="h-6 w-5 rotate-[28deg] rounded-[0.35rem] border-[4px] border-current" />
        ) : null}
        {mark === 'bolt' ? (
          <>
            <span className="absolute h-6 w-6 rounded-[0.45rem] bg-current" />
            <span className="absolute text-sm font-black text-black">+</span>
          </>
        ) : null}
        {mark === 'shield' ? (
          <>
            <span className="absolute left-0 top-[3px] h-4 w-4 rounded-tl-[0.35rem] rounded-br-[0.9rem] bg-[#111111]" />
            <span className="absolute bottom-0 right-0 h-5 w-5 rounded-tr-[0.4rem] rounded-bl-[1rem] bg-current" />
          </>
        ) : null}
        {mark === 'ring' ? (
          <>
            <span className="absolute h-7 w-7 rounded-full border-[6px] border-current border-l-black border-t-black" />
            <span className="absolute h-2.5 w-2.5 rounded-full bg-white" />
          </>
        ) : null}
        {mark === 'butterfly' ? (
          <>
            <span className="absolute left-[2px] top-[4px] h-3.5 w-3.5 rounded-full bg-current" />
            <span className="absolute right-[2px] top-[4px] h-3.5 w-3.5 rounded-full bg-current" />
            <span className="absolute bottom-[3px] left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-current" />
            <span className="absolute h-3 w-[2px] bg-[#111111]" />
          </>
        ) : null}
        {mark === 'angle' ? (
          <>
            <span className="absolute left-0 top-2 h-3 w-5 -skew-x-[35deg] rounded-l-[0.4rem] bg-[#111111]" />
            <span className="absolute right-0 top-0 h-3 w-5 skew-x-[-35deg] rounded-r-[0.4rem] bg-current" />
          </>
        ) : null}
        {mark === 'peak' ? (
          <>
            <span className="absolute left-[2px] top-[10px] h-3 w-5 rotate-[45deg] rounded-[0.25rem] bg-current" />
            <span className="absolute right-[2px] top-[10px] h-3 w-5 rotate-[-45deg] rounded-[0.25rem] bg-current" />
            <span className="absolute bottom-[2px] h-2 w-6 rounded-full bg-current" />
          </>
        ) : null}
      </span>
      <span className={baseText}>{name}</span>
    </div>
  )
}

function LoadingScreen({ loading }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!loading) return undefined

    let frame = 0
    let mounted = true
    const startedAt = performance.now()
    const duration = 1400

    const tick = (now) => {
      const elapsed = now - startedAt
      const nextValue = Math.min(100, Math.round((elapsed / duration) * 100))
      if (mounted) {
        setProgress(nextValue)
      }
      if (elapsed < duration) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    frame = window.requestAnimationFrame(tick)

    return () => {
      mounted = false
      window.cancelAnimationFrame(frame)
    }
  }, [loading])

  return (
    <AnimatePresence>
      {loading ? (
        <MotionDiv
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          className="fixed inset-0 z-[120] overflow-hidden bg-black"
        >
          <MotionDiv
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.46 } }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="flex min-w-[260px] flex-col items-center justify-center text-center text-white">
              <MotionDiv
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3"
              >
                <img
                  src={flokaLogo}
                  alt="Floka"
                  className="h-10 w-auto object-contain brightness-0 invert"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </MotionDiv>

              <div className="mt-10 w-[min(22rem,64vw)]">
                <div className="h-px bg-white/12">
                  <MotionDiv
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: progress >= 100 ? 1 : Math.max(progress / 100, 0.04) }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="h-full origin-left bg-white"
                  />
                </div>
              </div>

              <MotionSpan
                key={progress}
                initial={{ opacity: 0.45, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-[0.76rem] uppercase tracking-[0.42em] text-white/62"
              >
                Loading {String(progress).padStart(2, '0')}
              </MotionSpan>
            </div>
          </MotionDiv>
          <MotionDiv
            initial={{ height: '50%', y: 0 }}
            exit={{ y: '-100%', transition: { duration: 0.82, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute left-0 top-0 w-full bg-black"
          />
          <MotionDiv
            initial={{ height: '50%', y: 0 }}
            exit={{ y: '100%', transition: { duration: 0.82, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute bottom-0 left-0 w-full bg-black"
          />
          <MotionDiv
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: progress >= 100 ? 1 : Math.max(progress / 100, 0.08), opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.16 } }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="absolute left-1/2 top-1/2 h-px w-[min(32rem,72vw)] -translate-x-1/2 -translate-y-1/2 bg-white/75"
            style={{ transformOrigin: 'center' }}
          />
        </MotionDiv>
      ) : null}
    </AnimatePresence>
  )
}

function Reveal({ children, className = '', delay = 0, y = 42 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function ApproachSection() {
  return (
    <section id="approach" className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1240px] px-4 py-20 text-[#121212] sm:px-8 lg:px-10 lg:py-28">
        <Reveal className="flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full border border-black/6 text-black/12">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-black/10">
              <Award size={22} strokeWidth={1.8} />
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start lg:gap-14">
          <Reveal className="pt-0 lg:pt-24">
            <div className="max-w-[17rem]">
              <div className="group hover-float overflow-hidden rounded-[1.4rem] bg-[#d9d4cf] shadow-[0_18px_40px_rgba(17,17,17,0.08)]">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img6-480x308.webp"
                  alt="Awards visual"
                  className="aspect-[0.98] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <p className="mt-2 text-[0.8rem] font-medium uppercase tracking-[0.01em] text-black/78">
                Get rewards
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.06}>
              <h2 className="title-hover font-sans text-[clamp(3.45rem,2.5vw,4.55rem)] font-medium leading-[0.9] tracking-[-0.075em] text-[#121212]">
                Driven by passion and grounded
                <br />
                in expertise, our team turns bold
                <br />
                ideas into reality, leading the way
                <br />
                in creative innovation.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <div className="border-t border-black/8">
                {awardItems.map((item) => (
                  <div
                    key={item.title}
                    className="grid gap-3 border-b border-black/8 py-6 text-[0.82rem] uppercase tracking-[0.01em] text-black/82 transition duration-300 hover:bg-black/[0.02] hover:px-3 sm:grid-cols-[1.24fr_0.86fr_0.24fr]"
                  >
                    <p className="transition duration-300 hover:-translate-y-1">{item.title}</p>
                    <p className="text-black/28 transition duration-300 hover:text-black/46">{item.company}</p>
                    <p className="text-black/28 transition duration-300 hover:text-black/46 sm:text-right">{item.year}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeroApproachSection() {
  const metrics = [
    { label: 'Solutions', value: '100%', active: false },
    { label: 'UI/UX', value: '90%', active: true },
    { label: 'Explore', value: '72%', active: false },
  ]

  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1320px] px-4 py-16 text-[#121212] sm:px-8 lg:px-10 lg:py-22">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal className="max-w-[17rem] sm:max-w-[20rem]">
            <div className="flex items-center gap-4">
              <div className="relative flex h-22 w-22 items-center justify-center rounded-full border border-black/8 bg-white">
                <div className="absolute inset-[10px] rounded-full border border-dashed border-black/10" />
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#121212] font-display text-base text-white">
                  F
                </div>
              </div>
            </div>
            <p className="mt-4 text-[clamp(1.06rem,3.6vw,1.75rem)] leading-[1.4] tracking-[-0.03em] text-black/54 sm:mt-5">
              We design every project with long-term success in mind.
            </p>
          </Reveal>

          <Reveal delay={0.08} y={64}>
            <h2 className="title-hover max-w-none font-sans text-[clamp(1.8rem,4.6vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.055em] text-[#121212]">
              <span className="block lg:whitespace-nowrap">Our approach is straightforward,</span>
              <span className="block lg:whitespace-nowrap">prioritizing functionality,</span>
              <span className="block lg:whitespace-nowrap">speed, and clarity for solutions.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 xl:grid-cols-[0.23fr_0.51fr_0.26fr]">
          <Reveal>
            <Card variant="light" padding="lg" className="h-full bg-[#fdfcf9] shadow-[0_12px_28px_rgba(17,17,17,0.03)]">
              <div className="flex items-start">
                <div className="font-sans text-[clamp(4.2rem,7.2vw,5.9rem)] font-medium leading-none tracking-[-0.09em] text-[#0d0d0d]">
                  25
                </div>
                <div className="pt-2 font-sans text-[clamp(3rem,5vw,4.2rem)] leading-none tracking-[-0.08em] text-black/10">
                  +
                </div>
              </div>
              <p className="mt-1 text-base text-black/32 sm:text-lg">Years of experience</p>
              <div className="mt-3 h-px bg-black/8" />
              <p className="mt-2 max-w-[20rem] text-[clamp(1.08rem,3.2vw,1.55rem)] leading-[1.55] tracking-[-0.03em] text-black/54">
                Explore how we transform ideas into extraordinary digital experiences.
              </p>

              <div className="mt-10 sm:mt-14">
                <div className="flex -space-x-3">
                  {['from-[#0a2f2e] to-[#13211f]', 'from-[#dfc2b1] to-[#8f604d]', 'from-[#4e3d28] to-[#1d1814]', 'from-[#f0dfe0] to-[#857092]'].map(
                    (gradient) => (
                      <div
                        key={gradient}
                        className={`h-10 w-10 rounded-full border-2 border-white bg-gradient-to-br ${gradient}`}
                      />
                    ),
                  )}
                </div>
                <p className="mt-3 text-[clamp(1.25rem,1.2vw,1.25rem)] leading-[1.28] tracking-[-0.04em] text-[#121212]">
                  1200+ happy users review
                </p>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="hover-float relative overflow-hidden rounded-[1.6rem] bg-[#171717] p-4 shadow-[0_16px_32px_rgba(0,0,0,0.1)] sm:rounded-[2rem] sm:p-7">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=80"
              alt="Creative portrait"
              className="absolute inset-0 h-full w-full object-cover opacity-88"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.56)_100%)]" />
            <div className="absolute right-5 top-6 space-y-5 text-right text-white/90 sm:right-8 sm:top-10 sm:space-y-7">
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em]">Ultra</p>
                <p className="text-[0.56rem] uppercase tracking-[0.22em] text-white/56">Prestigious</p>
                <p className="mt-2 text-[0.6rem] tracking-[0.3em] text-white/76">*****</p>
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em]">Hyper</p>
                <p className="text-[0.56rem] uppercase tracking-[0.22em] text-white/56">Best</p>
                <p className="mt-2 text-[0.6rem] tracking-[0.3em] text-white/76">*****</p>
              </div>
            </div>
            <div className="relative flex min-h-[19rem] items-end sm:min-h-[24rem] lg:min-h-[29rem]">
              <div>
                <p className="max-w-3xl text-[clamp(1.18rem,3.9vw,2.1rem)] leading-[1.34] tracking-[-0.045em] text-white">
                  "At Floka, we merge strategy, creativity, and technology to shape brands that people love."
                </p>
                <p className="mt-5 text-base text-white">
                  Merizo H. Yelso <span className="text-white/54">/CEO</span>
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4">
            <Reveal delay={0.12}>
              <Card variant="light" padding="md" className="bg-[#fdfcf9] shadow-[0_10px_22px_rgba(17,17,17,0.03)]">
                <p className="text-base text-black/36">Follow us</p>
                <h3 className="title-hover mt-2 text-[clamp(1.6rem,1.8vw,2.15rem)] leading-[1.15] tracking-[-0.05em] text-[#121212]">
                  For check updates
                </h3>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {socialLinks.map((item) => (
                    <Button key={item.label} as="a" href="#contact" variant="lightPill" size="sm">
                      {item.label}
                    </Button>
                  ))}
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.16}>
              <Card variant="light" padding="md" className="bg-[#fdfcf9] shadow-[0_10px_22px_rgba(17,17,17,0.03)]">
                <p className="text-base text-black/36">Impressions</p>
                <div className="mt-6 space-y-3">
                  {metrics.map((item) => (
                    <Card
                      key={item.label}
                      variant={item.active ? 'darkSolid' : 'light'}
                      padding="sm"
                      rounded="lg"
                      className={`flex items-center justify-between border text-base shadow-none ${
                        item.active ? 'border-[#121212]' : 'bg-[#fafafa]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className={item.active ? 'text-white' : 'text-black/58'}>{item.value}</span>
                    </Card>
                  ))}
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function PortfolioSection() {
  const transitionWords = useMemo(
    () => [
      'See how our team combines strategy, creativity, and technology.',
      'See how our team combines strategy, creativity, and technology.',
    ],
    [],
  )

  return (
    <section id="portfolio" className="bg-[#f7f5f0] text-[#121212]">
      <div className="overflow-hidden pt-10">
        <div className="portfolio-transition-fade">
          <div className="portfolio-transition-track">
            {transitionWords.map((text, index) => (
              <div
                key={`${text}-${index}`}
                className="mr-8 text-[clamp(4rem,10vw,8.5rem)] font-medium leading-none tracking-[-0.08em] text-black/28"
              >
                <span className="text-black/10">strategy</span>{' '}
                <span className="text-black/78">See how our team combines</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pb-18 pt-8 sm:px-8 lg:px-10 lg:pb-24">
        <Reveal>
          <div className="border-t border-black/8 pt-8">
            <p className="text-xs uppercase tracking-[0.35em] text-black/52">Portfolio</p>
            <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="w-full lg:flex-1">
                <h2 className="title-hover max-w-[16ch] font-sans text-[clamp(2rem,4.2vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.06em] text-[#121212] lg:mx-auto lg:max-w-3xl lg:text-center">
                  Strategy to build powerful digital solutions.
                </h2>
              </div>
              <Button as="a" href="#contact" variant="lightPill" className="self-start lg:self-auto">
                More works
                <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:gap-5">
          {portfolioItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <Card
                as="article"
                className={`group hover-float relative overflow-hidden rounded-[1.8rem] border border-black/8 sm:rounded-[2.1rem] ${item.tall ? 'min-h-[22rem] sm:min-h-[25rem] lg:min-h-[30rem]' : 'min-h-[20rem] sm:min-h-[22rem] lg:min-h-[26rem]'}`}
                padding="sm"
                variant="light"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-38`} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.02)_0%,rgba(5,5,5,0.86)_85%)]" />
                <div className="absolute left-5 top-5 h-24 w-24 rounded-full border border-white/10 bg-white/6 blur-3xl sm:left-6 sm:top-6 sm:h-28 sm:w-28" />
                <div className="relative flex h-full flex-col justify-end p-5 sm:p-7">
                  <div className="mb-5 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.24em] text-white/58 sm:text-[11px] sm:tracking-[0.28em]">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[1.7rem] leading-none text-white sm:text-3xl">{item.title}</h3>
                      <p className="mt-2 text-sm text-white/48">{item.year}</p>
                    </div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white transition duration-300 group-hover:-translate-y-1 sm:h-12 sm:w-12">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="expertise" className="section-shell">
      <Reveal>
        <div className="mx-auto max-w-[44rem] text-center">
          <p className="font-sans text-[clamp(4.4rem,10vw,7rem)] font-medium leading-[0.9] tracking-[-0.075em] text-white">
            Company
          </p>
          <p className="mt-1 font-sans text-[clamp(3.8rem,9vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.08em] text-white/28">
            expertise
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.06} className="mx-auto mt-14 max-w-[1060px] border-t border-white/12 sm:mt-18">
        {expertiseItems.map((item, index) => {
          const open = openIndex === index

          return (
            <div key={item.title} className="border-b border-white/12">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="flex w-full items-center gap-5 py-6 text-left md:gap-8"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/14 bg-white/[0.02] text-white/88">
                  {open ? <Minus size={16} strokeWidth={2.1} /> : <Plus size={16} strokeWidth={2.1} />}
                </span>
                <span className="font-sans text-[clamp(1.28rem,1.5vw,1.55rem)] font-medium leading-tight tracking-[-0.045em] text-white">
                  {item.title}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open ? (
                  <MotionDiv
                    initial={{ opacity: 0, height: 0, y: 24 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 16 }}
                    transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-8 pl-0 sm:pl-14 md:grid-cols-[minmax(0,1fr)_280px] md:gap-12 md:pl-[9.5rem]">
                      <div className="max-w-[34rem]">
                        <p className="text-[clamp(1.2rem,1.35vw,1.55rem)] leading-[1.6] tracking-[-0.02em] text-white/56">
                          {item.description}
                        </p>
                        <div className="mt-7 flex flex-wrap gap-2.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[0.74rem] font-semibold uppercase tracking-[-0.01em] text-white"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="relative h-[200px] overflow-hidden rounded-[1.4rem] bg-[#050505] md:h-[220px]">
                        <img
                          src={heroImage}
                          alt={item.title}
                          className="h-full w-full object-cover opacity-[0.12] grayscale"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_22%,rgba(255,255,255,0.96),rgba(255,255,255,0.92)_6%,rgba(255,255,255,0.16)_7%,transparent_12%),linear-gradient(125deg,transparent_45%,rgba(255,255,255,0.82)_60%,rgba(255,255,255,0.12)_76%,transparent_88%)] opacity-95" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_23%,rgba(255,255,255,0.85),transparent_12%),radial-gradient(circle_at_48%_54%,rgba(255,255,255,0.18),transparent_18%),linear-gradient(180deg,rgba(0,0,0,0.06),rgba(0,0,0,0.72))]" />
                        <div className="absolute left-[43%] top-[47%] h-9 w-4 -rotate-[32deg] rounded-full bg-black/90" />
                        <div className="absolute left-[45.5%] top-[45%] h-5 w-5 rounded-full bg-black/90" />
                        <div className="absolute left-[47.8%] top-[50%] h-6 w-1.5 rotate-[24deg] rounded-full bg-black/90" />
                        <div className="absolute left-[41.5%] top-[51%] h-6 w-1.5 rotate-[28deg] rounded-full bg-black/90" />
                      </div>
                    </div>
                  </MotionDiv>
                ) : null}
              </AnimatePresence>
            </div>
          )
        })}

        <div className="flex items-center gap-4 py-8 pl-0 sm:pl-14 md:pl-[9.5rem]">
          <a
            href="#contact"
            className="inline-flex items-center gap-4 text-sm font-semibold uppercase tracking-[-0.01em] text-white"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-black">
              <Plus size={18} strokeWidth={2.4} />
            </span>
            HIRE US TODAY
          </a>
        </div>
      </Reveal>
    </section>
  )
}

function ResultsSection() {
  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1140px] px-4 py-14 text-[#121212] sm:px-8 lg:px-6 lg:py-12">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <Reveal>
            <div className="hover-float mx-auto max-w-[25rem] overflow-hidden rounded-[1.7rem] bg-[#d8c8b8] shadow-[0_16px_34px_rgba(17,17,17,0.08)] lg:mx-0">
              <img
                src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                alt="Creative team visual"
                className="aspect-[0.9] w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.35em] text-black/62">Fun facts</p>
              <h2 className="title-hover mt-2 max-w-[16ch] font-sans text-[clamp(2.2rem,4vw,4rem)] font-medium leading-[1.02] tracking-[-0.07em] text-[#121212]">
                Consistently delivering impactful results through a perfect blend of design and functionality.
              </h2>
            </Reveal>

            <div className="mt-5 grid gap-3 lg:grid-cols-[0.58fr_0.62fr]">
              <Reveal delay={0.08} className="grid gap-4">
                <Card variant="light" padding="md" className="hover-float-soft min-h-[6rem] sm:min-h-[6.6rem]">
                  <div className="flex items-end justify-between gap-2.5">
                    <p className="max-w-[10rem] text-[clamp(1.0rem,0.50vw,1.35rem)] leading-[1.35] text-black/75">
                      Successful projects completed
                    </p>
                    <div className="font-sans text-[clamp(2.7rem,4vw,3.9rem)] font-medium leading-none tracking-[-0.08em] text-[#121212]">
                      2k<span className="text-black/50">+</span>
                    </div>
                  </div>
                </Card>

                <Card variant="darkSolid" padding="md" className="hover-float min-h-[15rem] overflow-hidden sm:min-h-[18rem] lg:min-h-[20rem]">
                  <div className="flex justify-center gap-2.5 pt-1">
                    <img
                      src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img8-100x120.webp"
                      alt="Project preview"
                      className="h-18 w-[4rem] rotate-[-16deg] rounded-[0.9rem] border border-white/10 object-cover shadow-[0_14px_24px_rgba(0,0,0,0.18)] sm:h-20 sm:w-[4.4rem]"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img9-100x120.webp"
                      alt="Project preview"
                      className="h-18 w-[4rem] translate-y-2 rotate-[3deg] rounded-[0.9rem] border border-white/10 object-cover shadow-[0_14px_24px_rgba(0,0,0,0.18)] sm:h-20 sm:w-[4.4rem]"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-bg-img10-100x120.webp"
                      alt="Project preview"
                      className="h-18 w-[4rem] rotate-[16deg] rounded-[0.9rem] border border-white/10 object-cover shadow-[0_14px_24px_rgba(0,0,0,0.18)] sm:h-20 sm:w-[4.4rem]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-8 sm:mt-10">
                    <p className="max-w-sm text-[clamp(1.12rem,1.35vw,1.45rem)] leading-[1.38] tracking-[-0.03em] text-white/90">
                      More than 2k+ projects completed, each crafted to deliver real-world results for ambitious brands.
                    </p>
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.12} className="grid gap-4">
                <Card variant="light" padding="md" className="hover-float-soft min-h-[15rem] sm:min-h-[18rem] lg:min-h-[20rem]">
                  <div className="text-[3.2rem] text-[#ff7d00]">*****</div>
                  <div className="mt-3 font-sans text-[clamp(3.3rem,4.8vw,4.8rem)] font-medium leading-none tracking-[-0.1em] text-[#121212]">
                    4.9/5
                  </div>
                  <div className="mt-5 h-px bg-black/8" />
                  <p className="mt-2 max-w-sm text-[clamp(1.05rem,1.28vw,1.4rem)] leading-[1.5] text-black/58">
                    We offer end-to-end creative solutions that make brands unforgettable.
                  </p>
                  <div className="mt-7">
                    <Button as="a" href="#contact" variant="lightPill" size="md" className="gap-4 pl-3 pr-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#121212] text-white">
                        +
                      </span>
                      Hire us now
                    </Button>
                  </div>
                </Card>

                <Card
                  variant="dark"
                  padding="md"
                  className="hover-float-soft relative min-h-[6rem] overflow-hidden border-0 bg-[linear-gradient(135deg,rgba(60,58,57,0.92),rgba(24,24,24,0.92)),radial-gradient(circle_at_24%_40%,rgba(255,255,255,0.08),transparent_18%)] sm:min-h-[6.6rem]"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0))]" />
                  <div className="relative flex items-end justify-between gap-4">
                    <p className="max-w-[10rem] text-[clamp(1.05rem,1.3vw,1.35rem)] leading-[1.26] text-white">
                      Worldwide base around the world
                    </p>
                    <div className="font-sans text-[clamp(2.5rem,3.8vw,3.7rem)] font-medium leading-none tracking-[-0.08em] text-white">
                      5+
                    </div>
                  </div>
                </Card>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function BrandShowcaseSection() {
  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1220px] px-4 pb-20 text-[#121212] sm:px-8 lg:px-10 lg:pb-24">
        <Reveal>
          <div className="flex flex-col gap-2 px-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.78rem] uppercase tracking-[0.08em] text-black">Happy users</p>
            <p className="text-[0.72rem] uppercase tracking-[0.06em] text-black/65">©2025 Case-Themes™ Studio</p>
          </div>
        </Reveal>

        <Reveal delay={0.04} className="mt-4 overflow-hidden rounded-[1.9rem] bg-white shadow-[0_16px_40px_rgba(17,17,17,0.04)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {brandLogos.map((logo) => (
              <div
                key={`${logo.name}-${logo.mark}`}
                className="flex min-h-[7.4rem] items-center justify-center border-b border-black/6 px-4 py-6 sm:min-h-[10rem] sm:px-6 sm:py-8 lg:border-r [&:nth-child(4)]:lg:border-r-0 [&:nth-last-child(-n+4)]:lg:border-b-0 [&:nth-last-child(-n+2)]:sm:border-b-0 [&:nth-child(2n)]:sm:border-r-0 [&:nth-child(2n)]:lg:border-r"
              >
                <BrandLogo {...logo} />
              </div>
            ))}

            <div className="flex min-h-[7.4rem] flex-col items-center justify-center gap-3 border-b border-black/6 px-4 py-6 text-center sm:min-h-[10rem] sm:px-6 sm:py-8 lg:border-b-0 lg:border-r-0">
              <p className="text-[0.9rem] uppercase tracking-[0.01em] text-black/34">Next can be you.</p>
              <a href="#contact" className="text-[0.84rem] font-medium uppercase tracking-[-0.01em] text-black">
                Let&apos;s talk
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-3">
          <div className="group hover-float relative overflow-hidden rounded-[1.7rem] bg-[#d9dde3] shadow-[0_14px_30px_rgba(17,17,17,0.05)] sm:rounded-[1.9rem]">
            <img
              src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
              alt="Team reel preview"
              className="aspect-[1.18] w-full object-cover transition duration-700 group-hover:scale-[1.03] group-hover:blur-[7px] sm:aspect-[1.88]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.03),rgba(0,0,0,0.14))] transition duration-300 group-hover:bg-[rgba(255,255,255,0.12)]" />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-reel-video'))}
              className="absolute inset-0 z-[1]"
              aria-label="Open reel video"
            />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-reel-video'))}
              className="absolute left-1/2 top-1/2 z-[2] hidden -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-white px-4 py-3 text-[0.92rem] font-medium uppercase tracking-[-0.02em] text-black opacity-0 shadow-[0_16px_34px_rgba(17,17,17,0.14)] transition duration-300 group-hover:scale-100 group-hover:opacity-100 sm:inline-flex scale-90"
              aria-label="Play YouTube video"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <Play size={14} fill="currentColor" />
              </span>
              Play reel
            </button>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-reel-video'))}
              className="absolute bottom-4 left-4 inline-flex items-center gap-3 rounded-full bg-white px-4 py-3 text-[0.88rem] font-medium tracking-[-0.02em] text-black shadow-[0_12px_24px_rgba(17,17,17,0.1)] transition duration-300 group-hover:opacity-0 sm:bottom-7 sm:left-7 sm:text-[0.92rem]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                <Play size={14} fill="currentColor" />
              </span>
              Play reel
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function VideoModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <AnimatePresence>
      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[140] flex items-center justify-center bg-black/82 px-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <MotionDiv
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-5xl overflow-hidden rounded-[1.1rem] bg-black shadow-[0_24px_64px_rgba(0,0,0,0.34)] sm:rounded-[1.6rem]"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-[2] inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white transition hover:bg-white/20"
            aria-label="Close video"
          >
            <X size={20} />
          </button>
          <div className="aspect-video w-full">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/SF4aHwxHtZ0?autoplay=1&rel=0"
              title="Floka reel video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </MotionDiv>
      </MotionDiv>
    </AnimatePresence>
  )
}

function ReviewsStrip() {
  const words = useMemo(() => [...reviewWords, ...reviewWords, ...reviewWords], [])

  return (
    <section className="overflow-hidden bg-black py-7">
      <div className="review-marquee">
        <div className="review-marquee-track">
          {words.map((item, index) => (
            <div key={`${item.text}-${index}`} className="review-pill">
              <img
                src={item.image}
                alt=""
                aria-hidden="true"
                className="review-avatar"
                referrerPolicy="no-referrer"
              />
              <span className="review-copy">“ {item.text} ”</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamMemberCard({ member, delay = 0 }) {
  const [hoverStyle, setHoverStyle] = useState({
    '--mx': '50%',
    '--my': '50%',
  })

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    setHoverStyle({
      '--mx': `${x}px`,
      '--my': `${y}px`,
    })
  }

  const handleLeave = () => {
    setHoverStyle({
      '--mx': '50%',
      '--my': '50%',
    })
  }

  return (
    <Reveal delay={delay}>
      <article
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={hoverStyle}
        className="team-hover-card rounded-[1.7rem] bg-[#f5f5f5] p-3 shadow-[0_10px_24px_rgba(17,17,17,0.03)]"
      >
        <div className="overflow-hidden rounded-[1.35rem] bg-[#d9bc90]">
          <img
            src={member.image}
            alt={member.name}
            className="aspect-[0.98] w-full object-cover transition duration-500 team-hover-image"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="px-3 pb-3 pt-5">
          <h3 className="text-[1.75rem] leading-[1.05] tracking-[-0.06em] text-black">
            {member.name}
          </h3>
          <p className="mt-2 text-[0.96rem] uppercase tracking-[-0.01em] text-black/46">
            {member.role}
          </p>
          <div className="mt-6 flex gap-2.5">
            {['f', 'x', 'in'].map((item) => (
              <span
                key={`${member.name}-${item}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[0.92rem] font-semibold text-black shadow-[0_6px_18px_rgba(17,17,17,0.05)]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function FunFactsSection() {
  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1220px] px-4 py-18 text-[#121212] sm:px-8 lg:px-10 lg:py-24">
        <Reveal className="overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_16px_40px_rgba(17,17,17,0.04)] sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
            <div className="flex flex-col">
              <p className="text-[0.78rem] uppercase tracking-[0.08em] text-black">Our Avengers</p>
              <h2 className="title-hover mt-6 max-w-[10ch] font-sans text-[clamp(2.8rem,4.6vw,4.55rem)] font-medium leading-[1.02] tracking-[-0.075em] text-black">
                Meet with our team member
              </h2>

              <div className="mt-10 flex flex-wrap gap-8 text-[0.95rem] font-medium uppercase tracking-[-0.01em]">
                <span className="border-b border-black pb-1 text-black">Design team</span>
                <span className="text-black/24">Development team</span>
              </div>

              <p className="mt-8 max-w-[30rem] text-[1.05rem] leading-[1.72] text-black/58 sm:text-[1.18rem] sm:leading-[1.62]">
                What began over coffee-fueled brainstorming sessions has grown into a thriving digital agency dedicated to helping brands stand out.
              </p>

              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-4 text-[0.95rem] font-semibold uppercase tracking-[-0.01em] text-black"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
                  <Plus size={18} strokeWidth={2.4} />
                </span>
                Join with us
              </a>

              <div className="glitch-box hover-float relative mt-3 overflow-hidden rounded-2xl">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                  alt="Team collaboration"
                  className="main-img h-56 w-full object-cover sm:h-64"
                />
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                  alt=""
                  aria-hidden="true"
                  className="glitch-img absolute left-0 top-0 h-full w-full object-cover"
                />
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                  alt=""
                  aria-hidden="true"
                  className="glitch-img2 absolute left-0 top-0 h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {teamMembers.map((member, index) => (
                <TeamMemberCard key={member.name} member={member} delay={0.08 + index * 0.06} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(2)

  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1220px] px-4 pb-24 pt-10 text-[#121212] sm:px-8 lg:px-10 lg:pb-28">
        <Reveal>
          <div className="border-t border-black/8 pt-6">
            <p className="text-[0.78rem] uppercase tracking-[0.06em] text-black/82">FAQ & get answer</p>
          </div>
        </Reveal>

        <div className="mt-2 grid gap-10 lg:grid-cols-[0.66fr_1.34fr] lg:items-start lg:gap-16">
          <Reveal className="flex h-full flex-col justify-start lg:justify-between">
            <div className="min-h-[3rem] lg:min-h-[20rem]" />
            <div className="max-w-[18rem] lg:max-w-[18rem]">
              <p className="text-[1.02rem] leading-8 text-black/52">
                Don&apos;t found anything yet. Feel free to ask anything.{' '}
                <a href="#contact" className="text-black underline underline-offset-4">
                  Let&apos;s Talk
                </a>
              </p>
              <div className="hover-float mt-7 overflow-hidden rounded-[1.45rem] bg-[#d7dde7]">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                  alt="FAQ visual"
                  className="aspect-[0.92] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2 className="title-hover max-w-[11ch] font-sans text-[clamp(2.8rem,4.6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.07em] text-black">
                Have more questions? We&apos;ve answers.
              </h2>
            </Reveal>

            <div className="mt-10 space-y-4 sm:mt-14">
              {faqItems.map((item, index) => {
                const open = openIndex === index

                return (
                  <Reveal key={item.question} delay={index * 0.04}>
                    <div className="overflow-hidden rounded-[1.1rem] bg-white shadow-[0_8px_24px_rgba(17,17,17,0.03)]">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(open ? -1 : index)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                      >
                        <span className="text-[1.08rem] leading-7 tracking-[-0.03em] text-black sm:text-[1.16rem]">
                          {item.question}
                        </span>
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-white">
                          {open ? <Minus size={16} strokeWidth={2.4} /> : <Plus size={16} strokeWidth={2.4} />}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {open ? (
                          <MotionDiv
                            initial={{ opacity: 0, height: 0, y: 24 }}
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={{ opacity: 0, height: 0, y: 16 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-5 px-5 pb-5 sm:grid-cols-[214px_1fr] sm:px-6 sm:pb-6">
                              <div className="overflow-hidden rounded-[1rem] bg-[#d7dde7]">
                                <img
                                  src="https://floka.casethemes.net/wp-content/uploads/2025/05/home1-accordion-img1-480x308.webp"
                                  alt={item.question}
                                  className="aspect-[1.3] w-full object-cover"
                                />
                              </div>
                              <div className="flex flex-col justify-between gap-5">
                                <p className="max-w-[34rem] text-[1rem] leading-8 text-black/58">
                                  {item.answer}
                                </p>
                                <a
                                  href="#contact"
                                  className="inline-flex items-center gap-4 text-[0.92rem] font-semibold uppercase tracking-[-0.01em] text-black"
                                >
                                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white">
                                    <Plus size={17} strokeWidth={2.4} />
                                  </span>
                                  Get in touch
                                </a>
                              </div>
                            </div>
                          </MotionDiv>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>

        <Reveal delay={0.08} className="mt-18">
          <ScrollRuler />
        </Reveal>
      </div>
    </section>
  )
}

function BlogUpdatesSection() {
  return (
    <section className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1220px] px-4 pb-24 pt-4 text-[#121212] sm:px-8 lg:px-10 lg:pb-28">
        <Reveal>
          <div className="text-center">
            <p className="text-[0.82rem] uppercase tracking-[0.08em] text-black/62">Insights</p>
            <h2 className="title-hover mt-4 font-sans text-[clamp(2.8rem,4.8vw,4.9rem)] font-medium leading-[1.02] tracking-[-0.075em] text-black">
              Company blog & updates
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-[0.88fr_0.9fr_0.88fr]">
          <div className="grid gap-4 md:col-span-2 lg:col-span-1">
            <Reveal delay={0.04}>
              <article className="hover-float-soft rounded-[1.45rem] bg-[#151515] p-5 text-white shadow-[0_12px_24px_rgba(0,0,0,0.12)] sm:rounded-[1.6rem] sm:p-6">
                <div className="flex flex-wrap items-center gap-3 text-[0.84rem] uppercase tracking-[-0.01em] sm:gap-5 sm:text-[0.92rem]">
                  <span>{blogPosts[0].category}</span>
                  <span className="text-[#b7a587]">{blogPosts[0].date}</span>
                </div>
                <h3 className="mt-5 max-w-[14ch] text-[1.6rem] leading-[1.18] tracking-[-0.05em] text-white sm:text-[2rem]">
                  {blogPosts[0].title}
                </h3>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="hover-float overflow-hidden rounded-[1.45rem] bg-[#d7ddd8] sm:rounded-[1.6rem]">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="aspect-[0.84] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid gap-4">
            <Reveal delay={0.1}>
              <div className="hover-float overflow-hidden rounded-[1.45rem] bg-[#d7ddd8] sm:rounded-[1.6rem]">
                <img
                  src={blogPosts[1].image}
                  alt={blogPosts[1].title}
                  className="aspect-[0.9] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <article className="hover-float-soft rounded-[1.45rem] bg-white p-5 shadow-[0_10px_20px_rgba(17,17,17,0.04)] sm:rounded-[1.6rem] sm:p-6">
                <div className="flex flex-wrap items-center gap-3 text-[0.84rem] uppercase tracking-[-0.01em] sm:gap-5 sm:text-[0.92rem]">
                  <span>{blogPosts[1].category}</span>
                  <span className="text-black/36">{blogPosts[1].date}</span>
                </div>
                <h3 className="mt-5 max-w-[14ch] text-[1.55rem] leading-[1.18] tracking-[-0.05em] text-black sm:text-[1.9rem]">
                  {blogPosts[1].title}
                </h3>
              </article>
            </Reveal>
          </div>

          <div className="grid gap-4">
            <Reveal delay={0.16}>
              <article className="hover-float-soft rounded-[1.45rem] bg-[#151515] p-5 text-white shadow-[0_12px_24px_rgba(0,0,0,0.12)] sm:rounded-[1.6rem] sm:p-6">
                <div className="flex flex-wrap items-center gap-3 text-[0.84rem] uppercase tracking-[-0.01em] sm:gap-5 sm:text-[0.92rem]">
                  <span>{blogPosts[2].category}</span>
                  <span className="text-[#b7a587]">{blogPosts[2].date}</span>
                </div>
                <h3 className="mt-5 max-w-[14ch] text-[1.6rem] leading-[1.18] tracking-[-0.05em] text-white sm:text-[2rem]">
                  {blogPosts[2].title}
                </h3>
              </article>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="hover-float overflow-hidden rounded-[1.45rem] bg-[#d7ddd8] sm:rounded-[1.6rem]">
                <img
                  src={blogPosts[2].image}
                  alt={blogPosts[2].title}
                  className="aspect-[0.84] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

function ScrollRuler() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastY

      if (delta !== 0) {
        setOffset((prev) => prev - delta * 0.9)
      }

      lastY = currentY
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="faq-ruler" aria-hidden="true">
      <div className="faq-ruler-line">
        <div className="faq-ruler-track" style={{ transform: `translateX(${offset}px)` }} />
      </div>
    </div>
  )
}

function FeedbackSection() {
  return (
    <section id="feedback" className="bg-[#f7f5f0]">
      <div className="mx-auto max-w-[1220px] px-4 pt-14 sm:px-8 lg:px-10 lg:pt-16">
        <Reveal>
          <div className="border-t border-black/8 pt-6">
            <p className="text-[0.78rem] uppercase tracking-[0.08em] text-black/82">User feedbacks</p>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-[0.66fr_1.34fr]">
            <div />
            <div className="max-w-[52rem] lg:justify-self-start">
              <div className="font-sans text-[clamp(2rem,3.3vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.08em] text-black">
                <div className="text-balance">Accelerating growth, and unlocking</div>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span>new potential.</span>
                  <span className="inline-flex items-center gap-1.5">
                    {[teamMembers[0], teamMembers[1], teamMembers[2]].map((member) => (
                      <img
                        key={member.name}
                        src={member.image}
                        alt={member.name}
                        className="h-8 w-8 rounded-full border border-white object-cover shadow-[0_6px_14px_rgba(17,17,17,0.08)] sm:h-9 sm:w-9"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </span>
                  <span>Let&apos;s build your</span>
                </div>
                <div className="mt-1 text-balance">brand together.</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.08} className="-mt-8">
        <ScrollHorizontalCards items={feedbackCards} />
      </Reveal>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="bg-[#f7f5f0] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-20">
      <div className="contact-panel mx-auto max-w-[1680px] overflow-hidden rounded-[1.35rem] px-4 py-8 text-white sm:rounded-[1.8rem] sm:px-8 sm:py-10 lg:px-12 lg:py-14">
        <div className="grid gap-8 xl:grid-cols-[0.92fr_0.88fr] xl:items-center xl:gap-12">
          <Reveal className="lg:max-w-[38rem]">
            <p className="text-[0.78rem] uppercase tracking-[0.22em] text-[#d3b48c]">Get in touch</p>
            <h2 className="title-hover mt-4 max-w-[12ch] font-sans text-[clamp(2.55rem,4.2vw,4.3rem)] font-medium leading-[1.04] tracking-[-0.065em] text-white">
              Tell us about your project whether it&apos;s a website, SEO, or marketing.
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-[0.9rem] font-semibold uppercase tracking-[-0.01em] text-white">
                  <MessageCircle size={14} className="text-white/48" />
                  Talk to us
                </p>
                <p className="mt-3 max-w-[16rem] text-[0.98rem] leading-7 text-white/64">
                  Work and general inquiries
                  <br />
                  +123 456 789 00
                </p>
              </div>

              <div>
                <p className="flex items-center gap-2 text-[0.9rem] font-semibold uppercase tracking-[-0.01em] text-white">
                  <MapPin size={14} className="text-white/48" />
                  Post address
                </p>
                <p className="mt-3 max-w-[17rem] text-[0.98rem] leading-7 text-white/64">
                  541 Melville Ave, Palo Alto, CA 94301, United States
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form className="rounded-[1.2rem] bg-white p-4 text-[#121212] shadow-[0_24px_64px_rgba(0,0,0,0.22)] sm:rounded-[1.6rem] sm:p-7 lg:p-8">
              <h3 className="text-[clamp(1.8rem,2vw,2.2rem)] font-medium tracking-[-0.05em] text-black">
                Have a project in mind?
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="light-field">
                  <input type="text" placeholder="Your name" className="light-input" />
                </label>
                <label className="light-field">
                  <input type="email" placeholder="Business email" className="light-input" />
                </label>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="light-select">
                  <span className="light-field-label">Budget</span>
                  <div className="relative">
                    <select className="light-input appearance-none pr-12">
                      <option>$1000 - $5000</option>
                      <option>$5000 - $10000</option>
                      <option>$10000 - $20000</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/42"
                    />
                  </div>
                </label>

                <label className="light-select">
                  <span className="light-field-label">Service</span>
                  <div className="relative">
                    <select className="light-input appearance-none pr-12">
                      <option>Consultancy</option>
                      <option>Game design</option>
                      <option>Product design</option>
                      <option>Web design</option>
                    </select>
                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-black/42"
                    />
                  </div>
                </label>
              </div>

              <label className="mt-4 block">
                <textarea
                  rows="5"
                  placeholder="Message"
                  className="light-input min-h-[8rem] resize-none pt-5"
                />
              </label>

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex items-center gap-4 text-sm font-semibold uppercase tracking-[-0.01em] text-black"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black text-white transition duration-300 hover:-translate-y-1">
                    <Plus size={18} strokeWidth={2.4} />
                  </span>
                  LET&apos;S TALK
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0b0b0c] text-white">
      <div className="footer-radial absolute bottom-[-16%] right-[10%] h-[24rem] w-[24rem] opacity-35 sm:h-[30rem] sm:w-[30rem] lg:h-[34rem] lg:w-[34rem]" />
      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-8 sm:px-8 sm:pt-4 lg:px-10 lg:pb-14">
        <div className="relative pb-20 text-center sm:pb-24 lg:pb-30">
          <p className="footer-outro-title text-[clamp(4.1rem,17vw,9rem)] font-medium leading-[0.8] tracking-[-0.085em] text-white/56">
            Let&apos;s
          </p>
          <p className="footer-outro-sub mt-[-0.08em] text-[clamp(3.7rem,15vw,8.4rem)] font-medium leading-[0.82] tracking-[-0.085em] text-white/14">
            talk now
          </p>
          <a
            href="#contact"
            className="absolute left-1/2 top-[72%] inline-flex h-[150px] w-[150px] -translate-x-1/2 items-center justify-center text-white/76 transition duration-300 hover:-translate-y-1 sm:h-[190px] sm:w-[190px] lg:top-[76%] lg:h-[230px] lg:w-[230px]"
          >
            <FooterRotatingBadge />
            <span className="absolute text-[1.45rem] font-light tracking-normal text-white/88 sm:text-[1.7rem] lg:text-[1.9rem]">→</span>
          </a>
        </div>

        <div className="relative mt-8 grid gap-10 xl:mt-16 xl:grid-cols-[0.92fr_0.44fr_0.64fr] xl:items-start">
          <div>
            <div className="relative max-w-[30rem] pb-14 sm:pb-20">
              <p className="footer-image-word pointer-events-none absolute -bottom-5 left-0 z-0 text-[clamp(5rem,18vw,12rem)] font-medium leading-none tracking-[-0.1em] text-transparent sm:-bottom-7">
                Floka
              </p>

              <div className="hover-float relative z-10 overflow-hidden rounded-[1.7rem]">
                <img
                  src="https://floka.casethemes.net/wp-content/uploads/2025/06/home1-bg-img14-480x308.jpg"
                  alt="Floka closing visual"
                  className="aspect-[0.94] w-full object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.08)_100%)]" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-28 w-28 items-center justify-center rounded-[1.5rem] bg-white/92 sm:h-40 sm:w-40 sm:rounded-[2rem] lg:h-48 lg:w-48">
                    <span className="text-[clamp(4.6rem,12vw,12rem)] font-medium leading-none tracking-[-0.12em] text-[#121212]">
                      F
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <nav className="space-y-4 pt-0 sm:space-y-5 xl:pt-12 2xl:pt-20">
            {['About Us', 'Journal', 'Faq', 'Get In Touch', 'Careers'].map((item) => (
              <a
                key={item}
                href={item === 'Get In Touch' ? '#contact' : '#'}
                className="block text-[clamp(1.55rem,7vw,2.8rem)] leading-none tracking-[-0.06em] text-white transition duration-300 hover:-translate-y-1 hover:text-white/72"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="relative z-10 pt-0 lg:pt-15">
            <p className="max-w-[25rem] text-[1rem] leading-[1.8] text-white/46 sm:text-[1.08rem] sm:leading-[1.75]">
              At Floka, we believe furniture should be more than just functional it should tell your story. With a focus on timeless design, sustainable materials, and expert craftsmanship, we create pieces that feel personal.
            </p>

            <div className="mt-8 space-y-2 text-[1rem] font-medium leading-[1.7] text-white sm:mt-12 sm:text-[1.1rem]">
              <p>info@floka-design.com</p>
              <p>+123 (456 789 00)</p>
              <p>12/A, Boston Tower, NYC</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              {['f', 'x', 'in', 'Be'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/14 text-[0.95rem] font-semibold text-white/84 transition duration-300 hover:-translate-y-1 hover:border-white/28 hover:text-white sm:h-12 sm:w-12 sm:text-[1rem]"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/8 pt-5 text-sm text-white/34">
          <p>©2026 Powered by Robyetul Islam</p>
        </div>
      </div>
    </footer>
  )
}

function FooterRotatingBadge() {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastY

      if (delta !== 0) {
        setRotation((prev) => prev + delta * 0.2)
      }

      lastY = currentY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
      <span className="footer-rotating-text footer-rotating-text--compact" style={{ transform: `rotate(${rotation}deg)` }}>
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <defs>
            <path
              id="footer-badge-path"
              d="M 60,60 m -27,0 a 27,27 0 1,1 54,0 a 27,27 0 1,1 -54,0"
            />
          </defs>
        <text className="footer-badge-copy footer-badge-copy--compact" fill="currentColor">
          <textPath href="#footer-badge-path" startOffset="0%">
            GET IN TOUCH   •   GET IN TOUCH   •   GET IN TOUCH  •  
          </textPath>
        </text>
      </svg>
    </span>
  )
}

function MobileMenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/8 bg-black/[0.04] text-[#121212] backdrop-blur xl:hidden"
      aria-label="Toggle navigation"
    >
      {open ? <X size={20} /> : <Menu size={20} />}
    </button>
  )
}

function EnvatoFloatingButton() {
  return (
    <a
      href="https://themeforest.net/"
      target="_blank"
      rel="noreferrer"
      aria-label="Buy on Envato"
      className="fixed bottom-4 left-4 z-[95] hidden items-center gap-1.5 rounded-full bg-[#232323] px-4 py-[0.72rem] text-[0.9rem] font-bold leading-none text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-0.5 sm:inline-flex"
    >
      <span className="tracking-[-0.02em]">Buy on</span>
      <span className="inline-flex items-center gap-1 text-[#8bc34a]">
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-[0.92rem] w-[0.92rem] shrink-0 fill-current"
        >
          <path d="M17.8 2.2c-4.3.5-8 3.3-9.4 7.4-.7 2-.9 4.2-.4 6.1-1.7.6-3 2.1-3 4 0 2.4 2 4.3 4.3 4.3 2 0 3.8-1.4 4.2-3.4.1-.6.1-1.1 0-1.7 3.2-.1 5.9-1.9 7.2-4.7 1.8-4.1.8-8.9-2.9-12z" />
        </svg>
        <span className="font-extrabold tracking-[-0.05em]">envato</span>
      </span>
    </a>
  )
}

function ScrollTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-4 right-4 z-[95] inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#07124d] text-white shadow-[0_10px_24px_rgba(0,0,0,0.24)] ring-2 ring-white transition-transform duration-300 hover:-translate-y-0.5 sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
    >
      <ArrowUp size={20} strokeWidth={2.4} />
    </button>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [videoOpen, setVideoOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    let allowReveal = false
    let pageReady = document.readyState === 'complete'

    const revealIfReady = () => {
      if (allowReveal && pageReady) {
        setLoading(false)
      }
    }

    const minDelay = window.setTimeout(() => {
      allowReveal = true
      revealIfReady()
    }, 1450)

    const handleLoad = () => {
      pageReady = true
      revealIfReady()
    }

    if (!pageReady) {
      window.addEventListener('load', handleLoad)
    }

    return () => {
      window.clearTimeout(minDelay)
      window.removeEventListener('load', handleLoad)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [loading])

  useEffect(() => {
    const handleOpenReel = () => setVideoOpen(true)

    window.addEventListener('open-reel-video', handleOpenReel)
    return () => window.removeEventListener('open-reel-video', handleOpenReel)
  }, [])

  return (
    <SmoothScroll>
      <LoadingScreen loading={loading} />
      <MotionDiv
        initial={prefersReducedMotion ? false : { opacity: 0, y: 72 }}
        animate={
          loading
            ? prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 72 }
            : { opacity: 1, y: 0 }
        }
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.9,
          delay: loading ? 0 : prefersReducedMotion ? 0 : 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="min-h-screen bg-ink text-white"
      >
        <CustomCursor />
        <EnvatoFloatingButton />
        <ScrollTopButton />
        <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
        <Navbar
          links={navLinks}
          actionSlot={
            <>
              <div className="xl:hidden">
                <MobileMenuButton open={menuOpen} onClick={() => setMenuOpen((value) => !value)} />
              </div>
            </>
          }
        />

        <AnimatePresence>
          {menuOpen ? (
            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              className="fixed inset-x-3 top-20 z-40 rounded-[1.5rem] border border-black/8 bg-[rgba(249,245,241,0.96)] p-4 text-[#121212] shadow-2xl backdrop-blur-xl sm:inset-x-4 sm:top-24 sm:rounded-[2rem] sm:p-5 xl:hidden"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.id}
                    href={`#${item.id}`}
                    label={item.label}
                    mobile
                    onClick={() => setMenuOpen(false)}
                  />
                ))}
              </div>
            </MotionDiv>
          ) : null}
        </AnimatePresence>

        <main className="bg-[#f7f5f0] text-[#121212]">
          <section id="hero" className="relative overflow-hidden bg-[#f7f5f0]">
            <HeroContent />
          </section>
          <Reveal className="overflow-hidden">
            <HeroApproachSection />
          </Reveal>
          <div className="bg-ink text-white">
            <Reveal className="overflow-hidden">
              <PortfolioSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <ExpertiseSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <ReviewsStrip />
            </Reveal>
            <Reveal className="overflow-hidden">
              <ResultsSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <BrandShowcaseSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <FeedbackSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <ContactSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <ApproachSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <FunFactsSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <FAQSection />
            </Reveal>
            <Reveal className="overflow-hidden">
              <BlogUpdatesSection />
            </Reveal>
          </div>
        </main>

        <Reveal className="overflow-hidden">
          <Footer />
        </Reveal>
      </MotionDiv>
    </SmoothScroll>
  )
}

export default App
