import { useEffect, useState } from 'react'
import { api, type ProjectCard } from '../lib/api'

export const GiftSites: React.FC = () => {
  const [projects, setProjects] = useState<ProjectCard[]>([])
  const [loading, setLoading] = useState(true)
  const [statuses, setStatuses] = useState<Record<string, boolean>>({})

  useEffect(() => {
    api.getProjects().then((r) => {
      setProjects(r.ok ? (r.data || []) : [])
      setLoading(false)
    })
  }, [])

  const probe = async (subdomain: string) => {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 4000)
      await fetch(`https://${subdomain}.mrjdk.ru`, {
        method: 'HEAD',
        mode: 'no-cors',
        signal: controller.signal,
      })
      clearTimeout(timer)
      return true
    } catch {
      return false
    }
  }

  useEffect(() => {
    let mounted = true
    ;(async () => {
      for (const p of projects) {
        const online = await probe(p.subdomain)
        if (mounted) setStatuses((s) => ({ ...s, [p.subdomain]: online }))
      }
    })()
    return () => {
      mounted = false
    }
  }, [projects])

  if (loading) return <div className="mono text-text-muted">Загрузка витрины…</div>

  return (
    <section className="section border-t border-hairline" id="gifts">
      <div className="container">
        <div className="section-header">
          <span className="kicker">03 // GIFT SITES</span>
          <h2>Витрина сайтов-подарков</h2>
        </div>
        <div className="panel panel-2 hairline overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-hairline">
                <th className="mono text-[11px] text-text-muted py-4 pr-4">Поддомен</th>
                <th className="mono text-[11px] text-text-muted py-4">Название</th>
                <th className="mono text-[11px] text-text-muted py-4">Повод / Дата</th>
                <th className="mono text-[11px] text-text-muted py-4 text-right">Статус</th>
                <th className="mono text-[11px] text-text-muted py-4 text-right">Переход</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr
                  key={p.subdomain}
                  className="border-b border-hairline hover:bg-panel-3 transition-colors duration-150"
                >
                  <td className="py-4 pr-4">
                    <span className="mono text-xs text-text-secondary">
                      {p.subdomain}.mrjdk.ru
                    </span>
                    {p.public === false && (
                      <span className="ml-2 mono text-[10px] text-text-muted border border-hairline px-1 py-0">
                        приватный
                      </span>
                    )}
                  </td>
                  <td className="py-4">
                    <span className="mono text-xs text-white">{p.name}</span>
                    <p className="mono text-[10px] text-text-muted mt-1">{p.description}</p>
                  </td>
                  <td className="py-4">
                    <span className="mono text-[10px] text-text-muted">{p.occasion}</span>
                    <br />
                    <span className="mono text-[10px] text-text-muted">{p.created_at}</span>
                  </td>
                  <td className="py-4 text-right">
                    <span
                      className={`inline-flex items-center gap-1 mono text-[10px] ${
                        statuses[p.subdomain] ? 'text-accent-green' : 'text-text-muted'
                      }`}
                    >
                      <span
                        className="inline-block w-[6px] h-[6px] rounded-none"
                        style={{
                          backgroundColor: statuses[p.subdomain] ? '#85ed75' : '#565656',
                          boxShadow: statuses[p.subdomain] ? '0 0 10px #85ed75' : 'none',
                        }}
                      />
                      {statuses[p.subdomain] ? 'онлайн' : 'недоступен'}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <a
                      href={`https://${p.subdomain}.mrjdk.ru`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mono text-[11px] text-accent-green hover:text-white transition-colors duration-150"
                    >
                      Открыть →
                    </a>
                  </td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <span className="mono text-text-muted">Сайтов-подарков пока нет. Добавьте первый в админ-панели.</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
