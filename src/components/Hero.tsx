import { Link } from 'react-router-dom'
import { Portal } from './Portal'
import { Vignette } from './Vignette'
import { Button } from './ui/Button'

export const Hero: React.FC = () => (
  <section className="relative min-h-[90vh] flex flex-col justify-between border-b border-hairline" id="hero">
    <Vignette />
    {/* Atmospheric generative wireframe landscape */}
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none" aria-hidden="true">
      <svg width="100%" height="100%" preserveAspectRatio="none">
        <defs>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#131313" />
            <stop offset="100%" stopColor="#0e0e0e" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#landGrad)" />
        {/* Thin horizon line */}
        <line x1="0" y1="60%" x2="100%" y2="60%" stroke="#202020" strokeWidth="1" />
        {/* Faint vertical field lines */}
        {[1, 3, 5, 7, 9].map((i) => (
          <line
            key={i}
            x1={`${i * 10}%`}
            y1="60%"
            x2={`${i * 10}%`}
            y2="100%"
            stroke="#1a1a1a"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}
      </svg>
    </div>

    {/* Emerald portal + reflection */}
    <div className="relative z-10 flex items-center justify-center pt-20 pb-10">
      <Portal width={34} height={300} className="mx-auto" />
      <div
        className="mt-2 mx-auto w-[34px] h-[6px] bg-accent-green/20 blur-[2px] rounded-none"
        aria-hidden="true"
      />
    </div>

    <div className="relative z-10 z-10 flex items-end container px-32 pb-24">
      <div className="max-w-[620px]">
        <div className="inline-flex items-center gap-2 mb-6">
          <span
            className="inline-block w-[8px] h-[8px] bg-accent-green rounded-none animate-pulse relative"
            style={{ boxShadow: '0 0 14px #85ed75' }}
            aria-hidden="true"
          />
          <span className="mono text-text-secondary">ONLINE // VPS 201.50.101.188</span>
        </div>
        <h1 className="mb-4">mrjdk</h1>
        <p className="text-text-secondary max-w-[480px] leading-relaxed mb-8">
          Персональный портал и хаб проектов. Интерактивные веб-подарки, Telegram-боты и сервисы на поддоменах
          <span className="text-white">*.mrjdk.ru</span>. Разработка под ключ — от идеи до развёртывания на VPS.
        </p>
        <div className="flex items-center gap-3">
          <Link to="/portfolio">
            <Button variant="solid" size="sm">
              Проекты
            </Button>
          </Link>
          <Link to="/contacts">
            <Button variant="outline" size="sm">
              Контакты
            </Button>
          </Link>
        </div>
      </div>
    </div>
  </section>
)
