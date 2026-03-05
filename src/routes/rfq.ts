import { Hono } from "hono";
import { RFQ_ACTIVE, RFQ_HISTORY, BASE_PRICES } from "../data";

const rfq = new Hono();

let rfqIdCounter = 200;

// POST /rfq/submit
rfq.post("/submit", async (c) => {
  const body = await c.req.json();
  const { side, baseAsset, quoteAsset, baseAmount } = body;

  if (!side || !baseAsset || !quoteAsset || !baseAmount) {
    return c.json({ error: "Missing required fields" }, 400);
  }

  const unitPrice = BASE_PRICES[baseAsset] ?? 1.0;
  // Add slight spread
  const spread = side === "Buy" ? 1.002 : 0.998;
  const finalPrice = +(unitPrice * spread).toFixed(2);
  const quoteAmount = +(baseAmount * finalPrice).toFixed(2);
  const expiresAt = new Date(Date.now() + 30000).toISOString();

  const quote = {
    id: `rfq-${++rfqIdCounter}`,
    baseAsset,
    quoteAsset,
    side,
    baseAmount,
    unitPrice: finalPrice,
    quoteAmount,
    expiresAt,
    expiresInMs: 30000,
    status: "Live" as const,
  };

  return c.json(quote);
});

// GET /rfq/quotes/active
rfq.get("/quotes/active", (c) => {
  // Set dynamic expiry timestamps relative to now
  const now = Date.now();
  const quotes = RFQ_ACTIVE.map((q) => ({
    ...q,
    expiresAt: new Date(now + q.expiresInMs).toISOString(),
  }));
  return c.json({ quotes });
});

// POST /rfq/quotes/:quoteId/accept
rfq.post("/quotes/:quoteId/accept", (c) => {
  const quoteId = c.req.param("quoteId");
  const active = RFQ_ACTIVE.find((q) => q.id === quoteId);

  if (!active) {
    return c.json({ error: "Quote not found or expired" }, 404);
  }

  return c.json({
    id: active.id,
    baseAsset: active.baseAsset,
    quoteAsset: active.quoteAsset,
    side: active.side,
    baseAmount: active.baseAmount,
    unitPrice: active.unitPrice,
    quoteAmount: active.quoteAmount,
    status: "Filled",
    time: "Just now",
    timestamp: new Date().toISOString(),
  });
});

// POST /rfq/quotes/:quoteId/reject
rfq.post("/quotes/:quoteId/reject", (c) => {
  const quoteId = c.req.param("quoteId");
  const active = RFQ_ACTIVE.find((q) => q.id === quoteId);

  if (!active) {
    return c.json({ error: "Quote not found or expired" }, 404);
  }

  return c.json({
    id: active.id,
    baseAsset: active.baseAsset,
    quoteAsset: active.quoteAsset,
    side: active.side,
    baseAmount: active.baseAmount,
    unitPrice: active.unitPrice,
    quoteAmount: active.quoteAmount,
    status: "Cancelled",
    time: "Just now",
    timestamp: new Date().toISOString(),
  });
});

// GET /rfq/quotes/history
rfq.get("/quotes/history", (c) => {
  const limit = Math.min(Number(c.req.query("limit") ?? 20), 100);
  const offset = Number(c.req.query("offset") ?? 0);
  const statusFilter = c.req.query("status");

  let filtered = [...RFQ_HISTORY];
  if (statusFilter) filtered = filtered.filter((q) => q.status === statusFilter);

  const total = filtered.length;
  const page = filtered.slice(offset, offset + limit);
  return c.json({ quotes: page, total });
});

// GET /rfq/assets
rfq.get("/assets", (c) => {
  return c.json({
    baseAssets: ["ETH", "BTC", "SOL", "ARB", "LINK", "WBTC"],
    quoteAssets: ["USDC", "USDT", "DAI"],
    prices: BASE_PRICES,
  });
});

export default rfq;
