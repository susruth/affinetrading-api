import { Hono } from "hono";
import { API_KEYS } from "../data";

const apikeys = new Hono();

// GET /api-keys
apikeys.get("/", (c) => {
  return c.json({ keys: API_KEYS });
});

// POST /api-keys
apikeys.post("/", async (c) => {
  const body = await c.req.json();
  const { name, permissions } = body;

  if (!name || !permissions || !Array.isArray(permissions)) {
    return c.json({ error: "Missing required fields" }, 400);
  }

  return c.json({
    pendingKeyId: "pk_" + crypto.randomUUID().replace(/-/g, "").slice(0, 12),
    nextStep: "email-otp",
    cooldownSeconds: 30,
  });
});

// POST /api-keys/verify-email-otp
apikeys.post("/verify-email-otp", async (c) => {
  const body = await c.req.json();
  const { pendingKeyId, code } = body;

  if (!pendingKeyId || !code) {
    return c.json({ error: "Invalid request", code: "UNAUTHORIZED" }, 401);
  }

  return c.json({ nextStep: "totp" });
});

// POST /api-keys/verify-totp
apikeys.post("/verify-totp", async (c) => {
  const body = await c.req.json();
  const { pendingKeyId, code } = body;

  if (!pendingKeyId || !code) {
    return c.json({ error: "Invalid request", code: "UNAUTHORIZED" }, 401);
  }

  const keyId = "ak_live_" + crypto.randomUUID().replace(/-/g, "").slice(0, 12);
  return c.json({
    keyId,
    name: "New API Key",
    permissions: ["Read", "Trade"],
    ipWhitelist: "Any",
    createdAt: new Date().toISOString().split("T")[0],
    lastUsed: "Never",
    lastUsedAt: null,
    expiresAt: null,
    secret: "sk_live_" + crypto.randomUUID().replace(/-/g, "").slice(0, 32),
  });
});

// DELETE /api-keys/:keyId
apikeys.delete("/:keyId", (c) => {
  const keyId = c.req.param("keyId");
  const found = API_KEYS.find((k) => k.keyId === keyId);

  if (!found) {
    return c.json({ error: "API key not found" }, 404);
  }

  return c.body(null, 204);
});

export default apikeys;
