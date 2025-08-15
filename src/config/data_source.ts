// pole beyne data base va mysql hamrah ba moshakhs kardan entity ha

import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../modules/auth/user.entity";
import { DB } from ".";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: DB.host,
  port: DB.port,
  username: DB.user,
  password: DB.pass,
  database: DB.name,
  synchronize: true,
  logging: false,
  entities: [User],
  migrations: [],
  subscribers: [],
});
