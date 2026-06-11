import { Link } from 'react-router-dom'
import { ShoppingBag, Twitter, Instagram, Github, Linkedin } from 'lucide-react'

const links = {
  Produto: ['Comparar preços', 'Alertas de preço', 'Extensão Chrome', 'API'],
  Empresa: ['Sobre nós', 'Blog', 'Carreiras', 'Imprensa'],
  Suporte: ['Central de ajuda', 'Contato', 'Status', 'Privacidade'],
}

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl gradient-brand flex items-center justify-center shadow-soft">
                <ShoppingBag size={18} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-gray-900 dark:text-white">
                Price<span className="gradient-text">ly</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs">
              O menor preço das lojas em um só lugar. Compare, economize e compre com confiança.
            </p>
            <div className="flex items-center gap-3">
              {[Twitter, Instagram, Github, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-brand-300 hover:bg-brand-100 dark:hover:bg-gray-700 transition-all duration-200">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-brand-300 transition-colors duration-200">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">© 2026 Pricely. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-400">Grátis para usar</span>
            <span className="text-gray-300 mx-2">·</span>
            <span className="text-xs text-gray-400">Atualizado em tempo real</span>
            <span className="text-gray-300 mx-2">·</span>
            <span className="text-xs text-gray-400">Sem cadastro obrigatório</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
