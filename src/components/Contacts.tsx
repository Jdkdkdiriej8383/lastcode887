import { useState } from 'react'
import { Button } from './ui/Button'

const CopyIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="1" width="10" height="10" rx="0" />
    <path d="M4 4h6v6H4z" />
  </svg>
)

const MailIcon: React.FC = () => (
  <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M1 1L8 6L15 1M1 11L8 6L15 11" />
    <path d="M1 1L1 11M15 1L15 11" />
  </svg>
)

const GHIcon: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.52 2.28 6.53 5.47 7.59.4.07.55-.17.55-.38v-2.1c-2.21.49-2.68-1.05-2.68-1.05-.36-.92-.89-1.16-.89-1.16-.73-.5.06-.49.06-.49.81.06 1.24 0.84 1.24 0.84.71 1.25 1.89 0.89 2.35 0.89 1.06 0 1.99-0.68 2.34-1.73-1.77-0.2-3.64-0.89-3.64-3.95 0-0.87 0.31-1.58 0.82-2.15-0.08-0.2-0.36-1.02 0.08-2.12 0 0 0.67-0.21 2.2 0.82a6 6 0 0 1 1.62-0.55c0.45-0.05 0.92-0.08 1.39-0.08 0.46 0 0.92 0.03 1.38 0.08a6 6 0 0 1 1.62 0.55c1.53-1.03 2.2-0.82 2.2-0.82 0.44 1.1 0.16 1.92 0.08 2.12 0.51 0.57 0.82 1.28 0.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54 0.72.54 1.47v2.15c0 0.21 0.15 0.46 0.55 0.38C13.72 14.53 16 11.53 16 8c0-4.42-3.58-8-8-8" />
  </svg>
)

type Contact = {
  label: string
  value: string
  href: string
  icon: React.ReactNode
}

const contacts: Contact[] = [
  {
    label: 'Telegram',
    value: '@Jdkdkdiriej8383',
    href: 'https://t.me/Jdkdkdiriej8383',
    icon: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M5.33 15.66c0.42 0 0.84-0.17 1.13-0.5l2.63-2.53 1.78 1.78c0.14 0.14 0.33 0.22 0.53 0.22s0.39-0.07 0.53-0.22l4.25-4.25c0.28-0.28 0.44-0.66 0.44-1.06v-2.83c0-0.4-0.16-0.78-0.44-1.06L9.88 2.22c-0.28-0.28-0.66-0.44-1.06-0.44s-0.78 0.16-1.06 0.44L3.92 5.12c-0.56 0.56-0.89 1.31-0.89 2.12v2.83c0 0.81 0.33 1.56 0.89 2.12l1.52 1.52c0.29 0.33 0.71 0.5 1.13 0.5z" /></svg>,
  },
  {
    label: 'GitHub',
    value: 'Jdkdkdiriej8383',
    href: 'https://github.com/Jdkdkdiriej8383',
    icon: <GHIcon />,
  },
  {
    label: 'Email',
    value: 'mrjdk@mail.ru',
    href: 'mailto:mrjdk@mail.ru',
    icon: <MailIcon />,
  },
]

export const Contacts: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const [formStatus, setFormStatus] = useState<'idle' | 'ok' | 'error'>('idle')

  const copy = (value: string) => {
    navigator.clipboard.writeText(value)
    setCopied(value)
    setTimeout(() => setCopied(null), 1500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.currentTarget as HTMLFormElement
    const data = Object.fromEntries(new FormData(form))
    setSending(true)
    setFormStatus('idle')
    try {
      const res = await fetch('./api.php?action=contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      setSending(false)
      if (res.ok && json.ok) {
        setFormStatus('ok')
        ;(e.currentTarget as HTMLFormElement).reset()
      } else {
        setFormStatus('error')
      }
    } catch {
      setSending(false)
      setFormStatus('error')
    }
  }

  return (
    <section className="section border-t border-hairline" id="contacts">
      <div className="container">
        <div className="section-header">
          <span className="kicker">04 // CONTACTS</span>
          <h2>Контакты</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <div className="panel hairline p-8">
              <p className="text-text-secondary leading-relaxed mb-6">
                Быстрая связь. Кликните по каналу, чтобы перейти, или скопируйте метку.
              </p>
              <div className="space-y-5">
                {contacts.map((c) => (
                  <div key={c.label} className="border-b border-hairline pb-5 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-text-muted">{c.icon}</span>
                        <span className="mono text-xs text-text-secondary">{c.label}</span>
                      </div>
                      {copied === c.value && (
                        <span className="mono text-[10px] text-accent-green">скопировано</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={c.href}
                        target={c.href.startsWith('mailto') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        className="mono text-[11px] text-white hover:text-accent-green transition-colors duration-150 underline underline-offset-2"
                      >
                        {c.value}
                      </a>
                      <button
                        type="button"
                        onClick={() => copy(c.value)}
                        className="mono border border-current text-current px-2 py-[7px] rounded-none transition-colors duration-150 hover:bg-white hover:text-black"
                        aria-label={`Скопировать ${c.value}`}
                      >
                        <CopyIcon />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="panel hairline p-8">
              <h3 className="text-white text-sm mb-4 mono tracking-widest">Быстрая заявка</h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="mono text-[10px] text-text-muted">Имя</label>
                    <input
                      name="name"
                      required
                      className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[7px] rounded-none focus:outline-none focus:border-accent-green w-full"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="mono text-[10px] text-text-muted">Telegram</label>
                    <input
                      name="telegram"
                      required
                      className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[7px] rounded-none focus:outline-none focus:border-accent-green w-full"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="mono text-[10px] text-text-muted">Сообщение</label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[7px] rounded-none focus:outline-none focus:border-accent-green w-full"
                  />
                </div>
                <Button variant="solid" size="sm" type="submit" disabled={sending}>
                  {sending ? 'ОТПРАВКА…' : 'ОТПРАВИТЬ ЗАЯВКУ'}
                </Button>
                {formStatus === 'ok' && (
                  <p className="mono text-[10px] text-accent-green">ЗАЯВКА ОТПРАВЛЕНА</p>
                )}
                {formStatus === 'error' && (
                  <p className="mono text-[10px] text-text-secondary">Ошибка отправки. Повторите попытку.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
