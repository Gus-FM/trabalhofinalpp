import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Star, TrendingDown, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { formatPrice, getStoreById } from '../../data/mockData'
import { isFavorite, toggleFavorite } from '../../services/storage'

export default function ProductCard({ product, index = 0 }) {
  const [favorited, setFavorited] = useState(() => isFavorite(product.id))

  const handleFavoriteClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const nowFavorited = toggleFavorite(product)
    setFavorited(nowFavorited)
  }

  const saving = product.highestPrice - product.lowestPrice
  const savingPct = product.highestPrice > 0 ? Math.round((saving / product.highestPrice) * 100) : 0
  const bestOffer = product.offers[0]
  // For KaBuM real products the store is 'kabum', for mock data use getStoreById
  const store = getStoreById(bestOffer?.store) || (
    bestOffer?.store === 'kabum'
      ? { name: 'KaBuM!', logo: '🔵' }
      : null
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.slug}`}>
        <div className="card group hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300 overflow-hidden">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800 rounded-t-3xl">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.badge && (
                <span className="badge badge-green text-xs">{product.badge}</span>
              )}
              {savingPct >= 5 && (
                <span className="badge badge-orange text-xs">
                  <TrendingDown size={10} />
                  -{savingPct}%
                </span>
              )}
            </div>

            {/* Wishlist */}
            <button
              onClick={handleFavoriteClick}
              className="absolute top-3 right-3 w-8 h-8 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center shadow-card hover:scale-110 transition-transform duration-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <Heart
                size={14}
                className={`transition-colors ${
                  favorited
                    ? 'text-rose-500 fill-rose-500'
                    : 'text-gray-400 hover:text-rose-500'
                }`}
              />
            </button>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-xs text-brand-400 font-semibold mb-1">{product.brand}</p>
            <h3 className="font-display font-semibold text-sm text-gray-900 dark:text-white line-clamp-2 mb-2 leading-snug">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-400">({product.reviewCount.toLocaleString('pt-BR')})</span>
            </div>

            {/* Price */}
            <div className="mb-3">
              <p className="text-xl font-display font-bold text-gray-900 dark:text-white">
                {formatPrice(product.lowestPrice)}
              </p>
              {bestOffer && (
                <p className="text-xs text-gray-400 mt-0.5">
                  ou {bestOffer.installments}x de {formatPrice(bestOffer.installmentValue)}
                </p>
              )}
            </div>

            {/* Store + CTA */}
            <div className="flex items-center justify-between">
              {store && (
                <div className="flex items-center gap-1.5">
                  <span className="text-base">{store.logo}</span>
                  <span className="text-xs text-gray-500">{store.name}</span>
                </div>
              )}
              <span className="text-xs font-semibold text-brand-400 flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
                Ver oferta <ArrowRight size={12} />
              </span>
            </div>

            {/* Offer count */}
            <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
              <p className="text-xs text-gray-400">
                <span className="font-semibold text-gray-600 dark:text-gray-300">{product.offers.length} lojas</span> comparadas
                {saving > 0 && (
                  <span className="ml-1 text-emerald-500 font-medium">· economize {formatPrice(saving)}</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
