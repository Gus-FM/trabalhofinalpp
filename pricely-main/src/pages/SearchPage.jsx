import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, Search, X, ChevronDown, LayoutGrid, LayoutList, Loader2, AlertCircle } from 'lucide-react'
import { categories, formatPrice } from '../data/mockData'
import { searchProducts } from '../services/api'
import ProductCard from '../components/ui/ProductCard'

const sortOptions = [
  { value: 'relevance', label: 'Relevância' },
  { value: 'price_asc', label: 'Menor preço' },
  { value: 'price_desc', label: 'Maior preço' },
  { value: 'rating', label: 'Melhor avaliados' },
  { value: 'discount', label: 'Melhores ofertas' },
]

function RangeSlider({ min, max, value, onChange, label, format }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-2">
        <span>{label}</span>
        <span>{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #3DBCB0 0%, #3DBCB0 ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
    </div>
  )
}

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''
  const need = searchParams.get('need') || ''
  const urlSort = searchParams.get('sort') || 'relevance'

  // If sorting by discount or new and there is no search query, use a general default term like "gamer"
  const defaultTerm = (urlSort === 'discount' || urlSort === 'new') ? 'gamer' : ''
  let initialSearchTerm = query || category || need || defaultTerm

  // Map categories to API query terms and display names
  let apiSearchTerm = initialSearchTerm
  let displaySearchTerm = initialSearchTerm

  if (initialSearchTerm === 'peças') {
    apiSearchTerm = 'hardware'
    displaySearchTerm = 'Peças de Computador'
  } else if (initialSearchTerm === 'celular' || initialSearchTerm === 'celulares') {
    apiSearchTerm = 'celular'
    displaySearchTerm = 'Celulares'
  } else if (initialSearchTerm === 'audio' || initialSearchTerm === 'som') {
    apiSearchTerm = 'fone de ouvido'
    displaySearchTerm = 'Áudio (Fones, Microfones e Caixas de Som)'
  } else if (initialSearchTerm === 'escritorio') {
    apiSearchTerm = 'escritório'
    displaySearchTerm = 'Escritório (Cadeiras, Impressoras, etc.)'
  } else if (initialSearchTerm === 'projetores') {
    apiSearchTerm = 'projetor'
    displaySearchTerm = 'Projetores'
  } else if (initialSearchTerm === 'tablets') {
    apiSearchTerm = 'tablet'
    displaySearchTerm = 'Tablets & iPads'
  } else if (initialSearchTerm === 'computadores') {
    apiSearchTerm = 'computador'
    displaySearchTerm = 'Computadores'
  } else if (initialSearchTerm === 'moveis') {
    apiSearchTerm = 'móvel'
    displaySearchTerm = 'Móveis'
  } else if (initialSearchTerm === 'tvs') {
    apiSearchTerm = 'tv'
    displaySearchTerm = 'TVs'
  } else if (initialSearchTerm === 'eletrodomesticos') {
    apiSearchTerm = 'eletrodoméstico'
    displaySearchTerm = 'Eletrodomésticos'
  } else if (initialSearchTerm === 'games') {
    apiSearchTerm = 'videogame'
    displaySearchTerm = 'Games & Consoles'
  } else if (initialSearchTerm === 'cameras') {
    apiSearchTerm = 'câmera'
    displaySearchTerm = 'Câmeras'
  }

  const [sort, setSort] = useState('relevance')
  const [maxPrice, setMaxPrice] = useState(25000)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [gridCols, setGridCols] = useState(3)

  // API state
  const [produtos, setProdutos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Sync sort state with URL sort parameter
  useEffect(() => {
    if (urlSort) {
      setSort(urlSort)
    }
  }, [urlSort])

  // Fetch real products from backend when apiSearchTerm changes
  useEffect(() => {
    if (!apiSearchTerm.trim()) {
      setProdutos([])
      return
    }

    const fetchProdutos = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await searchProducts(apiSearchTerm)
        setProdutos(data)
      } catch (err) {
        setError('Não foi possível conectar ao servidor. Verifique se o backend está rodando.')
        setProdutos([])
      } finally {
        setLoading(false)
      }
    }

    fetchProdutos()
  }, [apiSearchTerm])

  const filtered = useMemo(() => {
    let res = [...produtos]
    res = res.filter(p => p.lowestPrice <= maxPrice)
    switch (sort) {
      case 'price_asc': res.sort((a, b) => a.lowestPrice - b.lowestPrice); break
      case 'price_desc': res.sort((a, b) => b.lowestPrice - a.lowestPrice); break
      case 'rating': res.sort((a, b) => b.rating - a.rating); break
      case 'discount':
        res.sort((a, b) => {
          const discountA = a.highestPrice > 0 ? (a.highestPrice - a.lowestPrice) / a.highestPrice : 0
          const discountB = b.highestPrice > 0 ? (b.highestPrice - b.lowestPrice) / b.highestPrice : 0
          return discountB - discountA
        })
        break
      case 'new':
        res.sort((a, b) => Number(b.id || 0) - Number(a.id || 0))
        break
    }
    return res
  }, [produtos, maxPrice, sort])

  const Sidebar = () => (
    <aside className="space-y-6">
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Faixa de preço</h3>
        <RangeSlider
          min={0}
          max={25000}
          value={maxPrice}
          onChange={setMaxPrice}
          label="Até"
          format={v => formatPrice(v)}
        />
        <div className="flex gap-2 mt-3">
          <input
            type="number"
            placeholder="Mín"
            className="input-base text-sm py-2"
          />
          <input
            type="number"
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="input-base text-sm py-2"
          />
        </div>
      </div>
    </aside>
  )

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          {displaySearchTerm ? (
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
              Resultados para "<span className="gradient-text">{displaySearchTerm}</span>"
            </h1>
          ) : (
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white">
              Digite algo para buscar
            </h1>
          )}
          {!loading && !error && displaySearchTerm && (
            <p className="text-gray-500 text-sm mt-1">
              {filtered.length} produtos encontrados comparando KaBuM!, Mercado Livre e Shopee
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="lg:hidden flex items-center gap-2 btn-secondary text-sm py-2"
          >
            <SlidersHorizontal size={15} />
            Filtros
          </button>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input-base text-sm py-2 pr-8 appearance-none cursor-pointer"
            >
              {sortOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Grid toggle */}
          <div className="hidden sm:flex items-center bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
            {[{ cols: 3, Icon: LayoutGrid }, { cols: 1, Icon: LayoutList }].map(({ cols, Icon }) => (
              <button
                key={cols}
                onClick={() => setGridCols(cols)}
                className={`p-2.5 transition-colors duration-200 ${gridCols === cols ? 'bg-brand-300 text-white' : 'text-gray-400 hover:text-brand-400'}`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar – desktop */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="card p-6 sticky top-24">
            <Sidebar />
          </div>
        </div>

        {/* Mobile filters */}
        <AnimatePresence>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ opacity: 0, x: -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              className="fixed inset-0 z-50 flex lg:hidden"
            >
              <div className="w-72 bg-white dark:bg-gray-900 h-full overflow-y-auto p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-bold text-lg dark:text-white">Filtros</h2>
                  <button onClick={() => setMobileFiltersOpen(false)}>
                    <X size={20} className="text-gray-500" />
                  </button>
                </div>
                <Sidebar />
              </div>
              <div
                className="flex-1 bg-black/40"
                onClick={() => setMobileFiltersOpen(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Loading state */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 size={40} className="text-brand-300 animate-spin" />
              <p className="text-gray-500 font-medium">Buscando produtos nas lojas...</p>
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <AlertCircle size={40} className="text-rose-400" />
              <p className="font-semibold text-gray-700 dark:text-gray-300 text-center">{error}</p>
              <p className="text-sm text-gray-400 text-center">
                Execute <code className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">npm run dev</code> na pasta <code className="bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">backend</code>
              </p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && displaySearchTerm && filtered.length === 0 && (
            <div className="text-center py-24">
              <Search size={48} className="text-gray-200 mx-auto mb-4" />
              <p className="font-semibold text-gray-500 text-lg">Nenhum produto encontrado</p>
              <p className="text-gray-400 mt-1">Tente outros termos ou remova os filtros</p>
            </div>
          )}

          {/* No query */}
          {!loading && !error && !displaySearchTerm && (
            <div className="text-center py-24">
              <Search size={48} className="text-gray-200 mx-auto mb-4" />
              <p className="font-semibold text-gray-500 text-lg">Use a barra de pesquisa</p>
              <p className="text-gray-400 mt-1">Digite o nome de um produto ou escolha uma categoria para buscar</p>
            </div>
          )}

          {/* Products grid */}
          {!loading && !error && filtered.length > 0 && (
            <div className={`grid gap-4 ${
              gridCols === 1
                ? 'grid-cols-1'
                : 'grid-cols-2 md:grid-cols-3'
            }`}>
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
