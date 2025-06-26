import 'dotenv/config';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';

import { AppDataSource } from './data-source';
import { env } from '../env';
import { errorMiddleware } from './middleware/error.middleware';
import router from './router/users';

AppDataSource.initialize()
  .then(async () => {
    const app = express();
    const PORT = env.PORT ?? 5001;

    app.use(express.json());
    app.use(cookieParser());
    app.use(
      cors({
        origin: env.CLIENT_URL,
        credentials: true,
      }),
    );
    app.use('/api', router);

    app.use(errorMiddleware);

    app.listen(PORT, () => {
      console.log(`Express server started on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error('Data Source initialization error:', error));
