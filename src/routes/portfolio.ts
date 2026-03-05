import { Hono } from "hono";
import { PORTFOLIO_SUMMARY, BALANCES, TRANSACTIONS, DEPOSIT_ADDRESSES } from "../data";

const portfolio = new Hono();

// GET /portfolio/summary
portfolio.get("/summary", (c) => {
  return c.json(PORTFOLIO_SUMMARY);
});

// GET /portfolio/balances
portfolio.get("/balances", (c) => {
  return c.json({ balances: BALANCES });
});

// GET /portfolio/transactions
portfolio.get("/transactions", (c) => {
  const limit = Math.min(Number(c.req.query("limit") ?? 20), 100);
  const offset = Number(c.req.query("offset") ?? 0);
  const typeFilter = c.req.query("type");
  const statusFilter = c.req.query("status");

  let filtered = [...TRANSACTIONS];
  if (typeFilter) filtered = filtered.filter((t) => t.type === typeFilter);
  if (statusFilter) filtered = filtered.filter((t) => t.status === statusFilter);

  const total = filtered.length;
  const page = filtered.slice(offset, offset + limit);
  return c.json({ transactions: page, total });
});

// GET /portfolio/deposit-address
portfolio.get("/deposit-address", (c) => {
  const asset = c.req.query("asset");
  const network = c.req.query("network");

  if (!asset || !network) {
    return c.json({ error: "asset and network query params required" }, 400);
  }

  const address = DEPOSIT_ADDRESSES[network];
  if (!address) {
    return c.json({ error: "Unsupported network" }, 400);
  }

  return c.json({ address, asset, network });
});

// POST /portfolio/withdraw
portfolio.post("/withdraw", async (c) => {
  const body = await c.req.json();
  const { asset, network, destinationAddressId, amount } = body;

  if (!asset || !network || !destinationAddressId || !amount) {
    return c.json({ error: "Missing required fields" }, 400);
  }

  return c.json({
    id: "tx-" + crypto.randomUUID().slice(0, 6),
    type: "Withdraw",
    asset,
    amount: "-" + amount,
    status: "Pending",
    txHash: "0x" + crypto.randomUUID().replace(/-/g, "").slice(0, 8) + "..." + crypto.randomUUID().replace(/-/g, "").slice(0, 4),
    time: "Just now",
    timestamp: new Date().toISOString(),
  });
});

export default portfolio;
