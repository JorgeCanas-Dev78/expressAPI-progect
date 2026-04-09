const { z } = require('zod');

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    try {
      let data;
      if (source === 'body') data = req.body;
      else if (source === 'params') data = req.params;
      else if (source === 'query') data = req.query;
      
      const validatedData = schema.parse(data);
      
      if (source === 'body') req.body = validatedData;
      else if (source === 'params') req.params = validatedData;
      else if (source === 'query') req.query = validatedData;
      
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          status: 'error',
          message: 'Erro de validação',
          errors: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
      next(error);
    }
  };
};

module.exports = validate;