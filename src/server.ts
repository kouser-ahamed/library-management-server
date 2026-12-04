import app from "./app.js";
import config from "./config/index.js";
import pool from "./config/db.js";
import { createUsersTable } from "./config/initDb.js";

const startServer = async () => {
  try {
    const time = await pool.query("SELECT NOW()");
    console.log("Database connected:", time.rows[0].now);
    
    await createUsersTable();

    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
};

startServer();
