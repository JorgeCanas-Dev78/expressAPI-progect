const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const userRoutes = require('./src/routes/userRoutes.js');
const errorHandler = require('./src/middlewares/errorHandler.js');
const notFound = require('./src/middlewares/notFound.js');
const env = require('./src/config/env.js');

const app = express();

// Middlewares globais
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Logging
if (env.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Rotas
app.use('/api/v1/users', userRoutes);

// Rota de saúde
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Tratamento de rotas não encontradas
app.use(notFound);

// Tratamento global de erros
app.use(errorHandler);

module.exports = app;