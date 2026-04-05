import { createElement } from 'react'

function Card({ as = 'div', children, className = '', variant = 'glass', padding = 'md', rounded = 'xl', ...props }) {
  const variants = {
    light: 'border border-black/6 bg-white text-[#121212] shadow-[0_18px_40px_rgba(17,17,17,0.04)]',
    glass: 'border border-white/10 bg-white/[0.04] text-white backdrop-blur-xl',
    dark: 'border border-white/10 bg-black/20 text-white',
    darkSolid: 'border border-white/10 bg-[#111111] text-white',
    soft: 'border border-white/8 bg-white/[0.03] text-white backdrop-blur-xl',
    bare: '',
  }

  const paddings = {
    none: '',
    sm: 'p-5',
    md: 'p-6',
    lg: 'p-7',
    xl: 'p-8',
  }

  const radii = {
    lg: 'rounded-[1.5rem]',
    xl: 'rounded-[2rem]',
    xxl: 'rounded-[2.5rem]',
  }

  return createElement(
    as,
    {
      className: `${radii[rounded]} ${paddings[padding]} ${variants[variant]} ${className}`,
      ...props,
    },
    children,
  )
}

export default Card
