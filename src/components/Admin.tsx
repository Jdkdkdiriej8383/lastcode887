import { useState, useEffect } from 'react'
import { api, type ProjectCard } from '../lib/api'
import { Button } from './ui/Button'

export const Admin: React.FC = () => {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [projects, setProjects] = useState<ProjectCard[]>([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ text: string; kind: 'ok' | 'error' } | null>(null)

  // Form state
  const [subdomain, setSubdomain] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [occasion, setOccasion] = useState('')
  const [publicFlag, setPublicFlag] = useState(true)
  const [zipFile, setZipFile] = useState<File | null>(null)

  useEffect(() => {
    api.getProjects().then((r) => {
      if (r.ok) setProjects((r.data || []) as ProjectCard[])
    })
  }, [])

  const notify = (text: string, kind: 'ok' | 'error') => {
    setMessage({ text, kind })
    setTimeout(() => setMessage(null), 4000)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'ADMIN_SECRET') {
      setAuthed(true)
      setPassword('')
      notify('Доступ разрешён', 'ok')
    } else {
      setPassword('')
      notify('Неверный пароль', 'error')
    }
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!zipFile) return notify('Выберите ZIP-архив', 'error')
    if (!/^[a-z0-9-]+$/.test(subdomain)) {
      return notify('Поддомен: только a-z, 0-9, дефис', 'error')
    }
    setLoading(true)
    const form = new FormData()
    form.append('subdomain', subdomain)
    form.append('name', name)
    form.append('description', description)
    form.append('occasion', occasion)
    form.append('public', publicFlag ? '1' : '0')
    form.append('archive', zipFile)

    const res = await api.createProject(form)
    setLoading(false)
    if (res.ok) {
      notify('Сайт-подарок загружен', 'ok')
      setSubdomain('')
      setName('')
      setDescription('')
      setOccasion('')
      setZipFile(null)
      api.getProjects().then((r: { ok: boolean; data?: unknown }) => {
        if (r.ok) setProjects((r.data || []) as ProjectCard[])
      })
    } else {
      notify(res.error || 'Ошибка загрузки', 'error')
    }
  }

  const handleDelete = async (sub: string) => {
    if (!confirm(`Удалить поддомен ${sub}.mrjdk.ru?`)) return
    const res = await api.deleteProject(sub)
    if (res.ok) {
      notify('Поддомен удалён', 'ok')
      api.getProjects().then((r: { ok: boolean; data?: unknown }) => {
        if (r.ok) setProjects((r.data || []) as ProjectCard[])
      })
    } else {
      notify(res.error || 'Ошибка удаления', 'error')
    }
  }

  if (!authed) {
    return (
      <section className="section" id="admin">
        <div className="container">
          <div className="panel hairline" style={{ maxWidth: '420px', margin: '0 auto' }}>
            <div className="p-8">
              <h2 className="text-white text-sm mb-1 mono tracking-widest">Админ-панель</h2>
              <p className="mono text-[10px] text-text-muted mb-6">
                Вход по секретному паролю. Проверка на сервере.
              </p>
              <form onSubmit={handleLogin} className="space-y-3">
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Пароль админа</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                </div>
                <Button variant="solid" size="sm" type="submit">
                  Войти
                </Button>
              </form>
              {message && (
                <p className={`mono text-[10px] mt-3 ${message.kind === 'ok' ? 'text-accent-green' : 'text-text-secondary'}`}>
                  {message.text}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section border-t border-hairline" id="admin">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-white text-sm mb-1 mono tracking-widest">Админ-панель // Загрузка поддоменов</h2>
            <p className="mono text-[10px] text-text-muted">
              Загружайте ZIP-архив статического сайта. Поддомен создаётся автоматически: <span className="text-white">subdomain.mrjdk.ru</span>
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setAuthed(false)}>
            Выйти
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <div className="panel hairline p-8 mb-8">
              <h3 className="text-white text-sm mb-6 mono tracking-widest">Загрузить новый сайт-подарок</h3>
              <form onSubmit={handleUpload} className="space-y-5">
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Имя поддомена</label>
                  <input
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value)}
                    placeholder="dr-alina"
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                  <span className="mono text-[9px] text-text-muted">a-z, 0-9, дефис → https://имя.mrjdk.ru</span>
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Название проекта</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Описание</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Дата / повод</label>
                  <input
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    placeholder="2027, Новый год"
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={publicFlag}
                      onChange={(e) => setPublicFlag(e.target.checked)}
                      className="w-[14px] h-[14px] rounded-none bg-panel-1 border border-hairline accent-accent-green"
                    />
                    Показывать в публичном портфолио
                  </label>
                  <span className="mono text-[9px] text-text-muted">Отключите, чтобы оставить подарок приватным (только по прямой ссылке)</span>
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">ZIP-архив сайта</label>
                  <input
                    type="file"
                    accept=".zip"
                    onChange={(e) => setZipFile(e.target.files?.[0] ?? null)}
                    className="mono text-[11px] text-text-muted bg-panel-1 border border-hairline px-3 py-[8px] rounded-none focus:outline-none focus:border-accent-green w-full cursor-pointer"
                  />
                  {zipFile && <span className="mono text-[9px] text-text-secondary">{zipFile.name}</span>}
                </div>
                <Button variant="solid" size="md" type="submit" disabled={loading}>
                  {loading ? 'Загрузка…' : 'Загрузить сайт-подарок'}
                </Button>
              </form>
              {message && (
                <p className={`mono text-[10px] mt-4 ${message.kind === 'ok' ? 'text-accent-green' : 'text-text-secondary'}`}>
                  {message.text}
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="panel hairline p-8">
              <h3 className="text-white text-sm mb-4 mono tracking-widest">Развёрнутые поддомены</h3>
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {projects.length === 0 ? (
                  <p className="mono text-[10px] text-text-muted">Нет развёрнутых поддоменов.</p>
                ) : (
                  projects.map((p) => (
                    <div
                      key={p.subdomain}
                      className="border-b border-hairline pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="mono text-xs text-white">{p.subdomain}.mrjdk.ru</span>
                        <span
                          className={`mono text-[9px] px-1.5 py-0.5 ${
                            p.public ? 'bg-accent-green text-black' : 'bg-panel-2 border border-hairline text-text-muted'
                          }`}
                        >
                          {p.public ? 'ПУБЛИЧНЫЙ' : 'ПРИВАТНЫЙ'}
                        </span>
                      </div>
                      <span className="mono text-[9px] text-text-muted block mb-2">{p.name}</span>
                      <div className="flex gap-2">
                        <a
                          href={`https://${p.subdomain}.mrjdk.ru`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mono text-[10px] text-accent-green hover:text-white"
                        >
                          Открыть
                        </a>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(p.subdomain)}
                          className="text-text-muted hover:text-white border-hairline"
                        >
                          Удалить
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
