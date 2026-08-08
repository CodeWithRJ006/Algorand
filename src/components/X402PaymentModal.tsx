"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import type { PaymentRequiredPayload } from "@/lib/types";

interface X402PaymentModalProps {
  open: boolean;
  payment: PaymentRequiredPayload | null;
  onClose: () => void;
  onAuthorized: (txId: string) => void;
}

function fakeTxId() {
  const hex = Array.from({ length: 14 }, () =>
    Math.floor(Math.random() * 16).toString(16).toUpperCase(),
  ).join("");
  return `TXID_${hex}`;
}

export function X402PaymentModal({
  open,
  payment,
  onClose,
  onAuthorized,
}: X402PaymentModalProps) {
  const [signing, setSigning] = useState(false);

  async function simulatePayment() {
    setSigning(true);
    await new Promise((r) => setTimeout(r, 1800));
    const txId = fakeTxId();
    window.dispatchEvent(new CustomEvent("jury-log", { detail: `Tx Signed -> Hash: ${txId}` }));
    setSigning(false);
    onAuthorized(txId);
  }

  return (
    <AnimatePresence>
      {open && payment && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close backdrop"
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="x402-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22 }}
            className="glass-panel relative z-10 w-full max-w-md rounded-2xl p-6"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900">
              <ShieldCheck className="h-5 w-5 text-zinc-100" />
            </div>

            <h2 id="x402-title" className="text-xl font-semibold tracking-tight">
              x402 Authorization Required
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">{payment.message}</p>

            <div className="mt-5 space-y-2.5 rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 font-mono text-xs">
              <Row label="Protocol" value="x402" />
              <Row label="Network" value="algorand-testnet" />
              <Row label="Cost" value={`${payment.priceALGO} ALGO`} />
              <div className="border-t border-zinc-800 pt-2.5">
                <p className="mb-1 text-zinc-500">Wallet</p>
                <p className="break-all text-zinc-300">{payment.recipient}</p>
              </div>
            </div>

            <button
              type="button"
              disabled={signing}
              onClick={simulatePayment}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white disabled:opacity-70"
            >
              {signing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirming on Algorand…
                </>
              ) : (
                "Simulate Algorand Payment"
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-200">{value}</span>
    </div>
  );
}
