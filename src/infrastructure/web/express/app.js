const express = require('express');
const { CsvSalesRepository } = require('../../repositories/csvSalesRepository');
const { getTotalSalesByProduct } = require('../../../application/usecases/getTotalSalesByProduct');
const { getBestSellingProduct } = require('../../../application/usecases/getBestSellingProduct');
const { getTotalRevenue } = require('../../../application/usecases/getTotalRevenue');
const { salesController } = require('../../../interfaces/http/salesController');
const { buildRoutes } = require('../../../interfaces/http/routes');

async function createApp() {
  const app = express();

  // Infra
  const csvPath = process.env.CSV_PATH || './data/sales.csv';
  const repo = new CsvSalesRepository(csvPath);

  // Use cases (injeta repo)
  const getTotalSalesByProductUC = getTotalSalesByProduct(repo);
  const getBestSellingProductUC = getBestSellingProduct(repo);
  const getTotalRevenueUC = getTotalRevenue(repo);

  // Controller (injeta use cases)
  const controller = salesController({
    getTotalSalesByProductUC,
    getBestSellingProductUC,
    getTotalRevenueUC
  });

  // Rotas
  app.use(express.json());
  app.use(buildRoutes(controller));

  // Healthcheck
  app.get('/health', (_req, res) => res.json({ ok: true }));

  return app;
}

module.exports = { createApp };
