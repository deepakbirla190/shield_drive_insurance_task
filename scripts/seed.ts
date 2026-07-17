
import { readFileSync } from "fs";
import path from "path";
import "dotenv/config";
import { Pool } from "pg";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and add your Postgres connection string."
    );
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false },
  });

  const client = await pool.connect();
  try {
    console.log("Applying schema...");
    const schemaSql = readFileSync(path.join(__dirname, "../sql/schema.sql"), "utf-8");
    await client.query(schemaSql);

    console.log("Reading seed data...");
    const raw = readFileSync(path.join(__dirname, "seed-data.json"), "utf-8");
    const rows: { year: number; make: string; model: string }[] = JSON.parse(raw);
    console.log(`Loaded ${rows.length} (year, make, model) rows from seed-data.json`);

    console.log("Clearing existing vehicles...");
    await client.query("TRUNCATE TABLE vehicles RESTART IDENTITY");

    console.log("Inserting seed rows...");
    const CHUNK = 500;
    for (let i = 0; i < rows.length; i += CHUNK) {
      const chunk = rows.slice(i, i + CHUNK);
      const values: string[] = [];
      const params: (string | number)[] = [];
      chunk.forEach((row, idx) => {
        const base = idx * 3;
        values.push(`($${base + 1}, $${base + 2}, $${base + 3})`);
        params.push(row.year, row.make, row.model);
      });
      await client.query(
        `INSERT INTO vehicles (year, make, model) VALUES ${values.join(", ")} ON CONFLICT DO NOTHING`,
        params
      );
      console.log(`  inserted ${Math.min(i + CHUNK, rows.length)} / ${rows.length}`);
    }

    const { rows: countRows } = await client.query("SELECT COUNT(*)::int AS count FROM vehicles");
    console.log(`Done. vehicles table now has ${countRows[0].count} rows.`);
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
