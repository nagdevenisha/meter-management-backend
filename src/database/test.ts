import "reflect-metadata";
import { DataSource } from "typeorm";
require("dotenv").config();


console.log("DATABASE_URL =", process.env.DATABASE_URL);

const ds = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  ssl: false,       // ⛔ no SSL for local DB
});

ds.initialize()
  .then(() => console.log("LOCAL POSTGRES CONNECTED SUCCESSFULLY ✔"))
  .catch(e => console.log("FAILED:", e.message))
  .finally(() => ds.isInitialized && ds.destroy());
