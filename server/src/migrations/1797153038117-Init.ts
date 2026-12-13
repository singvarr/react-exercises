import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1797153038117 implements MigrationInterface {
    name = 'Init1797153038117'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "books" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar(200) NOT NULL, "publishedYear" integer, "isbn" varchar(20), "authorId" integer NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), CONSTRAINT "UQ_54337dc30d9bb2c3fadebc69094" UNIQUE ("isbn"))`);
        await queryRunner.query(`CREATE TABLE "authors" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar(100) NOT NULL, "bio" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "temporary_books" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar(200) NOT NULL, "publishedYear" integer, "isbn" varchar(20), "authorId" integer NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), CONSTRAINT "UQ_54337dc30d9bb2c3fadebc69094" UNIQUE ("isbn"), CONSTRAINT "FK_54f49efe2dd4d2850e736e9ab86" FOREIGN KEY ("authorId") REFERENCES "authors" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_books"("id", "title", "publishedYear", "isbn", "authorId", "createdAt", "updatedAt") SELECT "id", "title", "publishedYear", "isbn", "authorId", "createdAt", "updatedAt" FROM "books"`);
        await queryRunner.query(`DROP TABLE "books"`);
        await queryRunner.query(`ALTER TABLE "temporary_books" RENAME TO "books"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "books" RENAME TO "temporary_books"`);
        await queryRunner.query(`CREATE TABLE "books" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar(200) NOT NULL, "publishedYear" integer, "isbn" varchar(20), "authorId" integer NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), CONSTRAINT "UQ_54337dc30d9bb2c3fadebc69094" UNIQUE ("isbn"))`);
        await queryRunner.query(`INSERT INTO "books"("id", "title", "publishedYear", "isbn", "authorId", "createdAt", "updatedAt") SELECT "id", "title", "publishedYear", "isbn", "authorId", "createdAt", "updatedAt" FROM "temporary_books"`);
        await queryRunner.query(`DROP TABLE "temporary_books"`);
        await queryRunner.query(`DROP TABLE "authors"`);
        await queryRunner.query(`DROP TABLE "books"`);
    }

}
