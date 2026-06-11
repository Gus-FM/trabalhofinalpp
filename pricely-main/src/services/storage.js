/**
 * Obtém o histórico de produtos vistos do localStorage.
 * @returns {Array} Lista de produtos.
 */
export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('pricely_history')) || [];
  } catch {
    return [];
  }
}

/**
 * Adiciona um produto ao histórico de visualização recente.
 * Limita a lista aos últimos 12 itens.
 * @param {Object} product 
 */
export function addToHistory(product) {
  if (!product) return;
  const current = getHistory();
  const filtered = current.filter(p => p.id !== product.id);
  const updated = [product, ...filtered].slice(0, 12);
  localStorage.setItem('pricely_history', JSON.stringify(updated));
}

/**
 * Obtém os produtos favoritos salvos do localStorage.
 * @returns {Array} Lista de favoritos.
 */
export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('pricely_favorites')) || [];
  } catch {
    return [];
  }
}

/**
 * Verifica se um produto está nos favoritos.
 * @param {string} productId 
 * @returns {boolean}
 */
export function isFavorite(productId) {
  return getFavorites().some(p => p.id === productId);
}

/**
 * Alterna a presença de um produto nos favoritos.
 * @param {Object} product 
 * @returns {boolean} Retorna true se foi adicionado, false se foi removido.
 */
export function toggleFavorite(product) {
  if (!product) return false;
  const current = getFavorites();
  const exists = current.some(p => p.id === product.id);
  let updated;
  if (exists) {
    updated = current.filter(p => p.id !== product.id);
  } else {
    updated = [product, ...current];
  }
  localStorage.setItem('pricely_favorites', JSON.stringify(updated));
  return !exists;
}

/**
 * Obtém os alertas de preço ativos do localStorage.
 * @returns {Array} Lista de alertas.
 */
export function getAlerts() {
  try {
    return JSON.parse(localStorage.getItem('pricely_alerts')) || [];
  } catch {
    return [];
  }
}

/**
 * Verifica se o alerta está ativo para um determinado produto.
 * @param {string} productId 
 * @returns {boolean}
 */
export function isAlertActive(productId) {
  return getAlerts().some(a => a.id === productId && a.alertOn);
}

/**
 * Alterna a ativação de um alerta de preço.
 * @param {Object} product 
 * @param {number} [targetPrice] 
 * @returns {boolean} Novo estado do alerta.
 */
export function toggleAlert(product, targetPrice = null) {
  if (!product) return false;
  const current = getAlerts();
  const exists = current.some(a => a.id === product.id);
  let updated;
  let nowActive = false;
  if (exists) {
    updated = current.map(a => {
      if (a.id === product.id) {
        nowActive = !a.alertOn;
        return { ...a, alertOn: nowActive };
      }
      return a;
    });
  } else {
    nowActive = true;
    const price = targetPrice || product.lowestPrice * 0.9;
    updated = [{ ...product, alertOn: true, targetPrice: price }, ...current];
  }
  localStorage.setItem('pricely_alerts', JSON.stringify(updated));
  return nowActive;
}

/**
 * Salva a lista inteira de alertas modificados.
 * @param {Array} alertsList 
 */
export function saveAlerts(alertsList) {
  localStorage.setItem('pricely_alerts', JSON.stringify(alertsList));
}

/**
 * Salva a lista inteira de favoritos modificados.
 * @param {Array} favoritesList 
 */
export function saveFavorites(favoritesList) {
  localStorage.setItem('pricely_favorites', JSON.stringify(favoritesList));
}
