export const About: React.FC = () => {
  const stack = [
    { name: 'React', used: 'UI / SPA' },
    { name: 'TypeScript', used: 'Типобезопасность' },
    { name: 'Python', used: 'Telegram-боты (aiogram 3)' },
    { name: 'PHP', used: 'API, формы, админка' },
    { name: 'Linux / VPS', used: 'Nginx, развёртывание' },
    { name: 'FastAPI', used: 'Бэкенд «Ратуши»' },
    { name: 'SQLAlchemy', used: 'ORM, планировщик' },
    { name: 'Telegram WebApp', used: 'Админ-панели ботов' },
  ]

  const metrics = [
    { label: 'САЙТОВ-ПОДАРКОВ', value: '03', domain: '*.mrjdk.ru' },
    { label: 'ТЕЛЕГРАМ-БОТОВ', value: '02', domain: 'aiogram / FastAPI' },
    { label: 'VPS-УЗЛОВ', value: '01', domain: '201.50.101.188' },
    { label: 'ПРИНЦИПОВ', value: '01', domain: 'Открытый код' },
  ]

  return (
    <section className="section border-t border-hairline" id="about">
      <div className="container">
        <div className="section-header">
          <span className="kicker">01 // ABOUT</span>
          <h2>Обо мне</h2>
        </div>
        <div className="panel panel-2 hairline-y overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            <div className="lg:col-span-7 border-r border-hairline p-8">
              <p className="text-text-secondary leading-relaxed mb-6">
                Денис. Создаю интерактивные веб-подарки, Telegram-сервисы и высоконагруженные узлы
                под личным брендом <span className="text-white">MRJDK</span>. Все проекты разворачиваются на
                собственном VPS <span className="text-text-secondary">201.50.101.188</span> под доменами
                <span className="text-text-secondary">mrjdk.ru</span> и поддоменами <span className="text-text-secondary">*.mrjdk.ru</span>.
              </p>
              <p className="text-text-secondary leading-relaxed mb-6">
                Подход: строгая типизация, автономные бэкенды, минимум зависимостей, инженерная точность интерфейса —
                острые углы, волосные линии, никаких дешёвых эмодзи и скруглений.
              </p>
              <h3 className="text-white text-sm mb-3 mono tracking-widest">Стек технологий</h3>
              <div className="flex flex-wrap gap-2">
                {stack.map((s) => (
                  <span
                    key={s.name}
                    className="mono text-[11px] text-text-muted border border-hairline bg-panel-1 px-2 py-1 rounded-none"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 border-l-0 p-8">
              <h3 className="text-white text-sm mb-4 mono tracking-widest">Живые метрики</h3>
              <div className="space-y-4">
                {metrics.map((m) => (
                  <div key={m.label} className="border-b border-hairline pb-3 last:border-b-0 last:pb-0">
                    <div className="flex justify-between mb-1">
                      <span className="mono text-text-muted">{m.label}</span>
                      <span className="mono text-white">{m.value}</span>
                    </div>
                    <span className="mono text-[11px] text-text-secondary">{m.domain}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-hairline">
                <span className="mono text-[11px] text-accent-green">Статус системы:</span>
                <span className="ml-2 mono text-[11px] text-text-secondary">Все узлы в норме</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
