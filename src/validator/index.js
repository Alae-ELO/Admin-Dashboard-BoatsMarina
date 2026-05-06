const validator = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    return res.status(400).json({
      errors: result.error.format(),
    });
  }

  req.body = result.data.body || {};
  req.params = result.data.params || {};
  req.query = result.data.query || {};

  next();
};

export default validator;