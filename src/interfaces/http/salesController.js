/**
 * Controller orquestra chamadas aos use cases
 */
function salesController({ getTotalSalesByProductUC, getBestSellingProductUC, getTotalRevenueUC }) {
  return {
    totalByProduct: async (req, res) => {
      try {
        const refresh = req.query.refresh === '1';
        const data = await getTotalSalesByProductUC({ refresh });
        res.json({ data });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal error' });
      }
    },

    bestSelling: async (req, res) => {
      try {
        const refresh = req.query.refresh === '1';
        const data = await getBestSellingProductUC({ refresh });
        res.json({ data });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal error' });
      }
    },

    totalRevenue: async (req, res) => {
      try {
        const refresh = req.query.refresh === '1';
        const data = await getTotalRevenueUC({ refresh });
        res.json({ data });
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal error' });
      }
    }
  };
}

module.exports = { salesController };
