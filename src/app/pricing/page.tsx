"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  ArrowRight,
  IndianRupee,
  Loader2,
  CheckCircle2,
  Lock,
  Smartphone,
  CreditCard,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";

// ─── Plan Definitions ────────────────────────────────────────────────────────
const PLANS = [
  {
    id: "starter",
    name: "Starter",
    inr: 10,
    algo: 10,
    popular: false,
    description: "Test the waters",
    features: [
      "1 full deck unlock",
      "15-slide generation",
      "1 Gamma-Grade theme",
      "PPTX download",
      "On-chain receipt",
    ],
    excluded: ["Multi-theme studio", "Priority generation", "Team seats"],
  },
  {
    id: "hackathon",
    name: "Hackathon",
    inr: 50,
    algo: 55,
    popular: true,
    description: "Built for builders",
    features: [
      "5 full deck unlocks",
      "15-slide generation",
      "All 5 Gamma-Grade themes",
      "PPTX download",
      "On-chain receipt",
      "Multi-theme studio",
      "Priority generation",
    ],
    excluded: ["Team seats"],
  },
  {
    id: "pro",
    name: "Pro Builder",
    inr: 100,
    algo: 120,
    popular: false,
    description: "Repeat founders",
    features: [
      "15 full deck unlocks",
      "15-slide generation",
      "All 5 Gamma-Grade themes",
      "PPTX download",
      "On-chain receipt",
      "Multi-theme studio",
      "Priority generation",
    ],
    excluded: ["Team seats"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    inr: 500,
    algo: 650,
    popular: false,
    description: "For entire teams",
    features: [
      "Unlimited deck unlocks",
      "15-slide generation",
      "All 5 Gamma-Grade themes",
      "PPTX download",
      "On-chain receipt",
      "Multi-theme studio",
      "Priority generation",
      "Team seats",
    ],
    excluded: [],
  },
] as const;

type Plan = (typeof PLANS)[number];
type ModalStep = "method" | "upi" | "card" | "processing" | "success";

// ─── Payment Modal ────────────────────────────────────────────────────────────
function PaymentModal({
  plan,
  onClose,
  onSuccess,
}: {
  plan: Plan;
  onClose: () => void;
  onSuccess: (algo: number, txid: string) => void;
}) {
  const [step, setStep] = useState<ModalStep>("method");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [txid, setTxid] = useState("");

  const fmtCard = (v: string) =>
    v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const fmtExpiry = (v: string) =>
    v.replace(/\D/g, "").slice(0, 4).replace(/(\d{2})(\d)/, "$1/$2");

  function runPayment() {
    const newTxid = `TXID${Date.now().toString(36).toUpperCase()}${plan.id.slice(0, 3).toUpperCase()}ALGO`;
    setTxid(newTxid);
    setStep("processing");
    setTimeout(() => {
      setStep("success");
      onSuccess(plan.algo, newTxid);
    }, 2200);
  }

  const upiValid = upiId.includes("@") && upiId.length > 5;
  const cardValid =
    cardNumber.replace(/\s/g, "").length === 16 &&
    expiry.length === 5 &&
    cvv.length >= 3 &&
    name.trim().length > 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && step !== "processing" && onClose()}
    >
      <motion.div
        initial={{ scale: 0.96, y: 12, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.96, y: 12, opacity: 0 }}
        transition={{ type: "spring", bounce: 0.2 }}
        className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
      >
        <AnimatePresence mode="wait">

          {/* ── Method selector ── */}
          {step === "method" && (
            <motion.div key="method" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-xs text-zinc-600">Checkout</p>
                  <h2 className="text-xl font-bold text-white">{plan.name} Plan</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-zinc-600 transition hover:text-zinc-300"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Order summary */}
              <div className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-400">{plan.description}</span>
                  <div className="text-right">
                    <p className="font-bold text-white flex items-center gap-0.5">
                      <IndianRupee className="h-3.5 w-3.5" />{plan.inr}
                    </p>
                    <p className="text-xs text-zinc-600">≈ {plan.algo} ALGO</p>
                  </div>
                </div>
              </div>

              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-600">
                Pay with
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setStep("upi")}
                  className="flex flex-col items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-zinc-600 hover:bg-zinc-800"
                >
                  <Smartphone className="h-6 w-6 text-zinc-300" />
                  <span className="text-sm font-semibold text-white">UPI</span>
                  <span className="text-xs text-zinc-600">GPay · PhonePe · Paytm</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep("card")}
                  className="flex flex-col items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 transition hover:border-zinc-600 hover:bg-zinc-800"
                >
                  <CreditCard className="h-6 w-6 text-zinc-300" />
                  <span className="text-sm font-semibold text-white">Card</span>
                  <span className="text-xs text-zinc-600">Visa · Mastercard · RuPay</span>
                </button>
              </div>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-zinc-700">
                <Lock className="h-3 w-3" />
                Simulated gateway · No real payment processed
              </p>
            </motion.div>
          )}

          {/* ── UPI screen ── */}
          {step === "upi" && (
            <motion.div key="upi" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("method")}
                  className="text-xs text-zinc-600 hover:text-zinc-300 transition"
                >
                  ← Back
                </button>
                <p className="text-sm font-semibold text-white">UPI Payment</p>
                <button type="button" onClick={onClose} className="text-zinc-600 hover:text-zinc-300 transition">
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Simulated QR */}
              <div className="mb-5 flex flex-col items-center">
                <div className="mb-3 grid grid-cols-7 gap-1 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                  {Array.from({ length: 49 }, (_, i) => (
                    <div
                      key={i}
                      className="h-4 w-4 rounded-sm"
                      style={{
                        backgroundColor:
                          [2, 5, 7, 9, 14, 16, 18, 21, 25, 27, 30, 32, 35, 41, 44, 46].includes(i)
                            ? "#ffffff"
                            : "#1a1a1a",
                      }}
                    />
                  ))}
                </div>
                <p className="text-xs text-zinc-600">Scan with any UPI app · or enter ID below</p>
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-xs text-zinc-600">UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="yourname@upi"
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-zinc-600"
                />
              </div>

              <button
                type="button"
                onClick={runPayment}
                disabled={!upiValid}
                className="w-full rounded-xl bg-white py-3 text-sm font-bold text-black transition hover:bg-zinc-200 disabled:opacity-40"
              >
                Pay ₹{plan.inr} via UPI
              </button>
            </motion.div>
          )}

          {/* ── Card screen ── */}
          {step === "card" && (
            <motion.div key="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mb-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep("method")}
                  className="text-xs text-zinc-600 hover:text-zinc-300 transition"
                >
                  ← Back
                </button>
                <p className="text-sm font-semibold text-white">Card Payment</p>
                <button type="button" onClick={onClose} className="text-zinc-600 hover:text-zinc-300 transition">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-zinc-600">Cardholder Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-zinc-600"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-zinc-600">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(fmtCard(e.target.value))}
                    placeholder="1234 5678 9012 3456"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-zinc-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs text-zinc-600">Expiry</label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(fmtExpiry(e.target.value))}
                      placeholder="MM/YY"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-zinc-600"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-zinc-600">CVV</label>
                    <input
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      placeholder="•••"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white outline-none transition placeholder:text-zinc-700 focus:border-zinc-600"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={runPayment}
                disabled={!cardValid}
                className="mt-5 w-full rounded-xl bg-white py-3 text-sm font-bold text-black transition hover:bg-zinc-200 disabled:opacity-40"
              >
                Pay ₹{plan.inr} <ArrowRight className="inline h-4 w-4" />
              </button>
            </motion.div>
          )}

          {/* ── Processing ── */}
          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 py-14"
            >
              <div className="relative">
                <div className="h-16 w-16 rounded-full border border-zinc-800" />
                <Loader2 className="absolute inset-0 h-16 w-16 animate-spin text-white" strokeWidth={1.5} />
              </div>
              <p className="text-sm font-semibold text-white">Processing payment…</p>
              <p className="text-xs text-zinc-600">Crediting {plan.algo} ALGO to your wallet</p>
            </motion.div>
          )}

          {/* ── Success ── */}
          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-4 py-10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-green-900 bg-green-950">
                <CheckCircle2 className="h-8 w-8 text-green-400" />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-white">Payment Successful!</p>
                <p className="mt-1 text-sm text-zinc-400">
                  <span className="font-bold text-green-400">{plan.algo} ALGO</span> credited to your wallet
                </p>
              </div>
              <div className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-center">
                <p className="text-xs text-zinc-600">On-chain TXID</p>
                <p className="mt-1 break-all font-mono text-xs text-zinc-300">{txid}</p>
              </div>
              <div className="flex w-full gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 rounded-xl border border-zinc-800 py-2.5 text-sm text-zinc-400 transition hover:bg-zinc-900"
                >
                  Close
                </button>
                <a
                  href="/profile"
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-white py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
                >
                  View Profile <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// ─── Pricing Page ─────────────────────────────────────────────────────────────
