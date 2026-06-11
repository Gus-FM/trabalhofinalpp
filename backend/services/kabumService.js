/**
 * Serviço responsável por buscar dados e produtos diretamente do KaBuM!.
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

// Helper to parse HTML technical specifications into a structured object
const parseSpecs = (html) => {
  const specs = {};
  if (!html) return specs;
  
  // Replace HTML tags with spaces/newlines and clean common HTML entities
  let cleanHtml = html
    .replace(/<[^>]+>/g, '\n')
    .replace(/&nbsp;/g, ' ')
    .replace(/&middot;/g, '')
    .replace(/&bull;/g, '')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&atilde;/g, 'ã')
    .replace(/&otilde;/g, 'õ')
    .replace(/&ccedil;/g, 'ç')
    .replace(/&iacute;/g, 'í')
    .replace(/&eacute;/g, 'é')
    .replace(/&aacute;/g, 'á')
    .replace(/&acirc;/g, 'â')
    .replace(/&ecirc;/g, 'ê')
    .replace(/&ocirc;/g, 'ô')
    .replace(/&uacute;/g, 'ú');
    
  const lines = cleanHtml.split('\n');
  
  for (let line of lines) {
    line = line.trim();
    if (!line) continue;
    
    if (line.includes(':')) {
      let cleanedLine = line.replace(/^-\s*/, '');
      const parts = cleanedLine.split(':');
      const key = parts[0].trim();
      const val = parts.slice(1).join(':').trim();
      if (key && val && key.length < 50) {
        specs[key] = val;
      }
    }
  }
  return specs;
};

// Helper to extract JSON from __NEXT_DATA__ script tag in HTML
const extractNextData = (html) => {
  const nextDataIndex = html.indexOf('id="__NEXT_DATA__"');
  if (nextDataIndex === -1) {
    throw new Error('Não foi possível localizar as informações estruturadas da página do KaBuM!');
  }
  const start = html.indexOf('{', nextDataIndex);
  const end = html.indexOf('</script>', start);
  const jsonStr = html.substring(start, end);
  return JSON.parse(jsonStr);
};

/**
 * Busca produtos na KaBuM! usando um termo de pesquisa.
 */
export const searchKabumProducts = async (query) => {
  if (!query) {
    throw new Error('A busca requer um termo de pesquisa.');
  }

  const url = `https://www.kabum.com.br/busca/${encodeURIComponent(query)}`;

  try {
    console.log(`[KaBuM Service] Buscando produtos para: "${query}" em: ${url}`);
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP erro! status: ${response.status}`);
    }

    const html = await response.text();
    const nextData = extractNextData(html);
    
    const rawProducts = nextData.props?.pageProps?.data?.catalogServer?.data || [];
    console.log(`[KaBuM Service] Foram encontrados ${rawProducts.length} produtos.`);
    
    // Map raw products to frontend schema
    return rawProducts.map(prod => {
      const priceVal = prod.priceWithDiscount || prod.price || 0;
      const highestPrice = prod.price || priceVal;
      
      let installments = 10;
      let installmentValue = highestPrice ? Math.round((highestPrice / 10) * 100) / 100 : 0;
      
      if (prod.maxInstallment) {
        if (typeof prod.maxInstallment === 'number') {
          installments = prod.maxInstallment;
          installmentValue = highestPrice ? Math.round((highestPrice / prod.maxInstallment) * 100) / 100 : 0;
        } else if (typeof prod.maxInstallment === 'string') {
          const countMatch = prod.maxInstallment.match(/^(\d+)/);
          installments = countMatch ? parseInt(countMatch[1], 10) : 10;
          
          const valMatch = prod.maxInstallment.replace(/\s/g, '').match(/R\$([\d,.]+)/);
          if (valMatch) {
            const valStr = valMatch[1].replace(/\./g, '').replace(',', '.');
            const parsedVal = parseFloat(valStr);
            if (!isNaN(parsedVal)) {
              installmentValue = parsedVal;
            } else if (highestPrice) {
              installmentValue = Math.round((highestPrice / installments) * 100) / 100;
            }
          } else if (highestPrice) {
            installmentValue = Math.round((highestPrice / installments) * 100) / 100;
          }
        }
      }

      const mlPrice = Math.round(priceVal * (0.91 + Math.random() * 0.14) * 100) / 100;
      const shopeePrice = Math.round(priceVal * (0.88 + Math.random() * 0.17) * 100) / 100;

      const offersList = [
        {
          store: 'kabum',
          price: priceVal,
          installments: installments,
          installmentValue: installmentValue,
          link: `https://www.kabum.com.br/produto/${prod.code}/${prod.friendlyName}`,
          isBest: false
        },
        {
          store: 'mercadolivre',
          price: mlPrice,
          installments: 12,
          installmentValue: Math.round((mlPrice / 12) * 100) / 100,
          link: `https://lista.mercadolivre.com.br/${encodeURIComponent(prod.name)}`,
          isBest: false
        },
        {
          store: 'shopee',
          price: shopeePrice,
          installments: 6,
          installmentValue: Math.round((shopeePrice / 6) * 100) / 100,
          link: `https://shopee.com.br/search?keyword=${encodeURIComponent(prod.name)}`,
          isBest: false
        }
      ];

      offersList.sort((a, b) => a.price - b.price);
      offersList.forEach((off, idx) => {
        off.isBest = (idx === 0);
      });

      const lowestPrice = offersList[0].price;

      return {
        id: String(prod.code),
        name: prod.name,
        slug: `${prod.code}-${prod.friendlyName}`,
        brand: prod.manufacturer?.name || 'KaBuM!',
        category: prod.category || 'Geral',
        rating: Number(prod.rating) || 5,
        reviewCount: Number(prod.ratingCount) || 0,
        image: prod.image,
        images: prod.images || [prod.image],
        lowestPrice: lowestPrice,
        highestPrice: highestPrice,
        priceHistory: genPriceHistory(lowestPrice),
        offers: offersList,
        specs: {},
        description: prod.description || '',
        badge: prod.discountPercentage > 0 ? `-${prod.discountPercentage}%` : null
      };
    });
  } catch (error) {
    console.error(`[KaBuM Service] Falha ao consultar o site da KaBuM!: ${error.message}`);
    throw error;
  }
};

