import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { categories } from '../../data/mockData'

export default function CategoriesSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-sm font-semibold text-brand-400 mb-1 uppercase tracking-wider">Explorar</p>
            <h2 className="section-title">Navegar por categoria</h2>
          </div>
          <Link to="/search" className="text-sm text-brand-400 hover:text-brand-500 font-semibold hidden sm:block">
            Ver todas →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link
                to={`/search?category=${cat.id}`}
                className="group flex flex-col items-center gap-3 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-brand-300/50 hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-2xl shadow-soft group-hover:scale-110 transition-transform duration-300`}>
                  {cat.emoji}
                </div>
                <div className="text-center">
                  <p className="font-semibold text-xs text-gray-800 dark:text-white leading-tight">{cat.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{cat.count.toLocaleString('pt-BR')}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
