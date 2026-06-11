import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, CheckCircle, ArrowRight } from 'lucide-react'
import { stores } from '../../data/mockData'

export function StoresSection() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold text-brand-400 mb-1 uppercase tracking-wider">Parceiros</p>
          <h2 className="section-title">Lojas que comparamos</h2>
          <p className="text-gray-500 mt-2">Monitoramos preços em tempo real nas maiores lojas do Brasil</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {stores.map((store, i) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-soft hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              <span className="text-2xl">{store.logo}</span>
              <span className="font-semibold text-sm text-gray-800 dark:text-white">{store.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { num: '50+', label: 'lojas monitoradas', sub: 'As maiores do Brasil' },
            { num: '2M+', label: 'produtos comparados', sub: 'Atualização diária' },
            { num: '98%', label: 'economia garantida', sub: 'Menor preço real' },
          ].map(({ num, label, sub }) => (
            <div key={num} className="text-center p-6 rounded-3xl bg-gradient-to-br from-brand-50 to-brand-200/30 dark:from-gray-800 dark:to-gray-800 border border-brand-100 dark:border-gray-700">
              <p className="font-display text-4xl font-extrabold gradient-text">{num}</p>
              <p className="font-semibold text-gray-800 dark:text-white mt-1">{label}</p>
              <p className="text-sm text-gray-400 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-300 to-brand-400 p-10 md:p-16 text-center shadow-glow"
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-200/30 rounded-full blur-2xl" />

          <div className="relative z-10">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Bell size={24} className="text-white" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-3">
              Receba alertas de queda de preço
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Cadastre seu e-mail e seja o primeiro a saber quando o produto dos seus sonhos baixar de preço.
            </p>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex items-center justify-center gap-3 bg-white/20 rounded-2xl px-8 py-4 inline-flex mx-auto"
              >
                <CheckCircle size={22} className="text-white" />
                <span className="font-semibold text-white text-lg">Cadastro realizado! 🎉</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="flex-1 px-5 py-3.5 rounded-2xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 font-medium"
                />
                <button type="submit" className="bg-white text-brand-400 font-bold px-6 py-3.5 rounded-2xl hover:bg-brand-50 transition-colors duration-200 flex items-center gap-2 justify-center shrink-0">
                  Cadastrar <ArrowRight size={16} />
                </button>
              </form>
            )}

            <p className="text-white/60 text-sm mt-4">Sem spam. Cancele quando quiser.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
