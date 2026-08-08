"use client";

import { ExternalLink } from "lucide-react";
import { algorandExplorerUrl, formatTxId } from "@/lib/explorer";

interface OnChainReceiptProps {
  transactionId: string;
  className?: string;
}

export function OnChainReceipt({ transactionId, className = "" }: OnChainReceiptProps) {
  const href = algorandExplorerUrl(transactionId);

  return (
    <div
      className={`glass-panel rounded-xl border border-emerald-900/40 bg-emerald-950/20 px-4 py-3 ${className}`}
    >
      <p className="flex items-center gap-2 text-sm font-medium text-emerald-400">
        <span aria-hidden>✅</span>
        x402 Payment Verified
      </p>
      <p className="mt-1.5 font-mono text-[11px] text-zinc-500">Transaction Hash</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition hover:text-emerald-300"
      >
        TXID: {formatTxId(transactionId, 6, 6)}
        <ExternalLink className="h-3 w-3 opacity-60 transition group-hover:opacity-100" />
      </a>
    </div>
  );
}
