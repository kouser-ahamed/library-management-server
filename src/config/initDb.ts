import pool from "./db.js";

const createTableQuery = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(255) CHECK (role IN ('admin', 'librarian', 'member')) DEFAULT 'member'

);`;
export const createUsersTable = async () => {
  await pool.query(createTableQuery);
};