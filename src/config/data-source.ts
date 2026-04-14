import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Area } from "../entities/Area";
import { Order } from "../entities/Order";
import { Payment } from "../entities/Payment";
import { DeliveryLog } from "../entities/DeliveryLog";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  synchronize: process.env.NODE_ENV !== "production",
  logging: process.env.NODE_ENV === "development",
  entities: [User, Area, Order, Payment, DeliveryLog],
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});
