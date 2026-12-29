import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from './Logo'
import { Tab } from './Nav'
import { Button } from './ui/Button'

const TABS = [
  { to: '/about', label: '01 ОБО МНЕ' },
  { to: '/portfolio', label: '02 ПОРТФОЛИО' },
  { to: '/gifts', label: '03 САЙТЫ-ПОДАРКИ' },
  { to: '/contacts', label: '04 КОНТАКТЫ' },
]

export const Header: React.FC = () => {
  const [adminOpen, setAdminOpen] = useState(false)
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleAdmin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'ADMIN_SECRET') {
      navigate('/admin')
      setAdminOpen(false)
      setPassword('')
    } else {
      setPassword('')
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-[60] border-b border-hairline bg-canvas/80 backdrop-blur-[12px] bg-opacity-0.9">
      <div className="container flex items-center justify-between h-[64px]">
        <Link to="/" className="flex items-center gap-2">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {TABS.map((tab) => (
            <Tab key={tab.to} to={tab.to} label={tab.label} />
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setAdminOpen(true)}>
            ADMIN // UPLOAD
          </Button>
          {adminOpen && (
            <form
              onSubmit={handleAdmin}
              className="flex items-center gap-2"
              style={{ minWidth: '150px' }}
            >
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Пароль"
                className="mono text-[11px] bg-panel-2 border border-hairline text-white px-2 py-[6px] rounded-none w-[120px] focus:outline-none focus:border-accent-green"
              />
              <Button variant="solid" size="sm" type="submit">
                Войти
              </Button>
            </form>
          )}
        </div>
      </div>
    </header>
  )
}
