const EXPLORER_BASE = "https://lora.algokit.io/testnet/transaction";

export function algorandExplorerUrl(txId: string): string {
  return `${EXPLORER_BASE}/${encodeURIComponent(txId)}`;
}

export function formatTxId(txId: string, head = 4, tail = 4): string {
  if (txId.length <= head + tail + 3) return txId;
  return `${txId.slice(0, head)}…${txId.slice(-tail)}`;
}
