import "reflect-metadata";
import path from "path";
import { DataSource } from "typeorm";
import { Author } from "./authors/author.entity";
import { Book } from "./books/book.entity";

export const AppDataSource = new DataSource({
  type: "better-sqlite3",
  database: path.join(__dirname, "..", "db.sqlite"), // server/db.sqlite
  entities: [Author, Book],
  migrations: [path.join(__dirname, "migrations", "*.{ts,js}")],
  synchronize: false, // schema changes go through migrations
});
