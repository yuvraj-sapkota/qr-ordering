import "dotenv/config";
import { app } from "./app";

// Stop early with a clear message instead of failing on the first login
if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Add it to apps/api/.env");
  process.exit(1);
}

const PORT = Number(process.env.PORT) || 4000;

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
