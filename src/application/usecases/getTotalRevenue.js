/**
 * Valor total vendido (R$)
 * @param {import('../../domain/repositories/salesRepository').SalesRepository} repo
 * @returns {Function}
 */
function getTotalRevenue(repo) {
  return async ({ refresh = false } = {}) => {
    const sales = await repo.getAllSales({ refresh });
    const total = sales.reduce((acc, s) => acc + s.quantity * s.price, 0);
    return Number(total.toFixed(2));
  };
}

module.exports = { getTotalRevenue };
