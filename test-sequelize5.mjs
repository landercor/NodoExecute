import { config } from "dotenv";
import pkg from "sequelize";
const { Sequelize } = pkg;

config({ path: ".env", override: true });

console.log("DB_NAME:", process.env.DB_NAME);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD ? "***" : "NO DEFINIDO");
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_PORT:", process.env.DB_PORT);

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: process.env.DBDIALECT || "postgres",
        logging: false,
    }
);

try {
    await sequelize.authenticate();
    console.log("CONEXION EXITOSA");
    process.exit(0);
} catch (e) {
    console.error("ERROR:", e.message);
    console.error("ORIGINAL:", e.original?.message);
    process.exit(1);
}
