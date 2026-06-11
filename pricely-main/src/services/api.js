const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Busca produtos na API combinada do backend.
 * @param {string} query Termo de busca.
 * @returns {Promise<Array>} Lista de produtos mapeados.
 */
export async function searchProducts(query) {
  if (!query || !query.trim()) return [];
  
  const response = await fetch(`${API_BASE_URL}/produtos?busca=${encodeURIComponent(query.trim())}`);
  if (!response.ok) {
    throw new Error(`Erro na busca: ${response.status}`);
  }
  
  const data = await response.json();
  return data.produtos || [];
}

/**
 * Obtém os detalhes completos de um produto específico.
 * @param {string} slug Slug do produto no formato {codigo}-{nome} ou ml-{id} ou sp-{id}.
 * @returns {Promise<Object>} Detalhes do produto.
 */
export async function getProductDetails(slug) {
  if (!slug) throw new Error('Slug é obrigatório para obter detalhes do produto.');
  
  const response = await fetch(`${API_BASE_URL}/produtos/detalhes/${slug}`);
  if (!response.ok) {
    throw new Error(`Erro ao obter detalhes do produto: ${response.status}`);
  }
  
  return await response.json();
}
