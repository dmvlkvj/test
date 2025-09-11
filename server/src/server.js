const app = require("./app");
const { Sequelize } = require("sequelize");
const { Client } = require("pg");
const { seedDatabase } = require("./data");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

async function createOrFindDB() {
  const client = new Client({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: "postgres",
  });

  try {
    await client.connect();
    const res = await client.query(
      `SELECT 1 FROM pg_database WHERE datname = '${process.env.DB_NAME}'`
    );
    if (res.rowCount === 0) {
      console.log(`БД не найдена`);
      await client.query(`CREATE DATABASE ${process.env.DB_NAME}`);
      console.log(`БД создана`);
    } else {
      console.log(`БД уже существует`);
    }
  } catch (error) {
    console.error("Ошибка при создании:", error.message);
    throw error;
  } finally {
    await client.end();
  }
}

async function startApp() {
  try {
    await createOrFindDB();
    const sequelize = new Sequelize(
      process.env.DB_NAME,
      process.env.DB_USER,
      process.env.DB_PASSWORD,
      {
        host: process.env.DB_HOST,
        dialect: "postgres",
        port: process.env.DB_PORT,
      }
    );

    await sequelize.authenticate();
    console.log("Соединение с базой установлено.");

    const createAuthorsTableQuery = `
   CREATE TABLE IF NOT EXISTS "authors" (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    born_date DATE,
    rating NUMERIC,
    "createdAt" TIMESTAMP WITH TIME ZONE,
    "updatedAt" TIMESTAMP WITH TIME ZONE
   );
  `;
    await sequelize.query(createAuthorsTableQuery);
    console.log("Таблица 'authors' создана или существует.");

    const createBooksTableQuery = `
   CREATE TABLE IF NOT EXISTS "books" (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    published_year INTEGER,
    pages INTEGER,
    author_id INTEGER,
    CONSTRAINT fk_author
     FOREIGN KEY(author_id)
     REFERENCES "authors"(id) ON DELETE CASCADE
   );
  `;
    await sequelize.query(createBooksTableQuery);
    console.log("Таблица 'books' создана или существует.");
    // Вызов функции для добавления тестовых данных
    await seedDatabase(sequelize);

    app.listen(PORT, () => {
      console.log("!!!Сервер запущен на порту", PORT);
    });
  } catch (err) {
    console.error("Ошибка при запуске приложения:", err);
    process.exit(1);
  }
}

startApp();
