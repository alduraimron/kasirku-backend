import express from 'express';
import apiV1Router from './routes/v1/index.js';

const app = express();

app.use('/api/v1', apiV1Router);

app.get('/health', (req, res) => {
  res.send('ok');
});

export default app;
