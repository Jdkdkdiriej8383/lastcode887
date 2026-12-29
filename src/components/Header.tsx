import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { Tab } from './Nav'

const TABS = [
  { to: '/about', label: '01 ОБО МНЕ' },
  { to: '/portfolio', label: '02 ПОРТФОЛИО' },
  { to: '/gifts', label: '03 САЙТЫ-ПОДАРКИ' },
  { to: '/contacts', label: '04 КОНТАКТЫ' },
]

export const Header: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 z-[60] border-b border-hairline bg-canvas/80 backdrop-blur-[12px]">
    <div className="container flex items-center justify-between h-[64px]">
      <Link to="/" className="flex items-center gap-2">
        <Logo />
      </Link>
      <nav className="hidden md:flex items-center gap-1">
        {TABS.map((tab) => (
          <Tab key={tab.to} to={tab.to} label={tab.label} />
        ))}
      </nav>
    </div>
  </header>
)
