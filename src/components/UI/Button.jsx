import { motion, useMotionValue, useSpring } from 'framer-motion'

const MotionButton = motion.button
const MotionAnchor = motion.a

function Button({
  as = 'button',
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 180, damping: 14, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 180, damping: 14, mass: 0.25 })

  const variants = {
    primary:
      'bg-accent text-[#021017] hover:bg-[#72ffd9] border-accent shadow-[0_14px_50px_rgba(45,246,197,0.2)]',
    secondary: 'bg-white text-[#08101c] border-white hover:bg-[#dfe7f2]',
    ghost: 'bg-white/6 text-white border-white/12 hover:bg-white/12',
    lightPill: 'bg-white text-[#121212] border-black/10 hover:bg-[#121212] hover:text-white',
    darkPill: 'bg-[#1b1b1b] text-white border-[#1b1b1b] hover:bg-black',
    softDark: 'bg-black/20 text-white border-white/10 hover:bg-black/30',
  }

  const sizes = {
    sm: 'px-4 py-2 text-[0.82rem]',
    md: 'px-6 py-3 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  const sharedProps = {
    style: { x: springX, y: springY },
    onPointerMove: (event) => {
      const bounds = event.currentTarget.getBoundingClientRect()
      const mx = event.clientX - bounds.left - bounds.width / 2
      const my = event.clientY - bounds.top - bounds.height / 2
      x.set(mx * 0.14)
      y.set(my * 0.14)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
    className: `ui-button inline-flex items-center justify-center gap-2 rounded-full border font-medium transition duration-300 hover:scale-[1.02] ${sizes[size]} ${variants[variant]} ${className}`,
    ...props,
  }

  if (as === 'a') {
    return <MotionAnchor {...sharedProps}>{children}</MotionAnchor>
  }

  return (
    <MotionButton type={type} {...sharedProps}>
      {children}
    </MotionButton>
  )
}

export default Button
