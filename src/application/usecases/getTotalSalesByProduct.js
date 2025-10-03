/**
 * Total vendido (R$) por produto
 * @param {import('../../domain/repositories/salesRepository').SalesRepository} repo
 * @returns {Function}
 */
function getTotalSalesByProduct(repo) {
  return async ({ refresh = false } = {}) => {
    const sales = await repo.getAllSales({ refresh });
    const map = new Map();
    for (const s of sales) {
      const value = s.quantity * s.price;
      map.set(s.product, (map.get(s.product) || 0) + value);
    }
    // transforma em array ordenado por valor desc
    const result = [...map.entries()]
      .map(([product, total]) => ({ product, total: Number(total.toFixed(2)) }))
      .sort((a, b) => b.total - a.total);
    return result;
  };
}

module.exports = { getTotalSalesByProduct };
