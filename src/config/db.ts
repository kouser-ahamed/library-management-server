import pg from "pg";
import config from "./index.js";

const { Pool } = pg;

const pool = new Pool({
  connectionString: config.connection_string,
});

export default pool;
