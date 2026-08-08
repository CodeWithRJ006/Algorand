"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  Copy,
  Check,
  ExternalLink,
  Presentation,
  TrendingUp,
  Clock,
  AlertCircle,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────
interface GeneratedDeck {
  id: string;
  name: string;
  date: string;
  txid: string;
  slides: number;
  status: "complete" | "pending";
}

// ─── Dummy data ───────────────────────────────────────────────────────────────
const WALLET_ADDRESS = "ALGO7XKQP3MNFR9PQWE2DSTYLIZED4XADDRESSFAKE";
const DEFAULT_ALGO_BALANCE = 142.5;

const DUMMY_DECKS: GeneratedDeck[] = [
  {
    id: "deck-001",
    name: "Repo2Pitch — Pitch Deck",
    date: "2026-08-07",
    txid: "TXID7XKQP3MNFR9PQWE2D1AABCD1234FAKEALGORAND",
    slides: 15,
    status: "complete",
  },
  {
    id: "deck-002",
    name: "DeFi Analytics Platform",
    date: "2026-08-05",
    txid: "TXID2BETA5MNFR9QWERTY1AABCD5678FAKEALGORAND",
    slides: 15,
    status: "complete",
  },
  {
    id: "deck-003",
    name: "NFT Marketplace v2",
    date: "2026-08-02",
    txid: "TXID3GAMMA9MNFR9QWERTY1ZZABC9012FAKEALGORAND",
    slides: 12,
    status: "pending",
  },
];

const TESTNET_EXPLORER = "https://testnet.algoexplorer.io/tx/";

// ─── Sub-components ───────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
      <p className="text-xs font-medium uppercase tracking-widest text-zinc-600">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      {sub && <p className="mt-1 text-xs text-zinc-600">{sub}</p>}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="ml-2 rounded-md p-1 text-zinc-600 transition hover:text-zinc-300"
      title="Copy"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-green-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const shortAddr = `${WALLET_ADDRESS.slice(0, 8)}…${WALLET_ADDRESS.slice(-6)}`;
  const shortTxid = (txid: string) => `${txid.slice(0, 10)}…${txid.slice(-6)}`;

  const [algoBalance, setAlgoBalance] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const stored = localStorage.getItem("algo_balance");
    if (stored) {
      setAlgoBalance(parseFloat(stored));
    } else {
      setAlgoBalance(DEFAULT_ALGO_BALANCE);
      localStorage.setItem("algo_balance", String(DEFAULT_ALGO_BALANCE));
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-600">
            Dashboard
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Profile
          </h1>
        </motion.div>

        {/* Wallet card */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="mb-6 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                <Wallet className="h-5 w-5 text-zinc-300" />
              </div>
              <div>
                <p className="text-xs text-zinc-600">Connected Wallet</p>
                <div className="flex items-center">
                  <span className="font-mono text-sm font-medium text-zinc-200">{shortAddr}</span>
                  <CopyButton text={WALLET_ADDRESS} />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-5 py-2.5">
              <span className="text-xs text-zinc-600">Balance</span>
              <span className="font-mono text-2xl font-bold text-white">
                {mounted ? algoBalance.toFixed(2) : "..."}
              </span>
              <span className="text-xs font-semibold text-zinc-600">ALGO</span>
            </div>
          </div>

          {/* Network badge */}
          <div className="mt-4 flex items-center gap-2 text-xs text-zinc-600">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Connected to Algorand TestNet
            <a
              href="https://testnet.algoexplorer.io"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-zinc-400 transition hover:text-white"
            >
              Explorer ↗
            </a>
          </div>
        </motion.section>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.4 }}
          className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <StatCard label="Decks Generated" value={String(DUMMY_DECKS.length)} />
          <StatCard label="ALGO Spent" value="3.00" sub="≈ ₹165" />
          <StatCard label="Slides Created" value="42" />
          <StatCard label="Last Active" value="Today" sub="Aug 7, 2026" />
        </motion.div>

        {/* Generated decks table */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white">Generated Decks</h2>
            <Link
              href="/workspace"
              className="flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
            >
              <Presentation className="h-3.5 w-3.5" />
              New Deck
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-800">
            {/* Table header */}
            <div className="hidden border-b border-zinc-800 bg-zinc-900/50 px-6 py-3 sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] sm:gap-4">
              {["Deck Name", "Date", "Slides", "Status", "TXID"].map((h) => (
                <span key={h} className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                  {h}
                </span>
              ))}
            </div>

            {DUMMY_DECKS.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-16 text-center">
                <AlertCircle className="h-8 w-8 text-zinc-700" />
                <p className="text-sm text-zinc-600">No decks yet.</p>
                <Link href="/workspace" className="text-sm text-zinc-400 hover:text-white">
                  Generate your first deck →
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-zinc-900">
                {DUMMY_DECKS.map((deck, i) => (
                  <motion.li
                    key={deck.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.07 }}
                    className="flex flex-col gap-3 px-6 py-4 transition hover:bg-zinc-900/30 sm:grid sm:grid-cols-[1fr_auto_auto_auto_auto] sm:items-center sm:gap-4"
                  >
                    {/* Name */}
                    <div className="flex items-center gap-2">
                      <Presentation className="h-4 w-4 shrink-0 text-zinc-600" />
                      <span className="text-sm font-medium text-zinc-200">{deck.name}</span>
                    </div>
                    {/* Date */}
                    <span className="flex items-center gap-1.5 text-xs text-zinc-600">
                      <Clock className="h-3 w-3" />
                      {deck.date}
                    </span>
                    {/* Slides */}
                    <span className="flex items-center gap-1.5 text-xs text-zinc-600">
                      <TrendingUp className="h-3 w-3" />
                      {deck.slides} slides
                    </span>
                    {/* Status */}
                    <span
                      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        deck.status === "complete"
                          ? "bg-green-950 text-green-400 border border-green-900"
                          : "bg-amber-950 text-amber-400 border border-amber-900"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        deck.status === "complete" ? "bg-green-500" : "bg-amber-500"
                      }`} />
                      {deck.status}
                    </span>
                    {/* TXID link */}
                    <a
                      href={`${TESTNET_EXPLORER}${deck.txid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 font-mono text-xs text-zinc-500 transition hover:text-zinc-200"
                      title={deck.txid}
                    >
                      {shortTxid(deck.txid)}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-700">
        Repo2Pitch x402 · Built for Algorand hackathons
      </footer>
    </div>
  );
}
