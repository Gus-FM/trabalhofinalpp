import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight, Zap, Shield, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

const pills = ['iPhone 16 Pro', 'RTX 5080', 'PlayStation 5', 'MacBook Pro M4']

const floatingCards = [
  {
    store: '🟠 Amazon',
    product: 'Galaxy Z Fold7',
    price: 'R$ 11.990',
    discount: '-8%',
    color: 'from-orange-50 to-amber-50',
    delay: 0,
    x: '-10%',
  },
  {
    store: '🔵 KaBuM!',
    product: 'RTX 5080 ROG',
    price: 'R$ 7.899',
    discount: '-12%',
    color: 'from-blue-50 to-sky-50',
    delay: 1.5,
    x: '10%',
  },
  {
    store: '🟡 Mercado Livre',
    product: 'Sony WH-1000XM6',
    price: 'R$ 1.799',
    discount: '-5%',
    color: 'from-yellow-50 to-amber-50',
    delay: 0.8,
    x: '-5%',
  },
]

export default function HeroSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section className="relative overflow-hidden bg-surface dark:bg-gray-950 pt-16 pb-24">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-200/30 dark:bg-brand-300/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-100/40 dark:bg-brand-300/5 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left – copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-brand-200/60 dark:bg-brand-300/10 border border-brand-300/20 text-brand-400 font-semibold text-sm px-4 py-1.5 rounded-full">
              <Zap size={13} className="fill-brand-300" />
              Atualizado em tempo real
            </div>

            <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-gray-900 dark:text-white leading-[1.08] tracking-tight">
              O <span className="gradient-text">menor preço</span>{' '}
              das lojas<br />em um só lugar
            </h1>

            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-md leading-relaxed">
              Compare preços entre Amazon, Mercado Livre, KaBuM! e mais de{' '}
              <strong className="text-gray-700 dark:text-gray-300">50 lojas</strong> em segundos.
              Economize de verdade.
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="relative max-w-lg">
              <div className="flex items-center bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-card overflow-hidden focus-within:ring-2 focus-within:ring-brand-300 transition-all duration-200">
                <Search size={18} className="ml-4 text-gray-400 shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Que produto você quer comparar?"
                  className="flex-1 px-3 py-4 text-gray-800 dark:text-gray-100 bg-transparent focus:outline-none text-base placeholder-gray-400"
                />
                <button type="submit" className="m-1.5 btn-primary rounded-xl py-2.5 px-5 shrink-0">
                  Comparar <ArrowRight size={16} />
                </button>
              </div>
            </form>

            {/* Quick pills */}
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-gray-400 self-center">Populares:</span>
              {pills.map(pill => (
                <button
                  key={pill}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(pill)}`)}
                  className="text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-brand-300 hover:text-brand-400 text-gray-600 dark:text-gray-300 px-3 py-1.5 rounded-xl transition-all duration-200 font-medium"
                >
                  {pill}
                </button>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-2">
              {[
                { icon: Shield, text: 'Grátis para usar' },
                { icon: Clock, text: 'Atualizado em tempo real' },
                { icon: Zap, text: 'Sem cadastro obrigatório' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-gray-500">
                  <Icon size={14} className="text-brand-300" />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[420px] hidden lg:block"
          >
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: card.delay, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: `${15 + i * 28}%`,
                  left: i % 2 === 0 ? '5%' : '40%',
                  zIndex: 3 - i,
                }}
              >
                <div className={`bg-gradient-to-br ${card.color} dark:from-gray-800 dark:to-gray-800 border border-white/80 dark:border-gray-700 rounded-2xl shadow-card px-4 py-3 w-52`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{card.store}</span>
                    <span className="badge badge-green text-xs">{card.discount}</span>
                  </div>
                  <p className="font-semibold text-sm text-gray-800 dark:text-white mb-1">{card.product}</p>
                  <p className="font-display font-bold text-lg text-gray-900 dark:text-white">{card.price}</p>
                </div>
              </motion.div>
            ))}

            {/* Central glowing circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-brand-300/20 blur-2xl" />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
