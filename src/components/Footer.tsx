import { Link } from 'react-router-dom'
import { Button } from './ui/Button'
import { DotMatrix } from './DotMatrix'
import { useAdmin } from '../contexts/AdminContext'

const links = [
  { label: 'Портфолио', to: '/portfolio' },
  { label: 'Сайты-подарки', to: '/gifts' },
  { label: 'Контакты', to: '/contacts' },
  { label: 'Админ загрузки', to: '/admin' },
]

export const Footer: React.FC = () => {
  const { setAdminOpen } = useAdmin()

  const handleCopyrightDblClick = () => {
    setAdminOpen(true)
  }

  return (
    <footer className="border-t border-hairline bg-[#191919]">
      <div
        className="container relative"
        style={{ maxWidth: '1400px', padding: '80px 40px 40px' }}
      >
        {/* Dot-matrix artwork field */}
        <div
          className="relative -z-10 opacity-60 pointer-events-none"
          aria-hidden="true"
        >
          <DotMatrix lines={['Создаём цифровые миры', 'и веб-подарки']} />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="flex flex-col gap-8 w-full md:w-[360px]">
            <span
              className="mono text-[10px] text-text-muted tracking-widest select-none"
              onDoubleClick={handleCopyrightDblClick}
              title="Двойной клик — вход в админку"
            >
              MRJDK
            </span>
            <Button variant="solid" size="md" className="h-[28px] px-2 py-0 min-w-[150px]">
              Написать в Telegram
            </Button>
          </div>
          <div className="flex gap-16 w-full md:w-auto min-w-[260px]">
            <div className="flex flex-col gap-4">
              <h3 className="mono text-[11px] text-text-muted tracking-widest mb-2">Разделы</h3>
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="mono text-xs text-text-secondary hover:text-accent-green transition-colors duration-150 block"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