export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [algoBalance, setAlgoBalance] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  function handleSuccess(algo: number, txid: string) {
    setAlgoBalance((p) => p + algo);
    setSelectedPlan(null);
    // Persist to localStorage so profile page can read it
    try {
      const prev = JSON.parse(localStorage.getItem("algo_balance") ?? "0") as number;
      localStorage.setItem("algo_balance", String(prev + algo));
      const history = JSON.parse(localStorage.getItem("tx_history") ?? "[]") as object[];
      history.push({ txid, algo, date: new Date().toISOString() });
      localStorage.setItem("tx_history", JSON.stringify(history));
    } catch { /* ignore */ }
    setToast(`+${algo} ALGO added to your wallet!`);
    setTimeout(() => setToast(null), 3500);
  }

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 text-center"
        >
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-600">
            Pricing
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, transparent pricing.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-500">
            Pay in INR, receive ALGO on-chain. Every unlock is verifiable on Algorand TestNet.
          </p>

          {/* Exchange rate pill */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-xs text-zinc-400">
            <IndianRupee className="h-3.5 w-3.5" />
            <span>Simulated INR → ALGO gateway</span>
            {algoBalance > 0 && (
              <>
                <span className="h-3 w-px bg-zinc-800" />
                <span className="font-semibold text-green-400">{algoBalance} ALGO balance</span>
              </>
            )}
          </div>
        </motion.div>

        {/* Plans grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className={`relative flex flex-col rounded-xl border p-6 transition
                ${plan.popular
                  ? "border-zinc-500 bg-zinc-900"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900/60"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 rounded-full border border-zinc-600 bg-zinc-800 px-3 py-0.5 text-xs font-semibold text-white">
                    <Zap className="h-3 w-3 text-yellow-400" />
                    Popular
                  </span>
                </div>
              )}

              {/* Plan name */}
              <div className="mb-5">
                <h2 className="text-base font-bold text-white">{plan.name}</h2>
                <p className="text-xs text-zinc-600">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-5">
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="mb-1 h-4 w-4 text-zinc-400" />
                  <span className="text-4xl font-bold tracking-tight text-white">{plan.inr}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-600">
                  ≈ <span className="font-semibold text-zinc-300">{plan.algo} ALGO</span> credited
                </p>
              </div>

              {/* Features */}
              <ul className="mb-6 flex-1 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-zinc-400">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                    {f}
                  </li>
                ))}
                {(plan.excluded as readonly string[]).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-zinc-700">
                    <X className="mt-0.5 h-4 w-4 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition
                  ${plan.popular
                    ? "bg-white text-black hover:bg-zinc-200"
                    : "border border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800"
                  }`}
              >
                Buy {plan.algo} ALGO
              </button>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center text-xs text-zinc-700"
        >
          This is a simulated INR-to-ALGO gateway for the Algorand hackathon.{" "}
          <span className="text-zinc-600">No real money is processed.</span>
        </motion.p>
      </main>

      {/* Payment modal */}
      <AnimatePresence>
        {selectedPlan && (
          <PaymentModal
            plan={selectedPlan}
            onClose={() => setSelectedPlan(null)}
            onSuccess={handleSuccess}
          />
        )}
      </AnimatePresence>

      {/* Success toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-xl border border-green-900 bg-zinc-950 px-5 py-3 text-sm font-semibold text-green-400 shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-700">
        Repo2Pitch x402 · Built for Algorand hackathons
      </footer>
    </div>
  );
}
