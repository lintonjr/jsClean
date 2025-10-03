/**
 * Produto mais vendido por quantidade total
 * @param {import('../../domain/repositories/salesRepository').SalesRepository} repo
 * @returns {Function}
 */
function getBestSellingProduct(repo) {
  return async ({ refresh = false } = {}) => {
    const sales = await repo.getAllSales({ refresh });
    const qtyMap = new Map();
    for (const s of sales) {
      qtyMap.set(s.product, (qtyMap.get(s.product) || 0) + s.quantity);
    }
    let best = null;
    for (const [product, quantity] of qtyMap.entries()) {
      if (!best || quantity > best.quantity) best = { product, quantity };
    }
    return best || null;
  };
}

module.exports = { getBestSellingProduct };
