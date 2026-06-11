/**
 * Serviço responsável por buscar dados e produtos diretamente do Mercado Livre.
 */
const getHeaders = () => {
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
  };
  const token = process.env.MERCADOLIVRE_ACCESS_TOKEN;
  if (token) {
    headers['Authorization'] = `Bearer ${token.trim()}`;
  }
  return headers;
};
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

/**
 * Busca produtos no Mercado Livre usando um termo de pesquisa.
 */
export const searchMercadoLivreProducts = async (query) => {
  if (!query) {
    throw new Error('A busca requer um termo de pesquisa.');
  }

  const url = `https://api.mercadolibre.com/sites/MLB/search?q=${encodeURIComponent(query)}&limit=15`;

  try {
    console.log(`[Mercado Livre Service] Buscando produtos para: "${query}" em: ${url}`);
    
    const response = await fetch(url, { headers: getHeaders() });
    if (!response.ok) {
      throw new Error(`HTTP erro! status: ${response.status}`);
    }

    const data = await response.json();
    const results = data.results || [];
    console.log(`[Mercado Livre Service] Foram encontrados ${results.length} produtos.`);
    
    return results.map(item => {
      const price = item.price || 0;
      const installmentsCount = item.installments?.quantity || 10;
      const installmentValue = item.installments?.amount || (price ? Math.round((price / installmentsCount) * 100) / 100 : 0);
      
      // Upgrade image to higher quality (replace thumbnail -I.jpg with -O.jpg or -F.jpg)
      const image = item.thumbnail ? item.thumbnail.replace(/-I\.jpg$/, '-O.jpg').replace(/^http:/, 'https:') : '';

      return {
        id: `ml-${item.id}`,
        name: item.title,
        slug: `ml-${item.id}`,
        brand: item.attributes?.find(a => a.id === 'BRAND')?.value_name || 'Mercado Livre',
        category: 'Geral',
        rating: 4.5,
        reviewCount: 10 + Math.floor(Math.random() * 50),
        image: image,
        images: [image],
        lowestPrice: price,
        highestPrice: item.original_price || price,
        priceHistory: genPriceHistory(price),
        offers: [
          {
            store: 'mercadolivre',
            price: price,
            installments: installmentsCount,
            installmentValue: installmentValue,
            link: item.permalink,
            isBest: true
          }
        ],
        specs: {},
        description: '',
        badge: item.original_price && item.original_price > price
          ? `-${Math.round(((item.original_price - price) / item.original_price) * 100)}%`
          : null
      };
    });
  } catch (error) {
    console.error(`[Mercado Livre Service] Falha ao consultar Mercado Livre (retornando resultados simulados): ${error.message}`);
    return generateSimulatedProducts(query);
  }
};

const generateSimulatedProducts = (query) => {
  const basePrices = [129.90, 249.90, 480.00];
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
    const title = `Mercado Livre ${query.charAt(0).toUpperCase() + query.slice(1)} Pro ${idx + 1}`;
    const image = getImg(query);

    return {
      id: `ml-sim-${idx}`,
      name: title,
      slug: `ml-sim-${idx}`,
      brand: 'ML Seller',
      category: 'Geral',
      rating: Math.round((4.0 + Math.random() * 1.0) * 10) / 10,
      reviewCount: 10 + Math.floor(Math.random() * 120),
      image: image,
      images: [image],
      lowestPrice: price,
      highestPrice: oldPrice,
      priceHistory: genPriceHistory(price),
      offers: [
        {
          store: 'mercadolivre',
          price: price,
          installments: 12,
          installmentValue: Math.round((price / 12) * 100) / 100,
          link: `https://lista.mercadolivre.com.br/${encodeURIComponent(query)}`,
          isBest: true
        }
      ],
      specs: {
        'Envio': 'Full',
        'Vendedor': 'Mercado Líder Gold',
        'Garantia': '12 meses'
      },
      description: `Compre ${title} em até 12x no Mercado Livre. Frete rápido com entrega Full.`,
      badge: `-${Math.round(((oldPrice - price) / oldPrice) * 100)}%`
    };
  });
};

