import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, Eye, EyeOff, ArrowRight, Mail, Lock, User } from 'lucide-react'

function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-surface dark:bg-gray-950 flex items-center justify-center py-12 px-4">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-200/20 dark:bg-brand-300/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-100/30 dark:bg-brand-300/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl gradient-brand flex items-center justify-center shadow-soft">
              <ShoppingBag size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-gray-900 dark:text-white">
              Price<span className="gradient-text">ly</span>
            </span>
          </Link>
        </div>

        <div className="card p-8">
          <div className="text-center mb-8">
            <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
            <p className="text-gray-500 text-sm">{subtitle}</p>
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

function InputField({ icon: Icon, type = 'text', placeholder, value, onChange, toggle, toggleIcon: ToggleIcon }) {
  return (
    <div className="relative">
      <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="input-base pl-11 pr-4"
      />
      {toggle && (
        <button
          type="button"
          onClick={toggle}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <ToggleIcon size={16} />
        </button>
      )}
    </div>
  )
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const navigate = useNavigate()

  return (
    <AuthLayout title="Bem-vindo de volta" subtitle="Entre para comparar e salvar seus produtos">
      <form onSubmit={e => { e.preventDefault(); navigate('/') }} className="space-y-4">
        <InputField icon={Mail} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <InputField
          icon={Lock}
          type={showPw ? 'text' : 'password'}
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          toggle={() => setShowPw(!showPw)}
          toggleIcon={showPw ? EyeOff : Eye}
        />

        <div className="flex justify-end">
          <Link to="/auth/forgot" className="text-sm text-brand-400 hover:text-brand-500 font-medium">
            Esqueceu a senha?
          </Link>
        </div>

        <button type="submit" className="btn-primary w-full justify-center py-3.5">
          Entrar <ArrowRight size={16} />
        </button>

        <div className="relative flex items-center gap-4 my-6">
          <hr className="flex-1 border-gray-100 dark:border-gray-800" />
          <span className="text-xs text-gray-400">ou continue com</span>
          <hr className="flex-1 border-gray-100 dark:border-gray-800" />
        </div>

        <button type="button" className="w-full py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 flex items-center justify-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200">
          <span>🇬</span> Entrar com Google
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Não tem uma conta?{' '}
        <Link to="/auth/signup" className="text-brand-400 font-semibold hover:text-brand-500">Cadastre-se grátis</Link>
      </p>
    </AuthLayout>
  )
}

export function SignupPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const navigate = useNavigate()

  return (
    <AuthLayout title="Crie sua conta" subtitle="Grátis, sem cartão de crédito">
      <form onSubmit={e => { e.preventDefault(); navigate('/') }} className="space-y-4">
        <InputField icon={User} placeholder="Nome completo" value={name} onChange={e => setName(e.target.value)} />
        <InputField icon={Mail} type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <InputField
          icon={Lock}
          type={showPw ? 'text' : 'password'}
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          toggle={() => setShowPw(!showPw)}
          toggleIcon={showPw ? EyeOff : Eye}
        />

        <button type="submit" className="btn-primary w-full justify-center py-3.5 mt-2">
          Criar conta <ArrowRight size={16} />
        </button>

        <p className="text-xs text-gray-400 text-center">
          Ao criar uma conta, você concorda com nossos{' '}
          <a href="#" className="text-brand-400">Termos de uso</a> e{' '}
          <a href="#" className="text-brand-400">Política de privacidade</a>.
        </p>
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Já tem uma conta?{' '}
        <Link to="/auth/login" className="text-brand-400 font-semibold hover:text-brand-500">Entrar</Link>
      </p>
    </AuthLayout>
  )
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <AuthLayout title="Recuperar senha" subtitle="Enviaremos um link de recuperação para o seu email">
      {sent ? (
        <div className="text-center py-4 space-y-4">
          <div className="w-16 h-16 bg-brand-200 rounded-full flex items-center justify-center mx-auto">
            <Mail size={28} className="text-brand-400" />
          </div>
          <p className="font-semibold text-gray-800 dark:text-white">Email enviado!</p>
          <p className="text-sm text-gray-500">Verifique a caixa de entrada de <strong>{email}</strong></p>
          <Link to="/auth/login" className="btn-primary justify-center block mt-4">Voltar ao login</Link>
        </div>
      ) : (
        <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-4">
          <InputField icon={Mail} type="email" placeholder="Email cadastrado" value={email} onChange={e => setEmail(e.target.value)} />
          <button type="submit" className="btn-primary w-full justify-center py-3.5">
            Enviar link de recuperação <ArrowRight size={16} />
          </button>
        </form>
      )}

      <p className="text-center text-sm text-gray-500 mt-6">
        <Link to="/auth/login" className="text-brand-400 font-semibold hover:text-brand-500">← Voltar ao login</Link>
      </p>
    </AuthLayout>
  )
}
