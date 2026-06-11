import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import SearchPage from './pages/SearchPage'
import { LoginPage, SignupPage, ForgotPasswordPage } from './pages/AuthPages'
import DashboardPage from './pages/DashboardPage'

function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface dark:bg-gray-950">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout> <HomePage /></Layout>} />
        <Route path="/product/:slug" element={<Layout><ProductPage /></Layout>} />
        <Route path="/search" element={<Layout><SearchPage /></Layout>} />
        <Route path="/dashboard" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/dashboard/:tab" element={<Layout><DashboardPage /></Layout>} />
        <Route path="/auth/login" element={<LoginPage />} />
        <Route path="/auth/signup" element={<SignupPage />} />
        <Route path="/auth/forgot" element={<ForgotPasswordPage />} />
      </Routes>
    </BrowserRouter>
  )
}