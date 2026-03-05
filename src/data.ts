// Mock data matching the Affine Terminal frontend exactly

export const ACCOUNT = {
  id: "acct_001",
  name: "Affine Trading",
  address: "0x1a2b3c4d5e6f7890abcdef1234567890abcd9f4e",
  addressShort: "0x1a2b...9f4e",
};

export const PORTFOLIO_SUMMARY = {
  totalBalanceUsd: 2470000,
  totalBalanceFormatted: "$2.47M",
  change24hPercent: 2.1,
  availableUsd: 1820000,
  availableFormatted: "$1.82M",
  availablePercent: 73.7,
  inOrdersUsd: 524000,
  inOrdersFormatted: "$524K",
  activeRfqCount: 3,
  pendingUsd: 128000,
  pendingFormatted: "$128K",
  pendingDepositCount: 2,
};

export const BALANCES = [
  { asset: "USDC", network: "eth", networkName: "Ethereum", total: "842,000.00", available: "680,000.00", inOrders: "162,000.00", usdValue: "$842,000" },
  { asset: "ETH", network: "eth", networkName: "Ethereum", total: "142.500", available: "98.200", inOrders: "44.300", usdValue: "$487,367" },
  { asset: "USDT", network: "arb", networkName: "Arbitrum", total: "520,000.00", available: "520,000.00", inOrders: "0.00", usdValue: "$520,000" },
  { asset: "WBTC", network: "eth", networkName: "Ethereum", total: "4.2800", available: "4.2800", inOrders: "0.0000", usdValue: "$290,308" },
  { asset: "SOL", network: "sol", networkName: "Solana", total: "1,840.00", available: "1,240.00", inOrders: "600.00", usdValue: "$261,571" },
  { asset: "ARB", network: "arb", networkName: "Arbitrum", total: "48,000.00", available: "48,000.00", inOrders: "0.00", usdValue: "$59,520" },
];

export const TRANSACTIONS = [
  { id: "tx-001", type: "Deposit", asset: "USDC", amount: "+200,000.00", status: "Confirmed", txHash: "0x8f2a...b431", time: "2h ago", timestamp: "2025-03-05T10:00:00Z" },
  { id: "tx-002", type: "Withdraw", asset: "ETH", amount: "-24.000", status: "Confirmed", txHash: "0x3c71...e892", time: "5h ago", timestamp: "2025-03-05T07:00:00Z" },
  { id: "tx-003", type: "Deposit", asset: "USDT", amount: "+320,000.00", status: "Pending", txHash: "0xa1f4...7d03", time: "8h ago", timestamp: "2025-03-05T04:00:00Z" },
  { id: "tx-004", type: "Deposit", asset: "SOL", amount: "+840.00", status: "Confirmed", txHash: "4kT9...mQ2x", time: "1d ago", timestamp: "2025-03-04T12:00:00Z" },
  { id: "tx-005", type: "Withdraw", asset: "USDC", amount: "-150,000.00", status: "Confirmed", txHash: "0xd982...1a5f", time: "2d ago", timestamp: "2025-03-03T12:00:00Z" },
  { id: "tx-006", type: "Deposit", asset: "WBTC", amount: "+2.1400", status: "Confirmed", txHash: "0x6b23...cc90", time: "3d ago", timestamp: "2025-03-02T12:00:00Z" },
];

export const RFQ_ACTIVE = [
  { id: "rfq-101", baseAsset: "ETH", quoteAsset: "USDC", side: "Buy", baseAmount: 50, unitPrice: 3418.20, quoteAmount: 170910.00, expiresAt: "", expiresInMs: 28000, status: "Live" },
  { id: "rfq-102", baseAsset: "SOL", quoteAsset: "USDC", side: "Sell", baseAmount: 400, unitPrice: 142.35, quoteAmount: 56940.00, expiresAt: "", expiresInMs: 252000, status: "Live" },
  { id: "rfq-103", baseAsset: "BTC", quoteAsset: "USDT", side: "Buy", baseAmount: 1.5, unitPrice: 67890.00, quoteAmount: 101835.00, expiresAt: "", expiresInMs: 765000, status: "Quoted" },
  { id: "rfq-104", baseAsset: "LINK", quoteAsset: "USDC", side: "Buy", baseAmount: 3000, unitPrice: 18.92, quoteAmount: 56760.00, expiresAt: "", expiresInMs: 45000, status: "Live" },
  { id: "rfq-105", baseAsset: "ARB", quoteAsset: "USDC", side: "Sell", baseAmount: 50000, unitPrice: 1.26, quoteAmount: 63000.00, expiresAt: "", expiresInMs: 180000, status: "Live" },
  { id: "rfq-106", baseAsset: "WBTC", quoteAsset: "USDT", side: "Buy", baseAmount: 0.8, unitPrice: 67812.40, quoteAmount: 54249.92, expiresAt: "", expiresInMs: 540000, status: "Quoted" },
  { id: "rfq-107", baseAsset: "ETH", quoteAsset: "USDT", side: "Sell", baseAmount: 25, unitPrice: 3415.80, quoteAmount: 85395.00, expiresAt: "", expiresInMs: 15000, status: "Live" },
];

