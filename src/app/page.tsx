"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileDown, Layers3, Shield, Zap, GitBranch, Cpu } from "lucide-react";
import { useState } from "react";
import { AuthModal } from "@/components/AuthModal";
import { Navbar } from "@/components/Navbar";
import Link from "next/link";

const features = [
  {
    icon: Layers3,
    title: "15-Slide Schema",
    body: "Cover through ask — mapped cleanly for investors, not generic AI mush.",
  },
  {
    icon: Shield,
    title: "HTTP 402 Unlock",
    body: "First full-deck request returns Payment Required. Bearer TXID unlocks studio.",
  },
  {
    icon: FileDown,
    title: "Themeable PPTX",
    body: "Edit live, switch 5 Gamma-Grade themes, export a polished .pptx.",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    body: "From docs to full pitch deck in seconds. Powered by structured AI output.",
  },
  {
    icon: GitBranch,
    title: "GitHub Native",
    body: "Paste a README URL or raw repo content — we handle the rest.",
  },
  {
    icon: Cpu,
    title: "Algorand On-Chain",
    body: "Every unlock is a verifiable transaction on Algorand TestNet.",
  },
];

const steps = [
  { num: "01", title: "Ingest", text: "Paste docs, upload files, or drop a GitHub URL." },
  { num: "02", title: "Preview", text: "Generate a free outline — slides 1–3 visible, 4–15 locked." },
  { num: "03", title: "Unlock", text: "Pay 1 ALGO via x402, customize in studio, export PowerPoint." },
];

export default function HomePage() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <Navbar onSignIn={() => setAuthOpen(true)} onStart={() => setAuthOpen(true)} />

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 pb-28">
        {/* ── Hero ── */}
        <section className="pt-24 sm:pt-36">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-7 inline-flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Algorand x402 · TestNet ready
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl sm:leading-[1.05]"
          >
            Transform Docs{" "}
            <span className="text-zinc-400">to Decks.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Repo2Pitch turns READMEs, uploads, and architecture diagrams into a
            structured 15-slide PowerPoint — with an x402 micropayment unlock on Algorand.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <button
              type="button"
              id="hero-start-btn"
              onClick={() => setAuthOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Start Building Free
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              href="/workspace"
              className="inline-flex items-center rounded-lg border border-zinc-800 px-5 py-2.5 text-sm text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-200"
            >
              Open Workspace
            </Link>
          </motion.div>

          {/* Trust footnotes */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-6 text-xs text-zinc-600"
          >
            {["No credit card required", "TestNet only", "Open source"].map((t) => (
              <span key={t} className="flex items-center gap-2">
                <span className="h-px w-4 bg-zinc-700" />
                {t}
              </span>
            ))}
          </motion.div>
        </section>

        {/* ── Features ── */}
        <section id="features" className="mt-32">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-600">
            What you get
          </p>
          <h2 className="mb-10 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Everything you need to pitch.
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.06, duration: 0.4 }}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/60"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900">
                  <f.icon className="h-4 w-4 text-zinc-400" />
                </div>
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section id="how" className="mt-32 max-w-xl">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-zinc-600">
            Process
          </p>
          <h2 className="mb-10 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How it works.
          </h2>
          <ol className="space-y-6">
            {steps.map((s, i) => (
              <motion.li
                key={s.num}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                className="flex items-start gap-4"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 font-mono text-xs font-bold text-zinc-300">
                  {s.num}
                </span>
                <div className="pt-1">
                  <p className="text-sm font-semibold text-white">{s.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-zinc-500">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
          <div className="mt-10">
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200"
            >
              Go to Workspace <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-700">
        Repo2Pitch x402 · Built for Algorand hackathons
      </footer>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
