// Cache em memória simples para evitar requisições repetidas
const cache = new Map();

// Tempo padrão de expiração: 5 minutos (em milissegundos)
const DEFAULT_DURATION = 5 * 60 * 1000;

export const cacheMiddleware = (duration = DEFAULT_DURATION) => {
  return (req, res, next) => {
    // Apenas cacheamos requisições GET`
    if (req.method !== 'GET') {
      return next();
    }

    const key = req.originalUrl || req.url;
    const cachedResponse = cache.get(key);

    if (cachedResponse) {
      const { data, expireAt } = cachedResponse;

      // Verifica se o cache ainda é válido
      if (Date.now() < expireAt) {
        console.log(`[Cache Hit] Retornando dados em cache para: ${key}`);
        return res.json(data);
      } else {
        // Remove item expirado do cache
        cache.delete(key);
      }
    }

    // Intercepta a resposta para salvar no cache antes de enviar
    const originalJson = res.json;
    res.json = (body) => {
      // Salva no cache com tempo de expiração
      cache.set(key, {
        data: body,
        expireAt: Date.now() + duration
      });
      console.log(`[Cache Miss] Salvando no cache para: ${key}`);
      return originalJson.call(res, body);
    };

    next();
  };
};

// Função auxiliar para limpar todo o cache se necessário
export const clearCache = () => {
  cache.clear();
  console.log('[Cache] Todo o cache foi limpo.');
};
