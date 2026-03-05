import { Hono } from "hono";
import { ADDRESSES } from "../data";

const addresses = new Hono();

// GET /addresses
addresses.get("/", (c) => {
  return c.json({ addresses: ADDRESSES });
});

// POST /addresses
addresses.post("/", async (c) => {
  const body = await c.req.json();
  const { label, address, network } = body;

  if (!label || !address || !network) {
    return c.json({ error: "Missing required fields" }, 400);
  }

  return c.json({
    pendingAddressId: "pa_" + crypto.randomUUID().replace(/-/g, "").slice(0, 12),
    nextStep: "email-otp",
    cooldownSeconds: 30,
  });
});

// POST /addresses/verify-email-otp
addresses.post("/verify-email-otp", async (c) => {
  const body = await c.req.json();
  const { pendingAddressId, code } = body;

  if (!pendingAddressId || !code) {
    return c.json({ error: "Invalid request", code: "UNAUTHORIZED" }, 401);
  }

  return c.json({ nextStep: "totp" });
});

// POST /addresses/verify-totp
addresses.post("/verify-totp", async (c) => {
  const body = await c.req.json();
  const { pendingAddressId, code } = body;

  if (!pendingAddressId || !code) {
    return c.json({ error: "Invalid request", code: "UNAUTHORIZED" }, 401);
  }

  return c.json({
    id: "addr-" + crypto.randomUUID().slice(0, 6),
    label: "New Address",
    address: "0x" + crypto.randomUUID().replace(/-/g, "").slice(0, 40),
    network: "eth",
    networkName: "Ethereum",
    status: "Cooling",
    addedAt: new Date().toISOString().split("T")[0],
    coolingUntil: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  });
});

// DELETE /addresses/:addressId
addresses.delete("/:addressId", (c) => {
  const addressId = c.req.param("addressId");
  const found = ADDRESSES.find((a) => a.id === addressId);

  if (!found) {
    return c.json({ error: "Address not found" }, 404);
  }

  return c.body(null, 204);
});

export default addresses;
