const { Router } = require('express');

/**
 * Injeta controller e define rotas
 */
function buildRoutes(controller) {
  const router = Router();

  router.get('/sales/total-by-product', controller.totalByProduct);

  router.get('/sales/best-selling', controller.bestSelling);

  router.get('/sales/total-revenue', controller.totalRevenue);

  return router;
}

module.exports = { buildRoutes };
