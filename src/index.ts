import express from 'express';
import bookRoute from './routes/book.route';
import { errorHandler } from './middlewares/error.middleware';

const app = express();
const PORT = 5050;

app.use(express.json());

app.use('/api/books', bookRoute);

app.use((req, res, next) => {
  const err = new Error(`Rute ${req.originalUrl} tidak ditemukan`);
  (err as any).status = 404;
  next(err);
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`SERVER BERJALAN DI http://localhost:${PORT}`);
});
