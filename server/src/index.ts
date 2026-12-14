import "reflect-metadata";
import { createApp } from "./app";
import { AppDataSource } from "./data-source";

const PORT = Number(process.env.PORT) || 3000;

async function main() {
  await AppDataSource.initialize();
  const applied = await AppDataSource.runMigrations();
  if (applied.length) console.log(`Applied migrations: ${applied.map((m) => m.name).join(", ")}`);

  createApp().listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Swagger UI at http://localhost:${PORT}/docs`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
