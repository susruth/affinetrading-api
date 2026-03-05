import { Hono } from "hono";
import { ACCOUNT } from "../data";

const auth = new Hono();

// POST /auth/login
auth.post("/login", async (c) => {
  const body = await c.req.json();
  const { email, password } = body;

  if (!email || !password) {
    return c.json({ error: "Email and password required", code: "UNAUTHORIZED" }, 401);
  }

  // Accept any credentials for demo
  const masked = email.charAt(0) + "\u2022\u2022\u2022\u2022\u2022\u2022@" + email.split("@")[1];
  return c.json({
    sessionToken: "sess_" + crypto.randomUUID().replace(/-/g, "").slice(0, 24),
    nextStep: "email-otp",
    maskedEmail: masked,
  });
});

// POST /auth/verify-email-otp
auth.post("/verify-email-otp", async (c) => {
  const body = await c.req.json();
  const { sessionToken, code } = body;

  if (!sessionToken || !code) {
    return c.json({ error: "Invalid session or code", code: "UNAUTHORIZED" }, 401);
  }

  // Accept any 6-digit code for demo
  return c.json({
    sessionToken: "sess_" + crypto.randomUUID().replace(/-/g, "").slice(0, 24),
    nextStep: "totp",
  });
});

// POST /auth/verify-totp
auth.post("/verify-totp", async (c) => {
  const body = await c.req.json();
  const { sessionToken, code } = body;

  if (!sessionToken || !code) {
    return c.json({ error: "Invalid session or code", code: "UNAUTHORIZED" }, 401);
  }

  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
  return c.json({
    accessToken: "jwt_" + crypto.randomUUID().replace(/-/g, ""),
    expiresAt,
    account: ACCOUNT,
  });
});

// POST /auth/resend-otp
auth.post("/resend-otp", async (c) => {
  return c.json({ cooldownSeconds: 30 });
});

export default auth;
