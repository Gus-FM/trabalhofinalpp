import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Tag } from 'lucide-react'
import { motion } from 'framer-motion'
import ProductCard from '../ui/ProductCard'
import { products, getTrendingProducts } from '../../data/mockData'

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
  const trending = getTrendingProducts().slice(0, 4)

  return (
    <section className="py-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <SectionHeader eyebrow="Em alta" icon={Flame} title="Produtos mais buscados" link="/search?sort=trending" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trending.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  )
}

export function BestOffersSection() {
  const offers = products.slice(2, 6)

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeader eyebrow="Economize" icon={Tag} title="Celulares e TVs em oferta!" link="/search?sort=discount" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {offers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <div className="mt-6">
          <p className="text-sm font-semibold text-gray-500 mb-4">Ofertas em notebooks e tablets!</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
