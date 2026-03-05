import { Hono } from "hono";
import { cors } from "hono/cors";
import { ACCOUNT } from "./data";
import auth from "./routes/auth";
import portfolio from "./routes/portfolio";
import rfq from "./routes/rfq";
import addresses from "./routes/addresses";
import apikeys from "./routes/apikeys";
import network from "./routes/network";

const app = new Hono().basePath("/v1");

// CORS - allow the Affine Terminal frontend
app.use(
  "*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "X-API-Key", "X-API-Signature"],
    exposeHeaders: ["Content-Length"],
    maxAge: 86400,
  })
);

// Routes
app.route("/auth", auth);
app.route("/portfolio", portfolio);
app.route("/rfq", rfq);
app.route("/addresses", addresses);
app.route("/api-keys", apikeys);
app.route("/network", network);

// GET /account
app.get("/account", (c) => {
  return c.json(ACCOUNT);
});

// Health check at root
app.get("/", (c) => {
  return c.json({
    name: "Affine Terminal API",
    version: "1.0.0",
    status: "ok",
  });
});

export default app;
