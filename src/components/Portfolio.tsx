type Project = {
  id: string
  title: string
  subtitle: string
  desc: string
  link: string
  linkLabel: string
  tech: string[]
  status: 'online' | 'planned'
  wireframe: React.ReactNode
}

const PROJECTS: Project[] = [
  {
    id: 'ny2027',
    title: 'Новогодний сайт-подарок 2027',
    subtitle: 'ny2027girl.ru',
    desc:
      'Интерактивный новогодний портал: персональные плейлисты, анимированная ёлка, автономный PHP API и Telegram WebApp админка для управления подарком.',
    link: 'https://ny2027girl.ru',
    linkLabel: 'Открыть подарок →',
    tech: ['React', 'TypeScript', 'PHP', 'Telegram WebApp'],
    status: 'online',
    wireframe: (
      <svg width="100%" height="140" viewBox="0 0 220 140" fill="none">
        <rect width="220" height="140" fill="#131313" stroke="#202020" strokeWidth="1" />
        <line x1="40" y1="30" x2="180" y2="30" stroke="#2a2a2a" strokeWidth="1" />
        <line x1="40" y1="70" x2="180" y2="70" stroke="#2a2a2a" strokeWidth="1" />
        <line x1="40" y1="110" x2="180" y2="110" stroke="#2a2a2a" strokeWidth="1" />
        <circle cx="110" cy="50" r="26" fill="none" stroke="#85ed75" strokeWidth="1.5" />
        <path d="M 110 24 L 110 76" stroke="#85ed75" strokeWidth="1" opacity="0.5" />
        <rect x="94" y="94" width="32" height="14" fill="none" stroke="#2a2a2a" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: 'ratusha',
    title: 'TownRatushaBot «Ратуша»',
    subtitle: '@TownRatushaBot',
    desc:
      'Telegram-бот на Python: aiogram 3, FastAPI, SQLAlchemy, планировщик аукционов и штрафов. Автономный сервис с веб-хуками и админ-панелью.',
    link: 'https://t.me/TownRatushaBot',
    linkLabel: 'Перейти к боту →',
    tech: ['Python', 'aiogram 3', 'FastAPI', 'SQLAlchemy'],
    status: 'online',
    wireframe: (
      <svg width="100%" height="140" viewBox="0 0 220 140" fill="none">
        <rect width="220" height="140" fill="#131313" stroke="#202020" strokeWidth="1" />
        <line x1="30" y1="40" x2="190" y2="40" stroke="#2a2a2a" strokeWidth="1" />
        <line x1="30" y1="80" x2="190" y2="80" stroke="#2a2a2a" strokeWidth="1" />
        <line x1="30" y1="120" x2="190" y2="120" stroke="#2a2a2a" strokeWidth="1" />
        <rect x="40" y="50" width="28" height="28" fill="none" stroke="#85ed75" strokeWidth="1.5" />
        <rect x="94" y="50" width="28" height="28" fill="none" stroke="#2a2a2a" strokeWidth="1" />
        <rect x="148" y="50" width="28" height="28" fill="none" stroke="#2a2a2a" strokeWidth="1" />
        <path d="M 54 40 L 54 78 M 108 40 L 108 78 M 162 40 L 162 78" stroke="#2a2a2a" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
  },
  {
    id: 'slot1',
    title: 'Будущий коммерческий проект',
    subtitle: 'Слот под заказ',
    desc: 'Готов к разработке под ключ: интерфейс, бэкенд, развёртывание на поддомене *.mrjdk.ru.',
    link: '/contacts',
    linkLabel: 'Обсудить заказ →',
    tech: ['React', 'TypeScript', 'Node/PHP'],
    status: 'planned',
    wireframe: (
      <svg width="100%" height="140" viewBox="0 0 220 140" fill="none">
        <rect width="220" height="140" fill="#101010" stroke="#202020" strokeWidth="1" />
        <line x1="30" y1="50" x2="190" y2="50" stroke="#1a1a1a" strokeWidth="1" />
        <line x1="30" y1="90" x2="190" y2="90" stroke="#1a1a1a" strokeWidth="1" />
        <path d="M 60 60 Q 110 40 160 60" fill="none" stroke="#1a1a1a" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 'slot2',
    title: 'Пет-проект / исследование',
    subtitle: 'Открытый слот',
    desc: 'Экспериментальный интерфейс или генеративная графика. Добавьте свой проект через админ-панель.',
    link: '/admin',
    linkLabel: 'Добавить проект →',
    tech: ['TypeScript', 'Canvas/SVG'],
    status: 'planned',
    wireframe: (
      <svg width="100%" height="140" viewBox="0 0 220 140" fill="none">
        <rect width="220" height="140" fill="#101010" stroke="#202020" strokeWidth="1" />
        <circle cx="110" cy="70" r="40" fill="none" stroke="#1a1a1a" strokeWidth="1" opacity="0.5" />
        <line x1="70" y1="70" x2="150" y2="70" stroke="#1a1a1a" strokeWidth="1" opacity="0.5" />
        <line x1="110" y1="30" x2="110" y2="110" stroke="#1a1a1a" strokeWidth="1" opacity="0.5" />
      </svg>
    ),
  },
]

export const Portfolio: React.FC = () => (
  <section className="section border-t border-hairline" id="portfolio">
    <div className="container">
      <div className="section-header">
        <span className="kicker">02 // PORTFOLIO</span>
        <h2>Портфолио проектов</h2>
      </div>

      {/* Acid yellow manifesto block */}
      <div className="acid-block p-8 mb-12 border border-black">
        <p className="mono text-[13px] leading-relaxed font-sans">
          Prinzip разработки: никаких скруглений, никаких эмодзи, только волосные линии, острые инженерные панели и
          прозрачная иерархия через размер и прозрачность. Каждый сайт-подарок — автономный узел на собственном поддомене,
          развёрнутый в один клик из админ-панели.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <div
            key={p.id}
            className={`panel hairline overflow-hidden ${p.status === 'planned' ? 'opacity-60' : ''}`}
          >
            <div className="relative h-[200px] bg-panel-1 border-b border-hairline">
              {p.wireframe}
              <span
                className={`absolute top-3 left-3 mono text-[10px] px-1.5 py-0.5 ${
                  p.status === 'online'
                    ? 'bg-accent-green text-black'
                    : 'bg-panel-2 border border-hairline text-text-muted'
                }`}
              >
                {p.status === 'online' ? 'ONLINE' : 'PLANNED'}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-white text-sm mb-1">{p.title}</h3>
              <span className="mono text-[11px] text-text-muted block mb-3">{p.subtitle}</span>
              <p className="text-text-secondary text-xs leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="mono text-[10px] text-text-muted border border-hairline bg-panel-1 px-1.5 py-0.5 rounded-none"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mono text-[11px] text-accent-green hover:text-white transition-colors duration-150"
              >
                {p.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)
