const fs = require('fs');
const { parse } = require('csv-parse');
const path = require('path');
const { SalesRepository } = require('../../domain/repositories/salesRepository');

class CsvSalesRepository extends SalesRepository {
  /**
   * @param {string} csvPath
   */
  constructor(csvPath) {
    super();
    this.csvPath = csvPath;
    this.cache = null;
    this.loadedAt = null;
  }

  async getAllSales({ refresh = false } = {}) {
    if (!refresh && this.cache) return this.cache;

    const resolved = path.resolve(this.csvPath);
    if (!fs.existsSync(resolved)) {
      throw new Error(`CSV não encontrado: ${resolved}`);
    }

    const rows = await this._readCsv(resolved);
    this.cache = rows;
    this.loadedAt = new Date();
    return this.cache;
  }

  _readCsv(filePath) {
    return new Promise((resolve, reject) => {
      const results = [];
      fs.createReadStream(filePath)
        .pipe(parse({ columns: true, trim: true }))
        .on('data', (row) => {
          const id = Number(row.id);
          const product = String(row.product);
          const quantity = Number(row.quantity);
          const price = Number(row.price);
          if (!Number.isFinite(id) || !Number.isFinite(quantity) || !Number.isFinite(price)) return;
          results.push({ id, product, quantity, price });
        })
        .on('end', () => resolve(results))
        .on('error', reject);
    });
  }
}

module.exports = { CsvSalesRepository };
