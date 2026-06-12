import * as dotenv from 'dotenv';
import { IConfig } from '../interface/env-interface';
dotenv.config();

export const config: IConfig = {
  port: Number(process.env.PORT),
  database_port: Number(process.env.DATABASE_PORT) || 5432,
  database_host: process.env.DATABASE_HOST || '',
  database_name: process.env.DATABASE_NAME || '',
  database_user: process.env.DATABASE_USER || '',
  database_password: process.env.DATABASE_PASSWORD || '',
};
