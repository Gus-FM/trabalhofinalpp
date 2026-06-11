import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Star, Heart, Bell, Share2, ChevronRight, TrendingDown,
  ChevronDown, ChevronUp, Shield, Truck, RotateCcw,
  Loader2, AlertCircle, ExternalLink
} from 'lucide-react'
import { formatPrice } from '../data/mockData'
import { getProductDetails } from '../services/api'
import { addToHistory, isAlertActive, toggleAlert } from '../services/storage'
import StoreOffer from '../components/ui/StoreOffer'
import PriceChart from '../components/ui/PriceChart'

export default function ProductPage() {
  const { slug } = useParams()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [alertOn, setAlertOn] = useState(false)
  const [showAllSpecs, setShowAllSpecs] = useState(false)
  const [showFullDesc, setShowFullDesc] = useState(false)

  useEffect(() => {
    if (!slug) return

    const fetchProduct = async () => {
      setLoading(true)
      setError(null)
      setActiveImage(0)
      try {
        const data = await getProductDetails(slug)
        setProduct(data)
        addToHistory(data)
        setAlertOn(isAlertActive(data.id))
      } catch (err) {
        setError('Não foi possível carregar os detalhes do produto.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [slug])

  // Loading state
  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <Loader2 size={48} className="text-brand-300 animate-spin" />
          <p className="text-gray-500 font-medium">Carregando produto da KaBuM!...</p>
        </div>
      </main>
    )
  }

  // Error state
  if (error || !product) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <AlertCircle size={48} className="text-rose-400" />
          <p className="font-semibold text-gray-700 dark:text-gray-300 text-center">
            {error || 'Produto não encontrado'}
          </p>
          <Link to="/search" className="btn-primary">Voltar à busca</Link>
        </div>
      </main>
    )
  }

  const offers = product.offers || []
  const images = product.images || (product.image ? [product.image] : [])
  const priceHistory = product.priceHistory || []

  const priceMin = priceHistory.length > 0 ? Math.min(...priceHistory.map(d => d.price)) : 0
  const priceMax = priceHistory.length > 0 ? Math.max(...priceHistory.map(d => d.price)) : 0
  const priceDiff = (product.highestPrice || 0) - (product.lowestPrice || 0)
  const savePct = product.highestPrice > 0
    ? Math.round((priceDiff / product.highestPrice) * 100)
    : 0

  const specEntries = Object.entries(product.specs || {})
  const visibleSpecs = showAllSpecs ? specEntries : specEntries.slice(0, 5)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link to="/" className="hover:text-brand-400 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/search" className="hover:text-brand-400 transition-colors">Busca</Link>
        <ChevronRight size={14} />
        <span className="text-gray-600 dark:text-gray-300 truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">

        {/* ── Gallery ── */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 rounded-3xl overflow-hidden">
            <img
              src={images[activeImage] || product.image}
              alt={product.name}
              className="w-full h-full object-contain p-4"
            />
            {savePct >= 5 && (
              <div className="absolute top-4 left-4">
                <span className="badge badge-green">Economize {savePct}%</span>
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-3 flex-wrap">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                    activeImage === i ? 'border-brand-300 shadow-glow' : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Product Info ── */}
        <div className="space-y-6">
          <div>
            <p className="text-sm font-bold text-brand-400 mb-1">{product.brand}</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />
                ))}
              </div>
              <span className="font-semibold text-gray-800 dark:text-white">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviewCount.toLocaleString('pt-BR')} avaliações)</span>
            </div>
          </div>

          {/* Price summary */}
          <div className="p-5 rounded-3xl bg-brand-50 dark:bg-gray-800 border border-brand-100 dark:border-gray-700">
            <p className="text-sm text-gray-500 mb-1">Menor preço encontrado na KaBuM!</p>
            <p className="font-display text-4xl font-extrabold text-gray-900 dark:text-white mb-1">
              {formatPrice(product.lowestPrice)}
            </p>
            {offers[0] && (
              <p className="text-sm text-gray-500">
                ou {offers[0].installments}x de{' '}
                <strong className="text-gray-700 dark:text-gray-300">
                  {formatPrice(offers[0].installmentValue)}
                </strong>{' '}
                sem juros
              </p>
            )}
            {priceDiff > 0 && (
              <p className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium mt-2">
                <TrendingDown size={14} />
                Economize até {formatPrice(priceDiff)}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                const nowActive = toggleAlert(product)
                setAlertOn(nowActive)
              }}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm border transition-all duration-200 ${
                alertOn
                  ? 'bg-brand-300 text-white border-brand-300 shadow-soft'
                  : 'border-brand-300 text-brand-400 hover:bg-brand-200/30'
              }`}
            >
              <Bell size={16} className={alertOn ? 'fill-white' : ''} />
              {alertOn ? 'Alerta ativo' : 'Alertar queda de preço'}
            </button>
            {/* Link direto para o produto na loja correspondente */}
            {offers[0]?.link && (
              <a
                href={offers[0].link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl font-semibold text-sm bg-[#0066CC] text-white hover:bg-[#0055AA] transition-colors"
              >
                Ver no {offers[0].store === 'kabum' ? 'KaBuM!' : offers[0].store === 'mercadolivre' ? 'Mercado Livre' : offers[0].store === 'shopee' ? 'Shopee' : 'Site'} <ExternalLink size={14} />
              </a>
            )}
          </div>

          {/* Trust icons */}
          <div className="flex gap-4 pt-1">
            {[
              { icon: Shield, text: 'Loja verificada' },
              { icon: Truck, text: 'Frete grátis disponível' },
              { icon: RotateCcw, text: 'Devolução fácil' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 text-xs text-gray-500">
                <Icon size={13} className="text-brand-300" /> {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Offers ── */}
      <section className="mb-16">
        <h2 className="section-title mb-6">Onde comprar</h2>
        <div className="space-y-3">
          {offers.map((offer, i) => (
            <StoreOffer key={`${offer.store}-${i}`} offer={offer} index={i} />
          ))}
        </div>
      </section>

      {/* ── Price History ── */}
      <section className="mb-16">
        <div className="card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h2 className="section-title">Histórico de preços</h2>
            <div className="flex gap-3">
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl min-w-[100px]">
                <p className="text-xs text-gray-400 mb-1">Menor preço (6m)</p>
                <p className="font-bold text-sm text-emerald-600">{formatPrice(priceMin)}</p>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl min-w-[100px]">
                <p className="text-xs text-gray-400 mb-1">Maior preço (6m)</p>
                <p className="font-bold text-sm text-rose-500">{formatPrice(priceMax)}</p>
              </div>
            </div>
          </div>
          <PriceChart data={priceHistory} lowestPrice={priceMin} />
        </div>
      </section>

      {/* ── Specs ── */}
      {specEntries.length > 0 && (
        <section className="mb-16 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="section-title mb-6">Especificações</h2>
            <div className="card p-2 divide-y divide-gray-100 dark:divide-gray-800">
              {visibleSpecs.map(([key, val]) => (
                <div key={key} className="flex justify-between items-center px-4 py-3">
                  <span className="text-sm text-gray-500">{key}</span>
                  <span className="text-sm font-semibold text-gray-800 dark:text-white text-right max-w-[55%]">{val}</span>
                </div>
              ))}
            </div>
            {specEntries.length > 5 && (
              <button
                onClick={() => setShowAllSpecs(!showAllSpecs)}
                className="mt-3 flex items-center gap-1 text-sm font-semibold text-brand-400 hover:text-brand-500"
              >
                {showAllSpecs ? <><ChevronUp size={14} /> Mostrar menos</> : <><ChevronDown size={14} /> Ver todas ({specEntries.length})</>}
              </button>
            )}
          </div>

          {/* ── Description ── */}
          {product.description && (
            <div>
              <h2 className="section-title mb-6">Descrição do produto</h2>
              <div className="card p-6">
                <div
                  className={`text-sm text-gray-600 dark:text-gray-300 leading-relaxed ${showFullDesc ? '' : 'line-clamp-5'}`}
                  dangerouslySetInnerHTML={{ __html: product.description }}
                />
                <button
                  onClick={() => setShowFullDesc(!showFullDesc)}
                  className="mt-3 text-sm font-semibold text-brand-400 hover:text-brand-500"
                >
                  {showFullDesc ? 'Ver menos' : 'Ver mais'}
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  )
}
