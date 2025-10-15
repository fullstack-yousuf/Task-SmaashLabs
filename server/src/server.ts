import { app } from "./app";
import { connectDB } from "./core/db";
import { ENV } from "./core/env";

connectDB().then(() => {
  app.listen(ENV.PORT, () => console.log(`🚀 Server running on http://localhost:${ENV.PORT}`));
});
