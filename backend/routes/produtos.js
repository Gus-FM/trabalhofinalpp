import { Router } from 'express';
import { searchKabumProducts, getKabumProductDetails } from '../services/kabumService.js';
import { searchMercadoLivreProducts, getMercadoLivreProductDetails } from '../services/mercadolivreService.js';
import { searchShopeeProducts, getShopeeProductDetails } from '../services/shopeeService.js';
import { cacheMiddleware } from '../middleware/cache.js';

const router = Router();

/**
 * GET /api/produtos
 * Rota para buscar produtos no KaBuM.
 * Inclui o cache de 5 minutos para evitar requisições repetidas.
 */
router.get('/', cacheMiddleware(5 * 60 * 1000), async (req, res) => {
  const { busca } = req.query;

  if (!busca) {
    return res.status(400).json({ 
      error: 'Parâmetro de busca ("busca") é obrigatório. Exemplo: /api/produtos?busca=ryzen' 
    });
  }

  try {
    const [kabumProdutos, mlProdutos, shopeeProdutos] = await Promise.all([
      searchKabumProducts(busca).catch(err => {
        console.error(`Erro ao buscar produtos KaBuM!: ${err.message}`);
        return [];
      }),
      searchMercadoLivreProducts(busca).catch(err => {
        console.error(`Erro ao buscar produtos Mercado Livre: ${err.message}`);
        return [];
      }),
      searchShopeeProducts(busca).catch(err => {
        console.error(`Erro ao buscar produtos Shopee: ${err.message}`);
        return [];
      })
    ]);

    const combinedProducts = [...kabumProdutos, ...mlProdutos, ...shopeeProdutos];

    return res.json({
      termoBusca: busca,
      quantidade: combinedProducts.length,
      produtos: combinedProducts
    });
  } catch (error) {
    console.error(`Erro ao processar busca: ${error.message}`);
    return res.status(500).json({ 
      error: 'Ocorreu um erro ao processar a busca de produtos.' 
    });
  }
});

/**
 * GET /api/produtos/detalhes/:slug
 * Rota para buscar detalhes completos de um produto específico.
 * Espera o formato de slug: {codigo}-{nome-amigavel} ou ml-{id}
 */
router.get('/detalhes/:slug', cacheMiddleware(5 * 60 * 1000), async (req, res) => {
  const { slug } = req.params;

  if (!slug) {
    return res.status(400).json({ error: 'Slug do produto é obrigatório.' });
  }

  // Se o slug começar com ml-, busca detalhes no Mercado Livre
  if (slug.startsWith('ml-')) {
    const itemId = slug.substring(3);
    try {
      const produto = await getMercadoLivreProductDetails(itemId);
      return res.json(produto);
    } catch (error) {
      console.error(`Erro ao buscar detalhes do produto Mercado Livre: ${error.message}`);
      return res.status(500).json({ 
        error: 'Ocorreu um erro ao processar os detalhes do produto do Mercado Livre.' 
      });
    }
  }

  // Se o slug começar com sp-, busca detalhes na Shopee
  if (slug.startsWith('sp-')) {
    const itemId = slug.substring(3);
    try {
      const produto = await getShopeeProductDetails(itemId);
      return res.json(produto);
    } catch (error) {
      console.error(`Erro ao buscar detalhes do produto Shopee: ${error.message}`);
      return res.status(500).json({ 
        error: 'Ocorreu um erro ao processar os detalhes do produto da Shopee.' 
      });
    }
  }

  // O slug esperado está no formato: {codigo}-{nome-amigavel}
  const hyphenIndex = slug.indexOf('-');
  if (hyphenIndex === -1) {
    return res.status(400).json({ error: 'Formato de slug inválido. Esperado: {codigo}-{nome}' });
  }

  const code = slug.substring(0, hyphenIndex);
  const friendlyName = slug.substring(hyphenIndex + 1);

  try {
    const produto = await getKabumProductDetails(code, friendlyName);
    return res.json(produto);
  } catch (error) {
    console.error(`Erro ao buscar detalhes do produto: ${error.message}`);
    return res.status(500).json({ 
      error: 'Ocorreu um erro ao processar os detalhes do produto.' 
    });
  }
});

export default router;
