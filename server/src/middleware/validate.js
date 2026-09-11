export const validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const details = error.details.map(d => ({
        message: d.message,
        path: d.path
      }));
      return res.status(400).json({
        message: 'Validation error',
        errors: details
      });
    }

    req[property] = value;
    next();
  };
};
