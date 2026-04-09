const AppError = require('../utils/AppError');
const env = require('../config/env');

const handleDuplicateKeyDB = (err) => {
  const message = `Valor duplicado: ${err.sqlMessage}`;
  return new AppError(message, 409);
};

const handleJWTError = () => new AppError('Token inválido. Faça login novamente.', 401);

const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack
  });
};

const sendErrorProd = (err, res) => {
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  } else {
    console.error('ERRO GRAVE:', err);
    res.status(500).json({
      status: 'error',
      message: 'Algo deu muito errado!'
    });
  }
};

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (env.nodeEnv === 'development') {
    sendErrorDev(err, res);
  } else {
    let error = { ...err };
    error.message = err.message;
    
    if (err.code === 'ER_DUP_ENTRY') error = handleDuplicateKeyDB(err);
    if (err.name === 'JsonWebTokenError') error = handleJWTError();
    
    sendErrorProd(error, res);
  }
};