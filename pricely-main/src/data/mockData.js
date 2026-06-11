// ─── Stores ──────────────────────────────────────────────────────────────────
export const stores = [
  { id: 'amazon', name: 'Amazon', logo: '🟠', color: '#FF9900', bgColor: '#FFF8E7' },
  { id: 'mercadolivre', name: 'Mercado Livre', logo: '🟡', color: '#FFE600', bgColor: '#FFFDE7' },
  { id: 'kabum', name: 'KaBuM!', logo: '🔵', color: '#0066CC', bgColor: '#E8F0FE' },
  { id: 'magazineluiza', name: 'Magazine Luiza', logo: '🔷', color: '#0086FF', bgColor: '#E3F2FD' },
  { id: 'americanas', name: 'Americanas', logo: '🔴', color: '#E30613', bgColor: '#FFEBEE' },
  { id: 'casasbahia', name: 'Casas Bahia', logo: '🟦', color: '#003DA5', bgColor: '#E8EAF6' },
  { id: 'shopee', name: 'Shopee', logo: '🟧', color: '#EE4D2D', bgColor: '#FFF3E0' },
  { id: 'aliexpress', name: 'AliExpress', logo: '❤️', color: '#E43226', bgColor: '#FCE4EC' },
]

// ─── Categories ──────────────────────────────────────────────────────────────
export const categories = [
  { id: 'celulares', name: 'Celulares', emoji: '📱', count: 1240, gradient: 'from-blue-400 to-cyan-400' },
  { id: 'computadores', name: 'Computadores', emoji: '💻', count: 890, gradient: 'from-purple-400 to-pink-400' },
  { id: 'moveis', name: 'Móveis', emoji: '🛋️', count: 620, gradient: 'from-amber-400 to-orange-400' },
  { id: 'tvs', name: 'TVs', emoji: '📺', count: 430, gradient: 'from-teal-400 to-emerald-400' },
  { id: 'eletrodomesticos', name: 'Eletrodomésticos', emoji: '🏠', count: 750, gradient: 'from-rose-400 to-red-400' },
  { id: 'games', name: 'Games', emoji: '🎮', count: 980, gradient: 'from-violet-400 to-purple-400' },
  { id: 'som', name: 'Áudio', emoji: '🎧', count: 540, gradient: 'from-sky-400 to-blue-400' },
  { id: 'cameras', name: 'Câmeras', emoji: '📷', count: 320, gradient: 'from-green-400 to-teal-400' },
  { id: 'escritorio', name: 'Escritório', emoji: '💼', count: 470, gradient: 'from-indigo-400 to-violet-400' },
  { id: 'projetores', name: 'Projetores', emoji: '📹', count: 210, gradient: 'from-orange-400 to-red-400' },
  { id: 'tablets', name: 'Tablets & iPads', emoji: '📱', count: 380, gradient: 'from-fuchsia-400 to-pink-400' },
]

// ─── Price history helper ────────────────────────────────────────────────────
const genPriceHistory = (base, months = 6) => {
  const now = new Date()
  return Array.from({ length: months * 4 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (months * 28 - i * 7))
    const variance = (Math.random() - 0.4) * base * 0.12
    return {
      date: d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
      price: Math.round((base + variance) * 100) / 100,
    }
  })
}

// ─── Store search link helper ─────────────────────────────────────────────────
const storeLink = (store, productName) => {
  const q = encodeURIComponent(productName)
  const links = {
    amazon:        `https://www.amazon.com.br/s?k=${q}`,
    mercadolivre:  `https://lista.mercadolivre.com.br/${q}`,
    kabum:         `https://www.kabum.com.br/busca/${q}`,
    magazineluiza: `https://www.magazineluiza.com.br/busca/?q=${q}`,
    americanas:    `https://www.americanas.com.br/busca/${q}`,
    casasbahia:    `https://www.casasbahia.com.br/busca/${q}`,
    shopee:        `https://shopee.com.br/search?keyword=${q}`,
    aliexpress:    `https://pt.aliexpress.com/wholesale?SearchText=${q}`,
  }
  return links[store] || `https://www.google.com/search?q=${q}+site:${store}.com.br`
}

