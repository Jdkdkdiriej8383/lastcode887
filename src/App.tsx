import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Portfolio } from './components/Portfolio'
import { GiftSites } from './components/GiftSites'
import { Contacts } from './components/Contacts'
import { Admin } from './components/Admin'

const pages: Record<string, React.ComponentType> = {
  '/': Hero,
  '/about': About,
  '/portfolio': Portfolio,
  '/gifts': GiftSites,
  '/contacts': Contacts,
  '/admin': Admin,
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppInner />} />
        <Route path="/about" element={<AppInner />} />
        <Route path="/portfolio" element={<AppInner />} />
        <Route path="/gifts" element={<AppInner />} />
        <Route path="/contacts" element={<AppInner />} />
        <Route path="/admin" element={<AppInner />} />
      </Routes>
    </BrowserRouter>
  )
}
