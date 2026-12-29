import { Link } from 'react-router-dom'
import { Portal } from './Portal'
import { Vignette } from './Vignette'
import { Button } from './ui/Button'

const TELEMETRY = [
  { label: 'УЗЕЛ', value: 'VPS 201.50.101.188' },
  { label: 'СТАТУС', value: 'ONLINE' },
  { label: 'БИЛД', value: '1.0.0' },
]

const HERO_WIDTH = 1200
const HERO_HEIGHT = 640

export const Hero: React.FC = () => {

  // Deterministic particle field (emerald + icy), denser toward the right,
  // left-bottom kept clean for the text block.
  const particles: { x: number; y: number; r: number; c: string; o: number }[] = []
  let counter = 13
  const rnd = () => {
    const x = Math.sin(counter++) * 10000
    return x - Math.floor(x)
  }
  for (let i = 0; i < 420; i++) {
    const x = rnd() * HERO_WIDTH
    const y = rnd() * HERO_HEIGHT
    // density increases toward right; bottom-left suppression for readability
    const rightBias = x / HERO_WIDTH
    const bottomLeftPenalty = (1 - x / HERO_WIDTH) * (y / HERO_HEIGHT)
    if (rnd() > 0.35 + rightBias * 0.35 - bottomLeftPenalty * 0.4) continue
    const isEmerald = rnd() > 0.55
    particles.push({
      x,
      y,
      r: rnd() * 1.4 + 0.6,
      c: isEmerald ? '#85ed75' : '#e7fdf5',
      o: 0.12 + rnd() * 0.45,
    })
  }

  return (
    <section className="relative min-h-[640px] border-b border-hairline" id="hero">
      <Vignette />
      {/* Perspective coordinate grid (#181818) */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <svg width="100%" height="100%" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#181818" strokeWidth="1" />
            </pattern>
            <linearGradient id="heroFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e0e0e" stopOpacity="0" />
              <stop offset="60%" stopColor="#0e0e0e" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0e0e0e" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="edgeFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0e0e0e" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0e0e0e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#heroFade)" />
          <rect width="100%" height="100%" fill="url(#edgeFade)" />
          {/* Particle field */}
          <g>
            {particles.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill={p.c}
                fillOpacity={p.o}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Central portal + reflection */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
        <Portal width={44} height={340} className="mx-auto" />
        <div
          className="mt-3 mx-auto w-[44px] h-[10px] bg-accent-green/25 blur-[3px] rounded-none"
          aria-hidden="true"
        />
      </div>

      {/* Live telemetry edges */}
      <div className="absolute top-8 left-8 z-20">
        <div className="space-y-2">
          {TELEMETRY.map((t, _) => (
            <div key={t.label} className="flex items-center gap-2">
              <span
                className="inline-block w-[6px] h-[6px] bg-accent-green rounded-none"
                style={{ boxShadow: '0 0 10px #85ed75' }}
                aria-hidden="true"
              />
              <span className="mono text-[10px] text-text-muted">{t.label}</span>
              <span className="ml-1 mono text-[10px] text-text-secondary">{t.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 flex items-end container px-20 pb-20 pt-24">
        <div className="max-w-[620px]">
          <span className="mono text-[12px] text-text-secondary tracking-widest uppercase mb-6 block">
            00 // ПРЯМОЙ ЭФИР
          </span>
          <h1 className="mb-6">mrjdk</h1>
          <p className="text-text-secondary max-w-[480px] leading-relaxed mb-10">
            Персональный портал и хаб проектов. Интерактивные веб-подарки, Telegram-боты и сервисы на
            поддоменах <span className="text-white">*.mrjdk.ru</span>. Разработка под ключ — от идеи до
            развёртывания на VPS.
          </p>
          <div className="flex items-center gap-3">
            <Link to="/portfolio">
              <Button variant="solid" size="sm" className="h-[28px] px-2 py-0 min-w-[110px]">
                Проекты
              </Button>
            </Link>
            <Link to="/contacts">
              <Button variant="outline" size="sm" className="h-[28px] px-2 py-0 min-w-[110px]">
                Контакты
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
