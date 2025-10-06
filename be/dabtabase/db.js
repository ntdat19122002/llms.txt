import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { ShopifyStore } from "./entity/ShopifyStore.js";
import { Setting } from "./entity/Setting.js";
import { LlmsTxt } from "./entity/LlmsTxt.js";

dotenv.config();

export const db = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || "3306"),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [ShopifyStore, Setting, LlmsTxt],
});

export const shopifyStoreRepository = db.getRepository(ShopifyStore);
export const settingRepository = db.getRepository(Setting);
export const llmsTxtRepository = db.getRepository(LlmsTxt);
