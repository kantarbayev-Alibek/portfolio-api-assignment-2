const HttpError = require('./HttpError');

function validateFields(rules) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return next(new HttpError(400, 'VALIDATION_ERROR', 'Send a JSON object.'));
    }

    const fields = {};
    const values = {};
    for (const [name, validate] of Object.entries(rules)) {
      const value = typeof body[name] === 'string' ? body[name].trim() : '';
      if (!value) {
        fields[name] = 'Enter a non-empty string.';
      } else {
        const message = validate?.(value);
        if (message) {
          fields[name] = message;
        } else {
          values[name] = value;
        }
      }
    }

    if (Object.keys(fields).length > 0) {
      return next(new HttpError(400, 'VALIDATION_ERROR', 'Correct the listed fields.', fields));
    }

    req.validatedBody = values;
    next();
  };
}

module.exports = validateFields;
