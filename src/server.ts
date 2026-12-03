import app from "./app";
import config from "./config";

const startServer = () => {
  try {
    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error);
  }
};

startServer();
