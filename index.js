require('dotenv').config();
const { createApp } = require('./src/infrastructure/web/express/app');

const PORT = process.env.PORT || 3000;

(async () => {
  const app = await createApp();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
})();
