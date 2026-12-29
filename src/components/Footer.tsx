import { Link } from 'react-router-dom'
import { Button } from './ui/Button'

export const Footer: React.FC = () => {
  const rows = 12
  const cols = 24
  const dots: number[][] = []
  for (let r = 0; r < rows; r++) {
    dots[r] = []
    for (let c = 0; c < cols; c++) {
      dots[r].push(Math.random() > 0.72 ? 1 : 0)
    }
  }

  const links = [
    { label: 'Портфолио', to: '/portfolio' },
    { label: 'Сайты-подарки', to: '/gifts' },
    { label: 'Контакты', to: '/contacts' },
    { label: 'Админ загрузки', to: '/admin' },
  ]

  return (
    <footer className="border-t border-hairline bg-[#191919]">
      <div className="container py-16 relative overflow-hidden">
        {/* Dot-matrix canvas background */}
        <div className="absolute inset-0 -z-10 opacity-10 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%">
            {dots.map((row, r) =>
              row.map((filled, c) =>
                filled ? (
                  <circle
                    key={`${r}-${c}`}
                    cx={`${(c / (cols - 1)) * 100}%`}
                    cy={`${(r / (rows - 1)) * 100}%`}
                    r="1.2"
                    fill="#ffffff"
                  />
                ) : null
              )
            )}
          </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7">
            <h2 className="text-[20px] md:text-[32px] mb-6 leading-tight">
              Создаём цифровые миры и веб-подарки
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed max-w-[460px] mb-8">
              Персональный портал MRJDK на домене mrjdk.ru. Хаб проектов, Telegram-боты и авто-
              развёртывание сайтов-подарков на поддоменах *.mrjdk.ru через встроенную админ-панель.
            </p>
            <div className="flex gap-3">
              <a href="https://t.me/mrjdk" target="_blank" rel="noopener noreferrer">
                <Button variant="solid" size="md">
                  Написать в Telegram
                </Button>
              </a>
              <a href="https://github.com/Jdkdkdiriej8383" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="md">
                  GitHub
                </Button>
              </a>
            </div>
          </div>
          <div className="md:col-span-5 border-l border-hairline pl-8 md:pl-0 md:pt-0 pt-8">
            <h3 className="mono text-[11px] text-text-muted tracking-widest mb-6">Разделы</h3>
            <div className="space-y-3">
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
            <div className="mt-8 pt-6 border-t border-hairline">
              <span className="mono text-[10px] text-text-muted">MRJDK</span>
              <span className="ml-2 mono text-[10px] text-text-muted">201.50.101.188</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