// ─── Products ─────────────────────────────────────────────────────────────────
export const products = [
  {
    id: '1',
    name: 'Samsung Galaxy Z Fold7 – 1TB, 16GB RAM',
    slug: 'samsung-galaxy-z-fold7-1tb',
    brand: 'Samsung',
    category: 'celulares',
    rating: 4.8,
    reviewCount: 2341,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80',
      'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80',
    ],
    lowestPrice: 11990,
    highestPrice: 12499,
    priceHistory: genPriceHistory(12200),
    offers: [
      { store: 'amazon', price: 11990, installments: 12, installmentValue: 999.17, link: storeLink('amazon', 'Samsung Galaxy Z Fold7 1TB'), isBest: true },
      { store: 'mercadolivre', price: 12490, installments: 12, installmentValue: 1040.83, link: storeLink('mercadolivre', 'Samsung Galaxy Z Fold7 1TB'), isBest: false },
      { store: 'casasbahia', price: 12499, installments: 12, installmentValue: 1041.58, link: storeLink('casasbahia', 'Samsung Galaxy Z Fold7 1TB'), isBest: false },
      { store: 'kabum', price: 12650, installments: 10, installmentValue: 1265, link: storeLink('kabum', 'Samsung Galaxy Z Fold7 1TB'), isBest: false },
    ],
    specs: {
      'Processador': 'Snapdragon 8 Gen 4',
      'Memória RAM': '16 GB',
      'Armazenamento': '1 TB',
      'Tela principal': '7.6" AMOLED, 120Hz',
      'Tela capa': '6.3" AMOLED',
      'Câmera principal': '200 MP',
      'Bateria': '5.000 mAh',
      'Sistema': 'Android 15',
    },
    description: 'O Galaxy Z Fold7 redefine o que é possível em um smartphone dobrável. Com processador Snapdragon 8 Gen 4, câmera principal de 200 MP e tela AMOLED de 7.6 polegadas, este dispositivo combina poder e elegância em um design revolucionário.',
    trending: true,
    badge: 'Mais buscado',
  },
  {
    id: '2',
    name: 'MacBook Pro 14" M4 Pro – 24GB, 512GB',
    slug: 'macbook-pro-14-m4-pro',
    brand: 'Apple',
    category: 'computadores',
    rating: 4.9,
    reviewCount: 1876,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80'],
    lowestPrice: 18799,
    highestPrice: 19899,
    priceHistory: genPriceHistory(19200),
    offers: [
      { store: 'amazon', price: 18799, installments: 12, installmentValue: 1566.58, link: storeLink('amazon', 'MacBook Pro 14 M4 Pro 24GB 512GB'), isBest: true },
      { store: 'magazineluiza', price: 19299, installments: 12, installmentValue: 1608.25, link: storeLink('magazineluiza', 'MacBook Pro 14 M4 Pro 24GB 512GB'), isBest: false },
      { store: 'americanas', price: 19899, installments: 10, installmentValue: 1989.9, link: storeLink('americanas', 'MacBook Pro 14 M4 Pro 24GB 512GB'), isBest: false },
    ],
    specs: {
      'Processador': 'Apple M4 Pro',
      'Memória RAM': '24 GB',
      'Armazenamento': '512 GB SSD',
      'Tela': '14.2" Liquid Retina XDR',
      'GPU': '20 núcleos',
      'Bateria': 'Até 18h',
      'Sistema': 'macOS Sequoia',
    },
    description: 'O MacBook Pro com M4 Pro entrega performance extraordinária para profissionais criativos. Com tela Liquid Retina XDR de 14.2", até 18 horas de bateria e a nova arquitetura M4 Pro.',
    trending: true,
    badge: 'Mais vendido',
  },
  {
    id: '3',
    name: 'PlayStation 5 Pro – 2TB + 2 Controles',
    slug: 'ps5-pro-2tb',
    brand: 'Sony',
    category: 'games',
    rating: 4.7,
    reviewCount: 3420,
    image: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80'],
    lowestPrice: 4899,
    highestPrice: 5499,
    priceHistory: genPriceHistory(5100),
    offers: [
      { store: 'kabum', price: 4899, installments: 12, installmentValue: 408.25, link: storeLink('kabum', 'PlayStation 5 Pro 2TB'), isBest: true },
      { store: 'amazon', price: 4999, installments: 12, installmentValue: 416.58, link: storeLink('amazon', 'PlayStation 5 Pro 2TB'), isBest: false },
      { store: 'shopee', price: 5099, installments: 10, installmentValue: 509.9, link: storeLink('shopee', 'PlayStation 5 Pro 2TB'), isBest: false },
      { store: 'americanas', price: 5499, installments: 12, installmentValue: 458.25, link: storeLink('americanas', 'PlayStation 5 Pro 2TB'), isBest: false },
    ],
    specs: {
      'CPU': 'AMD Zen 2, 3.5GHz',
      'GPU': 'AMD RDNA 2, 10.3 TFLOPS',
      'Armazenamento': '2 TB SSD NVMe',
      'RAM': '16 GB GDDR6',
      'Resolução': 'Até 8K',
      'Ray Tracing': 'Sim',
    },
    description: 'A PlayStation 5 Pro eleva o gaming a um novo patamar com 2TB de armazenamento, gráficos aprimorados e dois controles DualSense inclusos.',
    trending: false,
    badge: 'Oferta',
  },
  {
    id: '4',
    name: 'Samsung OLED 65" 4K 120Hz S95D',
    slug: 'samsung-oled-65-s95d',
    brand: 'Samsung',
    category: 'tvs',
    rating: 4.6,
    reviewCount: 987,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=80'],
    lowestPrice: 8299,
    highestPrice: 9499,
    priceHistory: genPriceHistory(8700),
    offers: [
      { store: 'magazineluiza', price: 8299, installments: 12, installmentValue: 691.58, link: storeLink('magazineluiza', 'Samsung OLED 65 4K 120Hz S95D'), isBest: true },
      { store: 'amazon', price: 8599, installments: 12, installmentValue: 716.58, link: storeLink('amazon', 'Samsung OLED 65 4K 120Hz S95D'), isBest: false },
      { store: 'casasbahia', price: 9499, installments: 12, installmentValue: 791.58, link: storeLink('casasbahia', 'Samsung OLED 65 4K 120Hz S95D'), isBest: false },
    ],
    specs: {
      'Tela': '65" OLED 4K',
      'Taxa de atualização': '120Hz',
      'HDR': 'HDR10+, Dolby Vision',
      'Processador': 'NQ4 AI Gen2',
      'Sistema': 'Tizen 7.0',
      'HDMI': '4x HDMI 2.1',
    },
    description: 'A TV OLED 65" S95D com tecnologia QD-OLED oferece cores vibrantes, negros absolutos e uma experiência cinematográfica inigualável.',
    trending: false,
    badge: 'Destaque',
  },
  {
    id: '5',
    name: 'Sony WH-1000XM6 – Noise Cancelling',
    slug: 'sony-wh1000xm6',
    brand: 'Sony',
    category: 'som',
    rating: 4.9,
    reviewCount: 5621,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80'],
    lowestPrice: 1799,
    highestPrice: 2199,
    priceHistory: genPriceHistory(1950),
    offers: [
      { store: 'amazon', price: 1799, installments: 12, installmentValue: 149.92, link: storeLink('amazon', 'Sony WH-1000XM6 Noise Cancelling'), isBest: true },
      { store: 'shopee', price: 1899, installments: 10, installmentValue: 189.9, link: storeLink('shopee', 'Sony WH-1000XM6 Noise Cancelling'), isBest: false },
      { store: 'kabum', price: 2099, installments: 12, installmentValue: 174.92, link: storeLink('kabum', 'Sony WH-1000XM6 Noise Cancelling'), isBest: false },
    ],
    specs: {
      'Tipo': 'Over-ear',
      'Noise Cancelling': 'Sim, adaptativo',
      'Bateria': '40 horas',
      'Conectividade': 'Bluetooth 5.3',
      'Codec': 'LDAC, aptX HD',
      'Peso': '254g',
    },
    description: 'O WH-1000XM6 é o headphone líder em cancelamento de ruído, com 40 horas de bateria e qualidade de áudio Hi-Res.',
    trending: true,
    badge: 'Mais avaliado',
  },
  {
    id: '6',
    name: 'iPhone 16 Pro Max – 256GB Titânio',
    slug: 'iphone-16-pro-max-256gb',
    brand: 'Apple',
    category: 'celulares',
    rating: 4.8,
    reviewCount: 4102,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80'],
    lowestPrice: 9499,
    highestPrice: 10299,
    priceHistory: genPriceHistory(9800),
    offers: [
      { store: 'amazon', price: 9499, installments: 12, installmentValue: 791.58, link: storeLink('amazon', 'iPhone 16 Pro Max 256GB Titanio'), isBest: true },
      { store: 'magazineluiza', price: 9799, installments: 12, installmentValue: 816.58, link: storeLink('magazineluiza', 'iPhone 16 Pro Max 256GB Titanio'), isBest: false },
      { store: 'americanas', price: 10299, installments: 12, installmentValue: 858.25, link: storeLink('americanas', 'iPhone 16 Pro Max 256GB Titanio'), isBest: false },
    ],
    specs: {
      'Processador': 'Apple A18 Pro',
      'Memória RAM': '8 GB',
      'Armazenamento': '256 GB',
      'Tela': '6.9" Super Retina XDR',
      'Câmera': '48 MP + 48 MP + 12 MP',
      'Bateria': 'Até 34h vídeo',
      'Sistema': 'iOS 18',
    },
    description: 'O iPhone 16 Pro Max com chip A18 Pro, câmera de 48 MP e tela de 6.9" ProMotion é o iPhone mais avançado já criado.',
    trending: true,
    badge: 'Premium',
  },
  {
    id: '7',
    name: 'Cadeira Gamer ThunderX3 XC3 – Ergonômica',
    slug: 'cadeira-thunderx3-xc3',
    brand: 'ThunderX3',
    category: 'moveis',
    rating: 4.5,
    reviewCount: 789,
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80'],
    lowestPrice: 1299,
    highestPrice: 1699,
    priceHistory: genPriceHistory(1450),
    offers: [
      { store: 'kabum', price: 1299, installments: 10, installmentValue: 129.9, link: storeLink('kabum', 'Cadeira Gamer ThunderX3 XC3'), isBest: true },
      { store: 'mercadolivre', price: 1499, installments: 12, installmentValue: 124.92, link: storeLink('mercadolivre', 'Cadeira Gamer ThunderX3 XC3'), isBest: false },
      { store: 'shopee', price: 1699, installments: 12, installmentValue: 141.58, link: storeLink('shopee', 'Cadeira Gamer ThunderX3 XC3'), isBest: false },
    ],
    specs: {
      'Material': 'Couro PU',
      'Peso suportado': 'Até 120kg',
      'Altura': 'Regulável',
      'Braços': '4D ajustáveis',
      'Reclinação': 'Até 165°',
    },
    description: 'A cadeira XC3 oferece suporte ergonômico completo para longas sessões de trabalho ou gaming, com tecido respirável e ajustes precisos.',
    trending: false,
    badge: null,
  },
  {
    id: '8',
    name: 'RTX 5080 16GB GDDR7 – ASUS ROG',
    slug: 'rtx-5080-asus-rog',
    brand: 'ASUS',
    category: 'computadores',
    rating: 4.7,
    reviewCount: 562,
    image: 'https://images.unsplash.com/photo-1555618254-49a1ad0a8e63?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1555618254-49a1ad0a8e63?w=600&q=80'],
    lowestPrice: 7899,
    highestPrice: 8999,
    priceHistory: genPriceHistory(8300),
    offers: [
      { store: 'kabum', price: 7899, installments: 12, installmentValue: 658.25, link: storeLink('kabum', 'RTX 5080 16GB GDDR7 ASUS ROG'), isBest: true },
      { store: 'amazon', price: 8299, installments: 12, installmentValue: 691.58, link: storeLink('amazon', 'RTX 5080 16GB GDDR7 ASUS ROG'), isBest: false },
      { store: 'mercadolivre', price: 8999, installments: 12, installmentValue: 749.92, link: storeLink('mercadolivre', 'RTX 5080 16GB GDDR7 ASUS ROG'), isBest: false },
    ],
    specs: {
      'VRAM': '16 GB GDDR7',
      'CUDA Cores': '10.240',
      'Clock base': '2.5 GHz',
      'TDP': '320W',
      'Interface': 'PCIe 5.0 x16',
      'Conectores': '3x DP 2.1 + 1x HDMI 2.1',
    },
    description: 'A RTX 5080 ROG STRIX entrega performance de última geração com 16GB GDDR7 e suporte nativo a ray tracing e DLSS 4.',
    trending: true,
    badge: 'Hot',
  },
]

export const getProductBySlug = (slug) => products.find(p => p.slug === slug)
export const getProductById = (id) => products.find(p => p.id === id)
export const getTrendingProducts = () => products.filter(p => p.trending)
export const getProductsByCategory = (cat) => products.filter(p => p.category === cat)
export const getStoreById = (id) => stores.find(s => s.id === id)

export const formatPrice = (price) => {
  if (price === null || price === undefined || isNaN(price)) return 'R$ 0,00';
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
