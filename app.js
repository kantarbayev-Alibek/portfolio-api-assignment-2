const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const HttpError = require('./middleware/HttpError');

const app = express();

app.use(express.json());
app.use('/api/profiles', profileRoutes);

app.use((req, res, next) => {
  next(new HttpError(404, 'ROUTE_NOT_FOUND', 'The requested route does not exist.'));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof HttpError) {
    const { code, message, fields } = error;
    const details = { code, message };
    if (fields) {
      details.fields = fields;
    }
    return res.status(error.status).json({ error: details });
  }

  switch (error.status) {
    case 400:
      return res.status(400).json({
        error: { code: 'INVALID_REQUEST', message: 'The request contains invalid JSON or URL data.' },
      });
    case 413:
      return res.status(413).json({
        error: { code: 'PAYLOAD_TOO_LARGE', message: 'The JSON request body exceeds the size limit.' },
      });
    case 415:
      return res.status(415).json({
        error: { code: 'UNSUPPORTED_MEDIA_TYPE', message: 'The request uses unsupported encoding.' },
      });
    default:
      console.error(error);
      return res.status(500).json({
        error: { code: 'INTERNAL_ERROR', message: 'An unexpected server error occurred.' },
      });
  }
});

module.exports = app;