export const RFQ_HISTORY = [
  { id: "rfq-091", baseAsset: "ETH", quoteAsset: "USDC", side: "Buy", baseAmount: 100, unitPrice: 3412.50, quoteAmount: 341250.00, status: "Filled", time: "1h ago", timestamp: "2025-03-05T11:00:00Z" },
  { id: "rfq-082", baseAsset: "ARB", quoteAsset: "USDC", side: "Sell", baseAmount: 24000, unitPrice: 1.24, quoteAmount: 29760.00, status: "Filled", time: "3h ago", timestamp: "2025-03-05T09:00:00Z" },
  { id: "rfq-073", baseAsset: "SOL", quoteAsset: "USDC", side: "Buy", baseAmount: 200, unitPrice: 141.80, quoteAmount: 28360.00, status: "Expired", time: "5h ago", timestamp: "2025-03-05T07:00:00Z" },
  { id: "rfq-064", baseAsset: "LINK", quoteAsset: "USDC", side: "Buy", baseAmount: 2000, unitPrice: 18.40, quoteAmount: 36800.00, status: "Cancelled", time: "8h ago", timestamp: "2025-03-05T04:00:00Z" },
  { id: "rfq-055", baseAsset: "BTC", quoteAsset: "USDT", side: "Buy", baseAmount: 2.0, unitPrice: 67450.00, quoteAmount: 134900.00, status: "Filled", time: "12h ago", timestamp: "2025-03-05T00:00:00Z" },
  { id: "rfq-046", baseAsset: "WBTC", quoteAsset: "USDC", side: "Sell", baseAmount: 1.2, unitPrice: 67320.10, quoteAmount: 80784.12, status: "Filled", time: "1d ago", timestamp: "2025-03-04T12:00:00Z" },
  { id: "rfq-037", baseAsset: "ETH", quoteAsset: "USDT", side: "Sell", baseAmount: 75, unitPrice: 3398.00, quoteAmount: 254850.00, status: "Expired", time: "1d ago", timestamp: "2025-03-04T12:00:00Z" },
  { id: "rfq-028", baseAsset: "SOL", quoteAsset: "USDT", side: "Buy", baseAmount: 500, unitPrice: 140.25, quoteAmount: 70125.00, status: "Filled", time: "2d ago", timestamp: "2025-03-03T12:00:00Z" },
  { id: "rfq-019", baseAsset: "ARB", quoteAsset: "USDT", side: "Buy", baseAmount: 30000, unitPrice: 1.22, quoteAmount: 36600.00, status: "Cancelled", time: "2d ago", timestamp: "2025-03-03T12:00:00Z" },
];

export const ADDRESSES = [
  { id: "addr-001", label: "Treasury Multisig", address: "0x7890abcdef1234567890abcdef1234567890abcd", network: "eth", networkName: "Ethereum", status: "Active", addedAt: "2024-12-01" },
  { id: "addr-002", label: "Cold Wallet", address: "0xabcdef1234567890abcdef1234567890abcd5678", network: "eth", networkName: "Ethereum", status: "Active", addedAt: "2024-11-15" },
  { id: "addr-003", label: "OTC Desk", address: "0xef0123456789abcdef0123456789abcdef01239a", network: "arb", networkName: "Arbitrum", status: "Active", addedAt: "2025-01-20" },
  { id: "addr-004", label: "Solana Vault", address: "7kT9qR4mQ2xYnVbPzLsJfG8hW3dKcN5uA6tEoM1sByC", network: "sol", networkName: "Solana", status: "Active", addedAt: "2025-02-14" },
  { id: "addr-005", label: "Base Operations", address: "0x456789abcdef0123456789abcdef0123456789ab", network: "base", networkName: "Base", status: "Cooling", addedAt: "2025-03-04", coolingUntil: "2025-03-05T12:00:00Z" },
];

export const API_KEYS = [
  {
    keyId: "ak_live_7f8a9b2c3d4e",
    name: "Production Bot",
    permissions: ["Read", "Trade"],
    ipWhitelist: "10.0.0.0/8",
    createdAt: "2025-01-10",
    lastUsed: "2 min ago",
    lastUsedAt: "2025-03-05T11:58:00Z",
    expiresAt: null,
  },
  {
    keyId: "ak_live_1e2f3a4b5c6d",
    name: "Analytics Dashboard",
    permissions: ["Read"],
    ipWhitelist: "Any",
    createdAt: "2025-02-05",
    lastUsed: "14 min ago",
    lastUsedAt: "2025-03-05T11:46:00Z",
    expiresAt: null,
  },
  {
    keyId: "ak_live_9g8h7i6j5k4l",
    name: "Withdrawal Service",
    permissions: ["Read", "Trade", "Withdraw"],
    ipWhitelist: "192.168.1.0/24",
    createdAt: "2025-02-28",
    lastUsed: "1h ago",
    lastUsedAt: "2025-03-05T11:00:00Z",
    expiresAt: null,
  },
];

export const BASE_PRICES: Record<string, number> = {
  ETH: 3418.20,
  BTC: 67890.00,
  SOL: 142.35,
  ARB: 1.24,
  LINK: 18.40,
  WBTC: 67812.40,
};

export const DEPOSIT_ADDRESSES: Record<string, string> = {
  "Ethereum": "0x1a2b3c4d5e6f7890abcdef1234567890abcd9f4e",
  "Arbitrum": "0x1a2b3c4d5e6f7890abcdef1234567890abcd9f4e",
  "Base": "0x1a2b3c4d5e6f7890abcdef1234567890abcd9f4e",
  "Solana": "7kT9qR4mQ2xYnVbPzLsJfG8hW3dKcN5uA6tEoM1sByC",
};