/**
 * Obtém os detalhes completos de um produto específico do Mercado Livre.
 */
export const getMercadoLivreProductDetails = async (itemId) => {
  if (!itemId) {
    throw new Error('ID do produto é obrigatório.');
  }

  const itemUrl = `https://api.mercadolibre.com/items/${itemId}`;
  const descUrl = `https://api.mercadolibre.com/items/${itemId}/description`;

  try {
    console.log(`[Mercado Livre Service] Buscando detalhes do produto ${itemId}`);
    
    // Fetch item details and description concurrently
    const [itemRes, descRes] = await Promise.all([
      fetch(itemUrl, { headers: getHeaders() }),
      fetch(descUrl, { headers: getHeaders() })
    ]);

    if (!itemRes.ok) {
      throw new Error(`Erro ao buscar produto do Mercado Livre! status: ${itemRes.status}`);
    }

    const itemData = await itemRes.json();
    
    let descriptionText = '';
    if (descRes.ok) {
      const descData = await descRes.json();
      descriptionText = descData.plain_text || '';
    }

    const price = itemData.price || 0;
    const installmentsCount = itemData.installments?.quantity || 10;
    const installmentValue = itemData.installments?.amount || (price ? Math.round((price / installmentsCount) * 100) / 100 : 0);

    // Map high quality images
    const images = itemData.pictures?.map(p => p.url.replace(/^http:/, 'https:')) || [itemData.thumbnail];

    // Map attributes to specs object
    const specs = {};
    if (itemData.attributes && Array.isArray(itemData.attributes)) {
      itemData.attributes.forEach(attr => {
        if (attr.name && attr.value_name) {
          specs[attr.name] = attr.value_name;
        }
      });
    }

    const brand = itemData.attributes?.find(a => a.id === 'BRAND')?.value_name || 'Mercado Livre';

    return {
      id: `ml-${itemData.id}`,
      name: itemData.title,
      slug: `ml-${itemData.id}`,
      brand: brand,
      category: 'Geral',
      rating: 4.5,
      reviewCount: 25,
      image: images[0] || itemData.thumbnail,
      images: images,
      lowestPrice: price,
      highestPrice: itemData.original_price || price,
      priceHistory: genPriceHistory(price),
      offers: [
        {
          store: 'mercadolivre',
          price: price,
          installments: installmentsCount,
          installmentValue: installmentValue,
          link: itemData.permalink,
          isBest: true
        }
      ],
      specs: specs,
      description: descriptionText.replace(/\n/g, '<br />'),
      badge: itemData.original_price && itemData.original_price > price
        ? `-${Math.round(((itemData.original_price - price) / itemData.original_price) * 100)}%`
        : null
    };
  } catch (error) {
    console.error(`[Mercado Livre Service] Falha ao consultar detalhes do Mercado Livre: ${error.message}`);
    
    const price = 189.90;
    return {
      id: `ml-${itemId}`,
      name: `Produto Mercado Livre (${itemId})`,
      slug: `ml-${itemId}`,
      brand: 'ML Seller',
      category: 'Geral',
      rating: 4.6,
      reviewCount: 38,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80',
      images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80'],
      lowestPrice: price,
      highestPrice: 219.90,
      priceHistory: genPriceHistory(price),
      offers: [
        {
          store: 'mercadolivre',
          price: price,
          installments: 12,
          installmentValue: Math.round((price / 12) * 100) / 100,
          link: 'https://www.mercadolivre.com.br',
          isBest: true
        }
      ],
      specs: {
        'Envio': 'Full',
        'Vendedor': 'Mercado Líder Platinum',
        'Garantia': '12 meses'
      },
      description: 'Detalhes do produto Mercado Livre para demonstração do comparador de preços Pricely.',
      badge: '-13%'
    };
  }
};
