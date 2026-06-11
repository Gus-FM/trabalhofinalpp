import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Tag, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from '../ui/ProductCard'
import { searchProducts } from '../../services/api'

function SectionHeader({ eyebrow, icon: Icon, title, link }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-400 mb-1 uppercase tracking-wider">
          <Icon size={14} className="fill-brand-400" />
          {eyebrow}
        </p>
        <h2 className="section-title">{title}</h2>
      </div>
      <Link to={link} className="hidden sm:flex items-center gap-1 text-sm text-brand-400 hover:text-brand-500 font-semibold">
        Ver todos <ArrowRight size={14} />
      </Link>
    </div>
  )
}

export function TrendingSection() {
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const data = await searchProducts('rtx')
        if (active) {
          setTrending(data.slice(0, 4))
          setLoading(false)
        }
      } catch (err) {
        if (active) {
          setError(err.message)
          setLoading(false)
        }
      }
    }
    load()
    return () => { active = false }
  }, [])

  return (
    <section className="py-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader eyebrow="Em alta" icon={Flame} title="Produtos mais buscados" link="/search?q=rtx" />
        
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="text-brand-300 animate-spin" size={32} />
            <p className="text-gray-400 text-sm font-medium">Buscando produtos em alta...</p>
          </div>
        )}

        {error && !loading && (
          <p className="text-center text-sm text-gray-400 py-6">Não foi possível carregar os produtos em alta.</p>
        )}

        {!loading && !error && trending.length === 0 && (
          <p className="text-center text-sm text-gray-400 py-6">Nenhum produto em alta encontrado.</p>
        )}

        {!loading && !error && trending.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trending.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </section>
  )
}

export function BestOffersSection() {
  const [phones, setPhones] = useState([])
  const [laptops, setLaptops] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const [phonesData, laptopsData] = await Promise.all([
          searchProducts('celular'),
          searchProducts('notebook')
        ])
        if (active) {
          setPhones(phonesData.slice(0, 4))
          setLaptops(laptopsData.slice(0, 4))
          setLoading(false)
        }
      } catch (err) {
        if (active) {
          setError(err.message)
          setLoading(false)
        }
      }
    }
    load()
    return () => { active = false }
  }, [])

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader eyebrow="Economize" icon={Tag} title="Celulares e TVs em oferta!" link="/search?q=celular" />
        
        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3">
            <Loader2 className="text-brand-300 animate-spin" size={32} />
            <p className="text-gray-400 text-sm font-medium">Carregando ofertas...</p>
          </div>
        )}

        {error && !loading && (
          <p className="text-center text-sm text-gray-400 py-6">Não foi possível carregar as ofertas.</p>
        )}

        {!loading && !error && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {phones.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
            
            {laptops.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-semibold text-gray-500 mb-4">Ofertas em notebooks e tablets!</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {laptops.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

