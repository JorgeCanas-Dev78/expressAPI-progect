const app = require('./app');
const env = require('./src/config/env');

const server = app.listen(env.port, () => {
  console.log(`🚀 Servidor rodando em modo ${env.nodeEnv} na porta ${env.port}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM recebido, fechando servidor...');
  server.close(() => {
    console.log('Servidor fechado');
    process.exit(0);
  });
});