import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart, Bell, History, Settings, BarChart2, ChevronRight,
  Star, TrendingDown, Trash2, BellOff, BellRing, User
} from 'lucide-react'
import { products, formatPrice } from '../data/mockData'

const tabs = [
  { id: 'saved', label: 'Salvos', icon: Heart },
  { id: 'alerts', label: 'Alertas', icon: Bell },
  { id: 'history', label: 'Histórico', icon: History },
  { id: 'settings', label: 'Configurações', icon: Settings },
]

function SavedProducts() {
  const saved = products.slice(0, 4)
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Produtos salvos</h2>
        <span className="badge badge-blue">{saved.length}</span>
      </div>
      {saved.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="card-hover p-4 flex items-center gap-4"
        >
          <img src={p.image} alt={p.name} className="w-16 h-16 rounded-2xl object-cover bg-gray-50" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{p.name}</p>
            <p className="text-lg font-bold text-brand-400 mt-0.5">{formatPrice(p.lowestPrice)}</p>
            <p className="text-xs text-gray-400">{p.offers.length} lojas</p>
          </div>
          <div className="flex items-center gap-2">
            <Link to={`/product/${p.slug}`} className="btn-primary text-xs py-2 px-3">
              Ver
            </Link>
            <button className="w-8 h-8 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-rose-500 hover:border-rose-300 transition-all duration-200">
              <Trash2 size={14} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

function PriceAlerts() {
  const [alerts, setAlerts] = useState(
    products.slice(0, 3).map(p => ({ ...p, alertOn: true, targetPrice: p.lowestPrice * 0.9 }))
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Alertas de preço</h2>
        <span className="badge badge-green">{alerts.filter(a => a.alertOn).length} ativos</span>
      </div>
      {alerts.map((a, i) => (
        <motion.div
          key={a.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="card p-4 flex items-center gap-4"
        >
          <img src={a.image} alt={a.name} className="w-14 h-14 rounded-xl object-cover bg-gray-50 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{a.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-500">Atual:</span>
              <span className="text-sm font-bold text-gray-800 dark:text-white">{formatPrice(a.lowestPrice)}</span>
              <span className="text-xs text-gray-400">→ Meta:</span>
              <span className="text-sm font-bold text-brand-400">{formatPrice(a.targetPrice)}</span>
            </div>
            <p className="text-xs text-emerald-500 flex items-center gap-1 mt-0.5">
              <TrendingDown size={11} />
              Faltam {formatPrice(a.lowestPrice - a.targetPrice)} para atingir a meta
            </p>
          </div>
          <button
            onClick={() => setAlerts(prev => prev.map(x => x.id === a.id ? { ...x, alertOn: !x.alertOn } : x))}
            className={`w-12 h-6 rounded-full transition-all duration-300 relative ${a.alertOn ? 'bg-brand-300' : 'bg-gray-200 dark:bg-gray-700'}`}
          >
            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${a.alertOn ? 'left-[calc(100%-1.375rem)]' : 'left-0.5'}`} />
          </button>
        </motion.div>
      ))}
    </div>
  )
}

function RecentlyViewed() {
  return (
    <div>
      <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">Vistos recentemente</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {products.slice(0, 6).map((p, i) => (
          <Link key={p.id} to={`/product/${p.slug}`}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="card-hover overflow-hidden"
            >
              <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded-t-3xl" />
              <div className="p-3">
                <p className="text-xs font-semibold text-gray-700 dark:text-white line-clamp-2 mb-1">{p.name}</p>
                <p className="font-bold text-sm text-brand-400">{formatPrice(p.lowestPrice)}</p>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function NotificationSettings() {
  const [settings, setSettings] = useState({
    priceDrops: true,
    weeklyDigest: false,
    newOffers: true,
    promotions: false,
  })

  const toggleSetting = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }))

  const settingsList = [
    { key: 'priceDrops', label: 'Quedas de preço', sub: 'Notifique quando o preço do produto cair' },
    { key: 'weeklyDigest', label: 'Resumo semanal', sub: 'Receba um resumo das melhores ofertas' },
    { key: 'newOffers', label: 'Novas ofertas', sub: 'Ofertas relâmpago dos seus produtos favoritos' },
    { key: 'promotions', label: 'Promoções', sub: 'Cupons e promoções exclusivas das lojas' },
  ]

  return (
    <div>
      <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">Configurações de notificação</h2>
      <div className="card divide-y divide-gray-100 dark:divide-gray-800">
        {settingsList.map(({ key, label, sub }) => (
          <div key={key} className="flex items-center justify-between p-5">
            <div>
              <p className="font-semibold text-sm text-gray-900 dark:text-white">{label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
            </div>
            <button
              onClick={() => toggleSetting(key)}
              className={`w-12 h-6 rounded-full transition-all duration-300 relative shrink-0 ${settings[key] ? 'bg-brand-300' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${settings[key] ? 'left-[calc(100%-1.375rem)]' : 'left-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('saved')

  const content = {
    saved: <SavedProducts />,
    alerts: <PriceAlerts />,
    history: <RecentlyViewed />,
    settings: <NotificationSettings />,
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Sidebar */}
        <aside className="lg:w-64 shrink-0">
          {/* User card */}
          <div className="card p-6 mb-4 text-center">
            <div className="w-16 h-16 rounded-full gradient-brand flex items-center justify-center mx-auto mb-3 shadow-soft">
              <User size={28} className="text-white" />
            </div>
            <p className="font-bold text-gray-900 dark:text-white">João Silva</p>
            <p className="text-sm text-gray-400">joao@email.com</p>
            <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-sm">
              <div className="text-center">
                <p className="font-bold text-gray-800 dark:text-white">4</p>
                <p className="text-gray-400 text-xs">Salvos</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-800 dark:text-white">3</p>
                <p className="text-gray-400 text-xs">Alertas</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-800 dark:text-white">12</p>
                <p className="text-gray-400 text-xs">Vistos</p>
              </div>
            </div>
          </div>

          <nav className="card p-2 space-y-1">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-brand-300 text-white shadow-soft'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {content[activeTab]}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
