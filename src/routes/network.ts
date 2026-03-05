import { Hono } from "hono";

const network = new Hono();

// GET /network/status
network.get("/status", (c) => {
  // Generate slightly varying gas/block data
  const gasGwei = 8 + Math.floor(Math.random() * 20);
  const blockNumber = 19284731 + Math.floor(Math.random() * 1000);

  return c.json({
    gasPrice: `${gasGwei} gwei`,
    gasPriceWei: gasGwei * 1_000_000_000,
    blockNumber,
    status: "LIVE",
  });
});

export default network;
