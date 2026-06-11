/**
 * Serviço responsável por buscar dados e produtos da Shopee.
 */

// Helper to generate a realistic mock price history based on current price for charts on the frontend
const genPriceHistory = (base, months = 6) => {
  const now = new Date();
  return Array.from({ length: months * 4 }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (months * 28 - i * 7));
    const variance = (Math.random() - 0.4) * base * 0.12;
    return {
      date: d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
      price: Math.round((base + variance) * 100) / 100,
    };
  });
};

export const searchShopeeProducts = async (query) => {
  if (!query) throw new Error('A busca requer um termo de pesquisa.');
  
  console.log(`[Shopee Service] Buscando produtos para: "${query}"`);

  // Return simulated Shopee products based on the query to show price comparison!
  const basePrices = [99.90, 189.90, 320.00];
  const images = {
    teclado: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    mouse: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&q=80',
    headset: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    processador: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=600&q=80',
    placa: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=600&q=80',
    default: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80'
  };

  const getImg = (q) => {
    const lq = q.toLowerCase();
    if (lq.includes('teclado')) return images.teclado;
    if (lq.includes('mouse')) return images.mouse;
    if (lq.includes('fone') || lq.includes('headset') || lq.includes('som') || lq.includes('audio')) return images.headset;
    if (lq.includes('processador') || lq.includes('ryzen') || lq.includes('intel') || lq.includes('cpu')) return images.processador;
    if (lq.includes('placa') || lq.includes('gpu') || lq.includes('video')) return images.placa;
    return images.default;
  };

  return basePrices.map((base, idx) => {
    const price = Math.round(base * (0.85 + Math.random() * 0.25) * 100) / 100;
    const oldPrice = Math.round(price * (1.1 + Math.random() * 0.15) * 100) / 100;
    const title = `Shopee ${query.charAt(0).toUpperCase() + query.slice(1)} Pro ${idx + 1}`;
    const image = getImg(query);

    return {
      id: `sp-sim-${idx}`,
      name: title,
      slug: `sp-sim-${idx}`,
      brand: 'Shopee Seller',
      category: 'Geral',
      rating: Math.round((4.0 + Math.random() * 1.0) * 10) / 10,
      reviewCount: 5 + Math.floor(Math.random() * 150),
      image: image,
      images: [image],
      lowestPrice: price,
      highestPrice: oldPrice,
      priceHistory: genPriceHistory(price),
      offers: [
        {
          store: 'shopee',
          price: price,
          installments: 6,
          installmentValue: Math.round((price / 6) * 100) / 100,
          link: `https://shopee.com.br/search?keyword=${encodeURIComponent(query)}`,
          isBest: true
        }
      ],
      specs: {
        'Origem': 'Nacional',
        'Vendedor': 'Shopee Destaque',
        'Frete': 'Grátis com Cupom'
      },
      description: `Encontre o seu ${title} com o menor preço no comparador Pricely.`,
      badge: `-${Math.round(((oldPrice - price) / oldPrice) * 100)}%`
    };
  });
};

export const getShopeeProductDetails = async (itemId) => {
  console.log(`[Shopee Service] Obtendo detalhes para: "${itemId}"`);
  
  const title = `Produto Especial Shopee (${itemId})`;
  const price = 159.90;

  return {
    id: `sp-${itemId}`,
    name: title,
    slug: `sp-${itemId}`,
    brand: 'Shopee Seller',
    category: 'Geral',
    rating: 4.8,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
    images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80'],
    lowestPrice: price,
    highestPrice: 189.90,
    priceHistory: genPriceHistory(price),
    offers: [
      {
        store: 'shopee',
        price: price,
        installments: 6,
        installmentValue: Math.round((price / 6) * 100) / 100,
        link: 'https://shopee.com.br',
        isBest: true
      }
    ],
    specs: {
      'Garantia': '6 meses',
      'Envio': 'De São Paulo',
      'Classificação': 'Vendedor Indicado'
    },
    description: 'Detalhes do produto Shopee para demonstração do comparador de preços Pricely.',
    badge: '-15%'
  };
};
