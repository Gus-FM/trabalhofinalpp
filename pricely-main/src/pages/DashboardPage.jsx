import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Heart, Bell, History, Settings, BarChart2, ChevronRight,
  Star, TrendingDown, Trash2, BellOff, BellRing, User
} from 'lucide-react'
import { formatPrice } from '../data/mockData'
import { getFavorites, saveFavorites, getAlerts, saveAlerts, getHistory } from '../services/storage'

const tabs = [
  { id: 'saved', label: 'Salvos', icon: Heart },
  { id: 'alerts', label: 'Alertas', icon: Bell },
  { id: 'history', label: 'Histórico', icon: History },
  { id: 'settings', label: 'Configurações', icon: Settings },
]

function SavedProducts({ saved, onRemove }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Produtos salvos</h2>
        <span className="badge badge-blue">{saved.length}</span>
      </div>
      {saved.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800">
          <Heart size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm font-medium">Nenhum produto salvo ainda.</p>
          <Link to="/search" className="btn-primary text-xs py-2 px-4 mt-4 inline-block">
            Buscar produtos
          </Link>
        </div>
      ) : (
        saved.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card-hover p-4 flex items-center gap-4"
          >
            <img src={p.image} alt={p.name} className="w-16 h-16 rounded-2xl object-contain bg-gray-50 shrink-0 p-1" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{p.name}</p>
              <p className="text-lg font-bold text-brand-400 mt-0.5">{formatPrice(p.lowestPrice)}</p>
              <p className="text-xs text-gray-400">{p.offers?.length || 0} lojas</p>
            </div>
            <div className="flex items-center gap-2">
              <Link to={`/product/${p.slug}`} className="btn-primary text-xs py-2 px-3">
                Ver
              </Link>
              <button
                onClick={() => onRemove(p.id)}
                className="w-8 h-8 rounded-xl border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-400 hover:text-rose-500 hover:border-rose-300 transition-all duration-200"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))
      )}
    </div>
  )
}

function PriceAlerts({ alerts, onToggle }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white">Alertas de preço</h2>
        <span className="badge badge-green">{alerts.filter(a => a.alertOn).length} ativos</span>
      </div>
      {alerts.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800">
          <Bell size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm font-medium">Nenhum alerta de preço configurado.</p>
          <Link to="/search" className="btn-primary text-xs py-2 px-4 mt-4 inline-block">
            Buscar produtos
          </Link>
        </div>
      ) : (
        alerts.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card p-4 flex items-center gap-4"
          >
            <img src={a.image} alt={a.name} className="w-14 h-14 rounded-xl object-contain bg-gray-50 shrink-0 p-1" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{a.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-gray-500">Atual:</span>
                <span className="text-sm font-bold text-gray-800 dark:text-white">{formatPrice(a.lowestPrice)}</span>
                <span className="text-xs text-gray-400">→ Meta:</span>
                <span className="text-sm font-bold text-brand-400">{formatPrice(a.targetPrice)}</span>
              </div>
              {a.alertOn && a.lowestPrice > a.targetPrice && (
                <p className="text-xs text-emerald-500 flex items-center gap-1 mt-0.5">
                  <TrendingDown size={11} />
                  Faltam {formatPrice(a.lowestPrice - a.targetPrice)} para atingir a meta
                </p>
              )}
              {a.alertOn && a.lowestPrice <= a.targetPrice && (
                <p className="text-xs text-emerald-600 flex items-center gap-1 mt-0.5 font-bold">
                  <TrendingDown size={11} />
                  Preço atingido! Compre agora.
                </p>
              )}
              {!a.alertOn && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  Alerta desativado
                </p>
              )}
            </div>
            <button
              onClick={() => onToggle(a.id)}
              className={`w-12 h-6 rounded-full transition-all duration-300 relative shrink-0 ${a.alertOn ? 'bg-brand-300' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300 ${a.alertOn ? 'left-[calc(100%-1.375rem)]' : 'left-0.5'}`} />
            </button>
          </motion.div>
        ))
      )}
    </div>
  )
}

function RecentlyViewed({ history }) {
  return (
    <div>
      <h2 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">Vistos recentemente</h2>
      {history.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800">
          <History size={36} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm font-medium">Nenhum produto visualizado recentemente.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {history.map((p, i) => (
            <Link key={p.id} to={`/product/${p.slug}`}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="card-hover overflow-hidden h-full flex flex-col"
              >
                <img src={p.image} alt={p.name} className="w-full h-32 object-contain bg-gray-50 p-2 shrink-0" />
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <p className="text-xs font-semibold text-gray-700 dark:text-white line-clamp-2 mb-1">{p.name}</p>
                  <p className="font-bold text-sm text-brand-400 mt-auto">{formatPrice(p.lowestPrice)}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      )}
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
  const { tab } = useParams()
  const [activeTab, setActiveTab] = useState('saved')

  const [saved, setSaved] = useState(() => getFavorites())
  const [alerts, setAlerts] = useState(() => getAlerts())
  const [history, setHistory] = useState(() => getHistory())

  // Sincroniza a aba ativa com o parâmetro da URL
  useEffect(() => {
    if (tab) {
      const mappedTab = tab === 'favorites' ? 'saved' : tab
      setActiveTab(mappedTab)
    }
  }, [tab])

  // Recarrega os dados do localStorage sempre que a aba ativa mudar
  useEffect(() => {
    setSaved(getFavorites())
    setAlerts(getAlerts())
    setHistory(getHistory())
  }, [activeTab])

  const handleRemoveSaved = (id) => {
    const updated = saved.filter(p => p.id !== id)
    saveFavorites(updated)
    setSaved(updated)
  }

  const handleToggleAlert = (id) => {
    const updated = alerts.map(a => a.id === id ? { ...a, alertOn: !a.alertOn } : a)
    saveAlerts(updated)
    setAlerts(updated)
  }

  const content = {
    saved: <SavedProducts saved={saved} onRemove={handleRemoveSaved} />,
    alerts: <PriceAlerts alerts={alerts} onToggle={handleToggleAlert} />,
    history: <RecentlyViewed history={history} />,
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
                <p className="font-bold text-gray-800 dark:text-white">{saved.length}</p>
                <p className="text-gray-400 text-xs">Salvos</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-800 dark:text-white">{alerts.filter(a => a.alertOn).length}</p>
                <p className="text-gray-400 text-xs">Alertas</p>
              </div>
              <div className="text-center">
                <p className="font-bold text-gray-800 dark:text-white">{history.length}</p>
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

