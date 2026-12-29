import { Link, useLocation } from 'react-router-dom'

export const Tab: React.FC<{ to: string; label: string }> = ({ to, label }) => {
  const location = useLocation()
  const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
  return (
    <Link
      to={to}
      className={`mono inline-flex items-center gap-1 px-2 py-1 rounded-none transition-colors duration-150 ease-engineer ${
        active
          ? 'text-white border-b-2 border-white'
          : 'text-text-muted border-transparent hover:text-text-secondary'
      }`}
    >
      {label}
    </Link>
  )
}
