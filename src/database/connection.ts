import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from '../common/config/env-config';

export const connectionSource: DataSourceOptions = {
  type: 'postgres',
  host: config.database_host,
  port: config.database_port,
  username: config.database_user,
  password: config.database_password,
  database: config.database_name,
  entities: [__dirname + `/../../**/*.entity{.ts,.js}`],
  migrations: [__dirname + `/../../database/migrations/*{.ts,.js}`],
  synchronize: true,
};

export default new DataSource(connectionSource);
