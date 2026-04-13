const path = require('path');
process.env.PATH = 'C:\\Program Files\\nodejs;' + (process.env.PATH || '');
const { createServer } = require(path.join(__dirname, 'react', 'node_modules', 'vite', 'dist', 'node', 'index.js'));

(async () => {
  const server = await createServer({
    root: path.join(__dirname, 'react'),
    server: {
      port: parseInt(process.env.PORT || '5173'),
      host: true,
    },
  });
  await server.listen();
  server.printUrls();
})();
