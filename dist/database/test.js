"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
require("dotenv").config();
console.log("DATABASE_URL =", process.env.DATABASE_URL);
const ds = new typeorm_1.DataSource({
    type: "postgres",
    url: process.env.DATABASE_URL,
    ssl: false, // ⛔ no SSL for local DB
});
ds.initialize()
    .then(() => console.log("LOCAL POSTGRES CONNECTED SUCCESSFULLY ✔"))
    .catch(e => console.log("FAILED:", e.message))
    .finally(() => ds.isInitialized && ds.destroy());