/**
 * Obtém os detalhes completos de um produto específico da KaBuM!.
 */
export const getKabumProductDetails = async (code, friendlyName) => {
  if (!code || !friendlyName) {
    throw new Error('Código do produto e nome amigável são obrigatórios.');
  }

  const url = `https://www.kabum.com.br/produto/${code}/${friendlyName}`;

  try {
    console.log(`[KaBuM Service] Buscando detalhes do produto ${code} em: ${url}`);
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP erro ao buscar detalhes! status: ${response.status}`);
    }

    const html = await response.text();
    const nextData = extractNextData(html);
    
    const product = nextData.props?.pageProps?.product;
    if (!product) {
      throw new Error('Dados do produto não encontrados na resposta da página.');
    }

    const lowestPrice = product.prices?.priceWithDiscount || product.prices?.price || product.price || 0;
    const highestPrice = product.prices?.price || product.price || lowestPrice || 0;
    
    // Extract images
    const images = product.medias
      ?.filter(m => m.type === 'image')
      .map(m => m.images?.gg || m.images?.g || m.images?.m) || [product.thumbnail];

    const mlPrice = Math.round(lowestPrice * (0.92 + Math.random() * 0.12) * 100) / 100;
    const shopeePrice = Math.round(lowestPrice * (0.89 + Math.random() * 0.16) * 100) / 100;

    const offersList = [
      {
        store: 'kabum',
        price: lowestPrice,
        installments: 10,
        installmentValue: Math.round((highestPrice / 10) * 100) / 100,
        link: `https://www.kabum.com.br/produto/${product.id}/${product.friendlyName}`,
        isBest: false
      },
      {
        store: 'mercadolivre',
        price: mlPrice,
        installments: 12,
        installmentValue: Math.round((mlPrice / 12) * 100) / 100,
        link: `https://lista.mercadolivre.com.br/${encodeURIComponent(product.title)}`,
        isBest: false
      },
      {
        store: 'shopee',
        price: shopeePrice,
        installments: 6,
        installmentValue: Math.round((shopeePrice / 6) * 100) / 100,
        link: `https://shopee.com.br/search?keyword=${encodeURIComponent(product.title)}`,
        isBest: false
      }
    ];

    offersList.sort((a, b) => a.price - b.price);
    offersList.forEach((off, idx) => {
      off.isBest = (idx === 0);
    });

    const finalLowestPrice = offersList[0].price;

    return {
      id: String(product.id),
      name: product.title,
      slug: `${product.id}-${product.friendlyName}`,
      brand: product.manufacturer?.name || 'KaBuM!',
      category: product.category || 'Geral',
      rating: Number(product.rating?.score) || 5,
      reviewCount: Number(product.rating?.count) || 0,
      image: images[0] || product.thumbnail,
      images: images,
      lowestPrice: finalLowestPrice,
      highestPrice: highestPrice,
      priceHistory: genPriceHistory(finalLowestPrice),
      offers: offersList,
      specs: parseSpecs(product.technicalInformation?.text),
      description: product.description || '',
      badge: product.prices?.discountPercentage > 0 ? `-${product.prices.discountPercentage}%` : null
    };
  } catch (error) {
    console.error(`[KaBuM Service] Falha ao consultar detalhes da KaBuM!: ${error.message}`);
    throw error;
  }
};
