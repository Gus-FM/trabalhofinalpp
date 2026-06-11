import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Search, Bell, Heart, Menu, X, Sun, Moon, ShoppingBag,
  ChevronDown, Droplets, Sparkles, Wind, Leaf, Zap,
  FlameKindling, Package, Layers, Wand2, ArrowRight,
  Smartphone, Headphones, Briefcase, Tablet, Tv
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDarkMode } from '../../hooks/useDarkMode'

// ─── Mega Menu Data ──────────────────────────────────────────────────────────
const megaMenuData = {
  categorias: [
    { label: 'Computador', to: '/search?category=computador', icon: Droplets },
    { label: 'periféricos', to: '/search?category=perifericos', icon: Sparkles },
    { label: 'console', to: '/search?category=console', icon: Wand2 },
    { label: 'Peças', to: '/search?category=peças', icon: FlameKindling },
    { label: 'Monitor', to: '/search?category=monitor', icon: Package },
    { label: 'Celular', to: '/search?category=celular', icon: Smartphone },
    { label: 'Áudio', to: '/search?category=audio', icon: Headphones },
    { label: 'Escritório', to: '/search?category=escritorio', icon: Briefcase },
    { label: 'Projetores', to: '/search?category=projetores', icon: Tv },
    { label: 'Tablets / iPads', to: '/search?category=tablets', icon: Tablet },
    { label: 'TVs', to: '/search?category=tvs', icon: Tv },
  ],
  necessidades: [
    { label: 'Processador', to: '/search?need=processador' },
    { label: 'Placa mãe', to: '/search?need=placamae' },
    { label: 'placa de vídeo', to: '/search?need=placadevideo' },
  ],
}

const otherNavLinks = [
  { label: 'Comparar', to: '/search?mode=compare' },
  { label: 'Ofertas', to: '/search?sort=discount' },
]

