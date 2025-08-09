        const logger = require('../config/logger');

const errorHandler = (err, req, res, next) => {
  // Log the error (avoid logging sensitive info)
  logger.error(`${err.message}`, { route: req.originalUrl, stack: err.stack });

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
