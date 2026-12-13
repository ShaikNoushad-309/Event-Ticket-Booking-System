import app from "./app.js";
import { connectDB } from "./config/connectDB.js";

const port = Number(process.env.PORT) || 3000;

try {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
} catch (error) {
  console.error("Unable to start server:", error.message);
  process.exit(1);
}