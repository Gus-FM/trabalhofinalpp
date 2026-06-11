import { ExternalLink, Award, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { formatPrice, getStoreById } from '../../data/mockData'

const storeColors = {
  amazon: 'bg-[#FFF8E7] border-[#FF9900]/20',
  mercadolivre: 'bg-[#FFFDE7] border-[#FFE600]/20',
  kabum: 'bg-[#E8F0FE] border-[#0066CC]/20',
  magazineluiza: 'bg-[#E3F2FD] border-[#0086FF]/20',
  americanas: 'bg-[#FFEBEE] border-[#E30613]/20',
  casasbahia: 'bg-[#E8EAF6] border-[#003DA5]/20',
  shopee: 'bg-[#FFF3E0] border-[#EE4D2D]/20',
  aliexpress: 'bg-[#FCE4EC] border-[#E43226]/20',
}

export default function StoreOffer({ offer, index = 0 }) {
  const store = getStoreById(offer.store)
  if (!store) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className={`relative flex items-center justify-between p-4 rounded-2xl border ${
        offer.isBest
          ? 'bg-gradient-to-r from-brand-200/60 to-brand-100/40 border-brand-300/30 ring-1 ring-brand-300/20'
          : `${storeColors[offer.store] || 'bg-gray-50 border-gray-100 dark:bg-gray-800 dark:border-gray-700'}`
      } transition-all duration-200 hover:shadow-soft`}
    >
      {offer.isBest && (
        <div className="absolute -top-2.5 left-4">
          <span className="flex items-center gap-1 bg-brand-300 text-white text-xs font-bold px-3 py-1 rounded-full shadow-soft">
            <Award size={11} />
            Menor preço
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 mt-1">
        <div className="w-10 h-10 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center shadow-sm text-xl">
          {store.logo}
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-900 dark:text-white flex items-center gap-1.5">
            {store.name}
            {offer.isBest && <CheckCircle size={13} className="text-brand-300" />}
          </p>
          <p className="text-xs text-gray-500">
            {offer.installments}x de {formatPrice(offer.installmentValue)} sem juros
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-display font-bold text-lg text-gray-900 dark:text-white">
            {formatPrice(offer.price)}
          </p>
          <p className="text-xs text-gray-400">à vista</p>
        </div>
        <a
          href={offer.link}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl transition-all duration-200 hover:gap-2 ${
            offer.isBest
              ? 'bg-brand-300 text-white hover:bg-brand-400 shadow-soft'
              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-brand-300 hover:text-brand-400'
          }`}
        >
          Ir à loja <ExternalLink size={11} />
        </a>
      </div>
    </motion.div>
  )
}
