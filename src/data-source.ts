import 'reflect-metadata';
import { DataSource } from 'typeorm';

import { env } from '../env';
import { RefreshToken } from './entity/Token';
import { User } from './entity/User';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: env.DB_HOST,
  port: +env.DB_PORT,
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  synchronize: false,
  logging: false,
  entities: [User, RefreshToken],
  migrations: [],
  subscribers: [],
});
