import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

const raiz = process.cwd();
const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis;

export async function sql(text, params = []) {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows;
  }
  const building =
    process.env.npm_lifecycle_event === "build" || process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  cache.dbLocal ??= startLocal().catch((error) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query(text, params)).rows;
}

export async function enTransaccion(trabajo) {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    const client = await cache.dbPool.connect();
    try {
      await client.query("begin");
      const resultado = await trabajo((text, params = []) => client.query(text, params).then((res) => res.rows));
      await client.query("commit");
      return resultado;
    } catch (error) {
      await client.query("rollback");
      throw error;
    } finally {
      client.release();
    }
  }
  const db = await (cache.dbLocal ??= startLocal());
  return db.transaction(async (tx) => trabajo((text, params = []) => tx.query(text, params).then((res) => res.rows)));
}

async function startLocal() {
  const db = new PGlite(process.env.NODE_ENV === "production" ? undefined : path.join(raiz, ".pglite"));
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set((await db.query("select name from schema_migrations")).rows.map((row) => row.name));
    const files = (await readdir(path.join(raiz, "migrations")).catch(() => [])).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files.filter((item) => !done.has(item))) {
      const migration = await readFile(path.join(raiz, "migrations", file), "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
