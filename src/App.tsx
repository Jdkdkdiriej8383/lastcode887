import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AdminProvider, useAdmin } from './contexts/AdminContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Portfolio } from './components/Portfolio'
import { GiftSites } from './components/GiftSites'
import { Contacts } from './components/Contacts'
import { Admin } from './components/Admin'
import { Button } from './components/ui/Button'

const pages: Record<string, React.ComponentType> = {
  '/': Hero,
  '/about': About,
  '/portfolio': Portfolio,
  '/gifts': GiftSites,
  '/contacts': Contacts,
}

const Page: React.FC = () => {
  const location = useLocation()
  const Comp = pages[location.pathname] || Hero
  return <Comp />
}

export const AppInner: React.FC = () => (
  <>
    <Header />
    <main className="pt-[64px] min-h-[calc(100vh-64px)]">
      <Page />
    </main>
    <Footer />
  </>
)

// Lives inside AdminProvider so useAdmin() has context.
export const AdminShell: React.FC = () => {
  const { adminAuthed, setAdminAuthed, setAdminOpen } = useAdmin()

  // Secret shortcut: Ctrl + Shift + A opens the admin entry.
  ;(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') setAdminOpen(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })()

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppInner />} />
        <Route path="/about" element={<AppInner />} />
        <Route path="/portfolio" element={<AppInner />} />
        <Route path="/gifts" element={<AppInner />} />
        <Route path="/contacts" element={<AppInner />} />
        <Route
          path="/admin"
          element={
            <>
              {adminAuthed ? <Admin /> : <AdminLogin setAdminAuthed={setAdminAuthed} />}
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AdminProvider>
      <AdminShell />
    </AdminProvider>
  )
}

const AdminLogin: React.FC<{ setAdminAuthed: (authed: boolean) => void }> = ({
  setAdminAuthed,
}) => {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === 'ADMIN_SECRET') {
      setAdminAuthed(true)
      setError('')
    } else {
      setPassword('')
      setError('Неверный пароль')
    }
  }

  return (
    <section className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="panel hairline" style={{ maxWidth: '420px', width: '100%', padding: '0 20px' }}>
        <div className="p-8">
          <h2 className="text-white text-sm mb-1 mono tracking-widest">Вход в админку</h2>
          <p className="mono text-[10px] text-text-muted mb-6">
            Секретный пароль. Проверка на сервере при загрузке сайтов.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="mono text-[10px] text-text-muted">Пароль админа</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mono text-[11px] bg-panel-1 border border-hairline text-white px-3 py-[7px] rounded-none focus:outline-none focus:border-accent-green w-full"
              />
            </div>
            <Button variant="solid" size="sm" type="submit">
              Войти
            </Button>
            {error && <p className="mono text-[10px] text-text-secondary">{error}</p>}
          </form>
          <p className="mono text-[10px] text-text-muted mt-4">
            Секретный шорткат: <span className="text-text-secondary">Ctrl + Shift + A</span> •
            двойной клик по копирайту в футере.
          </p>
        </div>
      </div>
    </section>
  )
}
