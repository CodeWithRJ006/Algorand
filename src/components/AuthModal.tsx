"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Code2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState<"github" | "google" | null>(null);

  async function continueWith(provider: "github" | "google") {
    setLoading(provider);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(null);
    onClose();
    router.push("/workspace");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close backdrop"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 w-full max-w-md rounded-2xl p-6 shadow-2xl shadow-black/40"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-md p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-zinc-200"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 id="auth-title" className="text-xl font-semibold tracking-tight">
              Welcome to Repo2Pitch
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Sign in to generate outlines, unlock decks, and export PPTX.
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                disabled={!!loading}
                onClick={() => continueWith("github")}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium transition hover:border-zinc-600 hover:bg-zinc-800 disabled:opacity-60"
              >
                <Code2 className="h-4 w-4" />
                {loading === "github" ? "Connecting…" : "Continue with GitHub"}
              </button>
              <button
                type="button"
                disabled={!!loading}
                onClick={() => continueWith("google")}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium transition hover:border-zinc-600 hover:bg-zinc-800 disabled:opacity-60"
              >
                <span className="text-sm font-bold text-zinc-300">G</span>
                {loading === "google" ? "Connecting…" : "Continue with Google"}
              </button>
            </div>

            <p className="mt-5 text-center text-xs text-zinc-500">
              Demo auth — continues straight to the workspace.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
