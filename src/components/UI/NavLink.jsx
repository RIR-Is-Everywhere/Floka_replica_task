function NavLink({
  href,
  label,
  active = false,
  mobile = false,
  onClick,
  className = '',
}) {
  if (mobile) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`rounded-2xl px-4 py-3 text-black/72 transition hover:bg-black/[0.04] hover:text-black ${className}`}
      >
        {label}
      </a>
    )
  }

  return (
    <a
      href={href}
      onClick={onClick}
      data-cursor="nav"
      className={`nav-animated group relative py-2 text-[1.02rem] transition ${
        active ? 'text-[#121212]' : 'text-black/76 hover:text-black'
      } ${className}`}
    >
      <span>{label}</span>
      <span
        className={`pointer-events-none absolute inset-x-0 -bottom-0.5 h-px bg-[#121212] transition duration-300 ${
          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        }`}
      />
    </a>
  )
}

export default NavLink
