import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'
import useMousePosition from '../../hooks/useMousePosition'

const MotionDiv = motion.div

function CustomCursor() {
  const { x, y, hasPointer } = useMousePosition()
  const [enabled, setEnabled] = useState(false)
  const [variant, setVariant] = useState('default')

  const coreX = useSpring(0, { stiffness: 460, damping: 34, mass: 0.55 })
  const coreY = useSpring(0, { stiffness: 460, damping: 34, mass: 0.55 })
  const ringX = useSpring(0, { stiffness: 240, damping: 24, mass: 0.9 })
  const ringY = useSpring(0, { stiffness: 240, damping: 24, mass: 0.9 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const sync = () => setEnabled(media.matches)
    sync()
    media.addEventListener('change', sync)

    return () => {
      media.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    const nextX = x * window.innerWidth
    const nextY = y * window.innerHeight
    coreX.set(nextX)
    coreY.set(nextY)
    ringX.set(nextX)
    ringY.set(nextY)
  }, [coreX, coreY, ringX, ringY, x, y])

  useEffect(() => {
    const handleOver = (event) => {
      if (!(event.target instanceof Element)) return

      const cursorTarget = event.target.closest('[data-cursor]')
      if (cursorTarget) {
        setVariant(cursorTarget.getAttribute('data-cursor') || 'default')
        return
      }

      const interactiveTarget = event.target.closest(
        'a, button, [role="button"], input, textarea, select, summary, .hover-float, .hover-float-soft, .title-hover, .team-hover-card',
      )

      setVariant(interactiveTarget ? 'hover' : 'default')
    }

    const handleLeave = () => {
      setVariant('default')
    }

    window.addEventListener('mouseover', handleOver)
    window.addEventListener('mouseout', handleLeave)

    return () => {
      window.removeEventListener('mouseover', handleOver)
      window.removeEventListener('mouseout', handleLeave)
    }
  }, [])

  if (!enabled) return null

  const ringVariants = {
    default: {
      width: 34,
      height: 34,
      opacity: 0.55,
      scale: 1,
      borderColor: 'rgba(255,255,255,0.22)',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.06), 0 14px 34px rgba(0,0,0,0.16)',
    },
    hover: {
      width: 88,
      height: 88,
      opacity: 0.95,
      scale: 1,
      borderColor: 'rgba(255,255,255,0.38)',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.08), 0 22px 50px rgba(0,0,0,0.22)',
    },
    nav: {
      width: 108,
      height: 108,
      opacity: 1,
      scale: 1,
      borderColor: 'rgba(255,255,255,0.44)',
      boxShadow: '0 0 0 1px rgba(255,255,255,0.1), 0 24px 58px rgba(0,0,0,0.24)',
    },
  }

  const coreVariants = {
    default: {
      width: 10,
      height: 10,
      opacity: 1,
      scale: 1,
      backgroundColor: 'rgba(255,255,255,0.98)',
      boxShadow: '0 0 18px rgba(255,255,255,0.22)',
    },
    hover: {
      width: 18,
      height: 18,
      opacity: 1,
      scale: 1.06,
      backgroundColor: 'rgba(255,255,255,0.98)',
      boxShadow: '0 0 28px rgba(255,255,255,0.28)',
    },
    nav: {
      width: 24,
      height: 24,
      opacity: 1,
      scale: 1.08,
      backgroundColor: 'rgba(255,255,255,1)',
      boxShadow: '0 0 34px rgba(255,255,255,0.34)',
    },
  }

  return (
    <>
      <MotionDiv
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[69] hidden rounded-full border mix-blend-difference md:block"
        animate={ringVariants[variant] ?? ringVariants.default}
        transition={{ type: 'spring', stiffness: 240, damping: 24, mass: 0.9 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: hasPointer ? 1 : 0,
        }}
      >
        <div className="absolute inset-[7px] rounded-full border border-white/16 opacity-75" />
        <div className="absolute inset-[16%] rounded-full bg-white/6 blur-[10px]" />
        {variant === 'nav' ? (
          <div className="flex h-full w-full items-center justify-center text-[1rem] font-semibold text-white/92">
            view
          </div>
        ) : null}
      </MotionDiv>

      <MotionDiv
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full mix-blend-difference md:block"
        animate={coreVariants[variant] ?? coreVariants.default}
        transition={{ type: 'spring', stiffness: 320, damping: 26, mass: 0.55 }}
        style={{
          x: coreX,
          y: coreY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: hasPointer ? 1 : 0,
        }}
      >
        <div className="absolute inset-0 rounded-full bg-current" />
      </MotionDiv>
    </>
  )
}

export default CustomCursor