// ─── Mega Menu Panel ─────────────────────────────────────────────────────────
function MegaMenu({ onClose }) {
  const { categorias, necessidades } = megaMenuData

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-full left-0 right-0 z-50"
      onMouseLeave={onClose}
    >
      {/* Thin accent line at top */}
      <div className="h-0.5 bg-gradient-to-r from-brand-300 via-brand-200 to-transparent" />

      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 gap-10">

            {/* ── Coluna 1: Categorias ── */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-5">
                Categorias
              </p>
              <ul className="space-y-1">
                {categorias.map(({ label, to, icon: Icon }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      onClick={onClose}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-brand-50 dark:hover:bg-gray-800 transition-all duration-150"
                    >
                      <span className="w-7 h-7 rounded-lg bg-brand-100 dark:bg-gray-700 flex items-center justify-center shrink-0 group-hover:bg-brand-300 group-hover:text-white transition-all duration-150">
                        <Icon size={13} className="text-brand-400 group-hover:text-white" />
                      </span>
                      <span className="text-sm text-gray-700 dark:text-gray-200 group-hover:text-brand-400 font-medium transition-colors duration-150">
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Coluna 2: Necessidades ── */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-5">
                Necessidades
              </p>
              <ul className="space-y-1">
                {necessidades.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      onClick={onClose}
                      className="group flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-brand-50 dark:hover:bg-gray-800 transition-all duration-150"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600 group-hover:bg-brand-300 transition-colors duration-150 shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-200 group-hover:text-brand-400 font-medium transition-colors duration-150">
                        {label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileCategOpen, setMobileCategOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useDarkMode()
  const navigate = useNavigate()
  const location = useLocation()
  const megaRef = useRef(null)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMegaOpen(false)
  }, [location.pathname])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  // Delay-based hover to avoid flicker
  const handleMouseEnter = () => {
    clearTimeout(closeTimer.current)
    setMegaOpen(true)
  }
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 120)
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
        ? 'glass shadow-card border-b border-white/30 dark:border-gray-800'
        : 'bg-surface dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center h-16 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center shadow-soft">
              <ShoppingBag size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl text-gray-900 dark:text-white">
              Price<span className="gradient-text">ly</span>
            </span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center gap-1 ml-2">

            {/* Categorias – mega menu trigger */}
            <div
              ref={megaRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="relative"
            >
              <button
                className={`btn-ghost text-sm flex items-center gap-1.5 transition-colors ${megaOpen ? 'text-brand-400 bg-brand-100 dark:bg-gray-800' : ''
                  }`}
              >
                Categorias
                <motion.span
                  animate={{ rotate: megaOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={14} />
                </motion.span>
              </button>

              {/* Mega menu portal */}
              <AnimatePresence>
                {megaOpen && (
                  <div
                    className="fixed left-0 right-0"
                    style={{ top: megaRef.current ? megaRef.current.closest('header').offsetHeight + megaRef.current.closest('header').offsetTop : 64 }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <MegaMenu onClose={() => setMegaOpen(false)} />
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Other links */}
            {otherNavLinks.map(l => (
              <Link key={l.to} to={l.to} className="btn-ghost text-sm">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Search bar – desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-4">
            <div className="relative w-full">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Pesquise no Pricely…"
                className="input-base pl-9 pr-4 py-2.5 text-sm"
              />
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto">
            <button
              onClick={() => setDark(!dark)}
              className="btn-ghost p-2.5 hidden sm:flex"
              aria-label="Alternar tema"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link to="/dashboard/alerts" className="btn-ghost p-2.5 hidden sm:flex relative">
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-300 rounded-full" />
            </Link>

            <Link to="/dashboard/favorites" className="btn-ghost p-2.5 hidden sm:flex">
              <Heart size={18} />
            </Link>

            <div className="hidden md:flex items-center gap-2 ml-2">
              <Link to="/auth/login" className="btn-ghost text-sm">Login</Link>
              <Link to="/auth/signup" className="btn-primary text-sm py-2">
                Cadastrar
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="btn-ghost p-2.5 md:hidden"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Pesquise no Pricely…"
              className="input-base pl-9 pr-4 py-2.5 text-sm"
            />
          </div>
        </form>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">

              {/* Categorias accordion on mobile */}
              <button
                onClick={() => setMobileCategOpen(!mobileCategOpen)}
                className="btn-ghost justify-between text-base py-3 w-full"
              >
                <span>Categorias</span>
                <motion.span animate={{ rotate: mobileCategOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              <AnimatePresence>
                {mobileCategOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="ml-4 mb-2 space-y-1">
                      <p className="text-xs font-bold text-brand-400 uppercase tracking-wider px-3 py-1">Categorias</p>
                      {megaMenuData.categorias.map(({ label, to, icon: Icon }) => (
                        <Link
                          key={label}
                          to={to}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-brand-50 dark:hover:bg-gray-800 text-sm text-gray-700 dark:text-gray-200"
                        >
                          <Icon size={14} className="text-brand-400" />
                          {label}
                        </Link>
                      ))}
                      <p className="text-xs font-bold text-brand-400 uppercase tracking-wider px-3 py-1 mt-3">Necessidades</p>
                      {megaMenuData.necessidades.map(({ label, to }) => (
                        <Link
                          key={label}
                          to={to}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-brand-50 dark:hover:bg-gray-800 text-sm text-gray-700 dark:text-gray-200"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-300 shrink-0" />
                          {label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {otherNavLinks.map(l => (
                <Link key={l.to} to={l.to} className="btn-ghost justify-start text-base py-3">
                  {l.label}
                </Link>
              ))}

              <hr className="my-2 border-gray-100 dark:border-gray-800" />
              <Link to="/auth/login" className="btn-ghost justify-start text-base py-3">Login</Link>
              <Link to="/auth/signup" className="btn-primary justify-center mt-1">Cadastrar grátis</Link>
              <button
                onClick={() => setDark(!dark)}
                className="btn-ghost justify-start text-base py-3 mt-1"
              >
                {dark ? <><Sun size={18} /> Modo claro</> : <><Moon size={18} /> Modo escuro</>}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
