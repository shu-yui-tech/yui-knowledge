import { Hono } from "hono";
import { cors } from "hono/cors"
import { healthRoute } from "./routes/health";
import { documentsRoute } from "./routes/document";

export const app = new Hono();

app.use(
  "*",
  cors({
    origin: "http://localhost:3000",
  })
);

app.route("/health", healthRoute);
app.route("/documents", documentsRoute);