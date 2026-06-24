import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember'
const variants = {
  primary: 'bg-ember text-white shadow-[0_0_0_0_rgba(232,68,42,0.45)] hover:bg-[#C93518] hover:shadow-[0_10px_28px_-8px_rgba(232,68,42,0.55)]',
  secondary:
    'border-[1.5px] border-[#C9C2B0] bg-white text-[#2A2620] hover:border-ember hover:text-ember hover:shadow-[0_10px_28px_-12px_rgba(23,21,15,0.35)]',
  dark: 'bg-graphite text-cream hover:bg-black hover:shadow-[0_10px_28px_-12px_rgba(23,21,15,0.5)]',
  light: 'bg-white text-ember hover:bg-cream hover:shadow-[0_10px_28px_-12px_rgba(23,21,15,0.35)]',
}
const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-[15.5px]',
}

export default function Button({ as, to, href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (as === 'link' && to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  )
}
