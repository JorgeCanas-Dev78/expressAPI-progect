const AppError = require('../utils/AppError');

const notFound = (req, res, next) => {
  next(new AppError(`Rota ${req.originalUrl} não encontrada`, 404));
};

module.exports = notFound;