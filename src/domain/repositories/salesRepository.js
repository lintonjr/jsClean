/**
 * Contrato do SalesRepository
 * @typedef {Object} Sale
 * @property {number} id
 * @property {string} product
 * @property {number} quantity
 * @property {number} price
 *
 * @interface SalesRepository
 * @function getAllSales
 * @returns {Promise<Sale[]>}
 */
class SalesRepository {
  async getAllSales() {
    throw new Error('Not implemented');
  }
}

module.exports = { SalesRepository };
