import { useTheme } from './context/ThemeContext'
import { useActiveSection } from './hooks/useActiveSection'
import { NAV_ITEMS } from './data'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ReadingProgress from './components/ReadingProgress'

export default function App() {
  const { isDark } = useTheme()
  const [active, setActive] = useActiveSection(NAV_ITEMS)

  return (
    <div
      className={isDark ? 'dark' : 'light'}
      style={{
        minHeight: '100vh',
        background: isDark ? '#0A0A0E' : '#FAFAFA',
        color: isDark ? '#FFFFFF' : '#111827',
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}
    >
      <ReadingProgress />
      <Navbar active={active} setActive={setActive} />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
